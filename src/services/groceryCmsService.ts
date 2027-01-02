import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref as storageRef,
  uploadBytes,
} from 'firebase/storage';
import { auth, db, handleFirestoreError, OperationType, storage } from '../lib/firebase';
import {
  computeStockStatus,
  DEFAULT_SEO_ENTRY,
  formatIsoDate,
  INITIAL_GROCERY_CATEGORIES,
  safeMediaUrl,
  sanitizeDocId,
  toSlug,
  type ActivityLog,
  type AdminUserRecord,
  type BackupRecord,
  type BannerRecord,
  type CmsPageDoc,
  type CmsSection,
  type CouponRecord,
  type CustomerRecord,
  type DeliveryConfig,
  type EnquiryRecord,
  type GalleryCmsItem,
  type GroceryCategory,
  type GroceryProduct,
  type MediaItem,
  type OfferRecord,
  type OrderItem,
  type OrderRecord,
  type OrderStatus,
  type PageRevision,
  type ProductVariant,
  type SeoEntry,
  type StockMovement,
  type SupplierRecord,
  type VideoRecord,
} from '../types/cms';

// --- Activity Audit Log ---
export async function logActivity(
  action: string,
  target: string,
  details = '',
): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await addDoc(collection(db, 'activity_logs'), {
      action: action.slice(0, 80),
      target: target.slice(0, 160),
      details: details.slice(0, 400),
      actorUid: user.uid,
      actorEmail: user.email ?? '',
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking audit log
  }
}

export async function fetchActivityLogs(max = 40): Promise<ActivityLog[]> {
  try {
    const q = query(
      collection(db, 'activity_logs'),
      orderBy('createdAt', 'desc'),
      limit(max),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        action: String(data.action ?? ''),
        target: String(data.target ?? ''),
        details: String(data.details ?? ''),
        actorEmail: String(data.actorEmail ?? ''),
        createdAt: formatIsoDate(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

// --- Real Dashboard KPI Aggregations (zero fake stats) ---
export interface RealDashboardStats {
  totalProducts: number;
  activeProducts: number;
  outOfStockProducts: number;
  lowStockProducts: number;
  totalCategories: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalCustomers: number;
  totalEnquiries: number;
  publishedOffers: number;
  totalRevenue: number;
  recentOrders: OrderRecord[];
  recentCustomers: CustomerRecord[];
  lowStockList: GroceryProduct[];
  recentProducts: GroceryProduct[];
  bestSellers: GroceryProduct[];
  recentLogs: ActivityLog[];
}

export async function fetchRealDashboardStats(): Promise<RealDashboardStats> {
  const safeCount = async (q: ReturnType<typeof query> | ReturnType<typeof collection>) => {
    try {
      const res = await getCountFromServer(q);
      return res.data().count;
    } catch {
      return 0;
    }
  };

  const [
    totalProducts,
    activeProducts,
    outOfStockProducts,
    lowStockProducts,
    totalCategories,
    totalOrders,
    pendingOrders,
    completedOrders,
    totalCustomers,
    totalEnquiries,
    publishedOffers,
    orders,
    customers,
    products,
    recentLogs,
  ] = await Promise.all([
    safeCount(collection(db, 'products')),
    safeCount(query(collection(db, 'products'), where('active', '==', true))),
    safeCount(query(collection(db, 'products'), where('stockStatus', '==', 'out_of_stock'))),
    safeCount(query(collection(db, 'products'), where('stockStatus', '==', 'low_stock'))),
    safeCount(collection(db, 'product_categories')),
    safeCount(collection(db, 'orders')),
    safeCount(query(collection(db, 'orders'), where('status', 'in', ['new', 'confirmed', 'processing', 'packed', 'out_for_delivery']))),
    safeCount(query(collection(db, 'orders'), where('status', '==', 'delivered'))),
    safeCount(collection(db, 'customers')),
    safeCount(collection(db, 'enquiries')),
    safeCount(query(collection(db, 'offers'), where('status', '==', 'published'))),
    fetchOrders(25).catch(() => []),
    fetchCustomers(10).catch(() => []),
    fetchProductsAdmin().catch(() => []),
    fetchActivityLogs(12),
  ]);

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled' && o.status !== 'returned')
    .reduce((sum, o) => sum + (Number.isFinite(o.total) ? o.total : 0), 0);

  const lowStockList = products
    .filter((p) => p.stockStatus === 'low_stock' || p.stockStatus === 'out_of_stock')
    .slice(0, 8);

  const bestSellers = [...products]
    .sort((a, b) => (b.soldQty ?? 0) - (a.soldQty ?? 0))
    .slice(0, 5);

  return {
    totalProducts,
    activeProducts,
    outOfStockProducts,
    lowStockProducts,
    totalCategories,
    totalOrders,
    pendingOrders,
    completedOrders,
    totalCustomers,
    totalEnquiries,
    publishedOffers,
    totalRevenue,
    recentOrders: orders.slice(0, 6),
    recentCustomers: customers.slice(0, 6),
    lowStockList,
    recentProducts: products.slice(0, 6),
    bestSellers,
    recentLogs,
  };
}

// --- Products ---
function mapProductDoc(id: string, data: Record<string, unknown>): GroceryProduct {
  let variants: ProductVariant[] = [];
  if (typeof data.variantsJson === 'string' && data.variantsJson.trim()) {
    try {
      const parsed = JSON.parse(data.variantsJson);
      if (Array.isArray(parsed)) variants = parsed as ProductVariant[];
    } catch {
      variants = [];
    }
  }
  const images = Array.isArray(data.images)
    ? data.images.map((u) => safeMediaUrl(u, '')).filter(Boolean)
    : [];
  const primaryImage = safeMediaUrl(data.imageUrl, images[0] ?? '');
  return {
    id,
    name: String(data.name ?? ''),
    slug: String(data.slug ?? toSlug(String(data.name ?? id))),
    sku: String(data.sku ?? ''),
    barcode: String(data.barcode ?? ''),
    brand: String(data.brand ?? 'Aap Ka Bazar'),
    categoryId: String(data.categoryId ?? 'other-grocery-items'),
    subcategory: String(data.subcategory ?? ''),
    shortDescription: String(data.shortDescription ?? ''),
    description: String(data.description ?? ''),
    imageUrl: primaryImage,
    images: images.length > 0 ? images : primaryImage ? [primaryImage] : [],
    weight: String(data.weight ?? '1 kg'),
    unit: String(data.unit ?? data.weight ?? '1 kg'),
    regularPrice: Number(data.regularPrice ?? data.originalPrice ?? data.sellingPrice ?? 0),
    sellingPrice: Number(data.sellingPrice ?? 0),
    discountPercent: Number(data.discountPercent ?? 0),
    stockQty: Number(data.stockQty ?? 0),
    reservedQty: Number(data.reservedQty ?? 0),
    soldQty: Number(data.soldQty ?? 0),
    minStockAlert: Number(data.minStockAlert ?? 5),
    stockStatus:
      data.stockStatus === 'out_of_stock' ||
      data.stockStatus === 'low_stock' ||
      data.stockStatus === 'demo'
        ? data.stockStatus
        : 'in_stock',
    featured: Boolean(data.featured),
    bestSeller: Boolean(data.bestSeller),
    newArrival: Boolean(data.newArrival),
    expiryDate: String(data.expiryDate ?? ''),
    manufacturer: String(data.manufacturer ?? ''),
    displayOrder: Number(data.displayOrder ?? 0),
    variants,
    active: Boolean(data.active),
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
    createdBy: String(data.createdBy ?? ''),
  };
}

export async function fetchProductsAdmin(): Promise<GroceryProduct[]> {
  try {
    const q = query(collection(db, 'products'), limit(300));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapProductDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'products');
  }
}

export async function fetchPublishedProducts(): Promise<GroceryProduct[]> {
  try {
    const q = query(
      collection(db, 'products'),
      where('active', '==', true),
      limit(200),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapProductDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
  } catch {
    return [];
  }
}

export async function saveProduct(
  product: Omit<GroceryProduct, 'id'> & { id?: string },
): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Admin authentication required.');
  const id = product.id ? sanitizeDocId(product.id) : sanitizeDocId(`prod_${Date.now()}`);
  const ref = doc(db, 'products', id);
  const existing = product.id ? await getDoc(ref) : null;

  const regularPrice = Math.max(0, Number(product.regularPrice) || 0);
  const sellingPrice = Math.max(0, Number(product.sellingPrice) || 0);
  const discountPercent =
    regularPrice > sellingPrice && regularPrice > 0
      ? Math.round(((regularPrice - sellingPrice) / regularPrice) * 100)
      : Math.max(0, Math.min(100, Number(product.discountPercent) || 0));
  const stockQty = Math.max(0, Math.floor(Number(product.stockQty) || 0));
  const minStockAlert = Math.max(0, Math.floor(Number(product.minStockAlert) || 0));
  const stockStatus =
    product.stockStatus === 'demo'
      ? 'demo'
      : computeStockStatus(stockQty, minStockAlert);

  const safeImages = product.images
    .map((u) => safeMediaUrl(u, ''))
    .filter(Boolean)
    .slice(0, 12);
  const mainImage =
    safeMediaUrl(product.imageUrl, '') ||
    safeImages[0] ||
    '/assets/aistudio/grocery_7eaea3c8.jpeg';

  const payload = {
    name: product.name.trim().slice(0, 160),
    slug: toSlug(product.slug || product.name).slice(0, 180),
    sku: product.sku.trim().slice(0, 64),
    barcode: product.barcode.trim().slice(0, 64),
    brand: (product.brand.trim() || 'Aap Ka Bazar').slice(0, 80),
    categoryId: (product.categoryId.trim() || 'other-grocery-items').slice(0, 80),
    subcategory: product.subcategory.trim().slice(0, 80),
    shortDescription: product.shortDescription.trim().slice(0, 260),
    description: product.description.trim().slice(0, 2000),
    imageUrl: mainImage,
    images: safeImages.length > 0 ? safeImages : [mainImage],
    weight: (product.weight.trim() || product.unit.trim() || '1 kg').slice(0, 40),
    unit: (product.unit.trim() || product.weight.trim() || '1 kg').slice(0, 40),
    regularPrice,
    sellingPrice,
    originalPrice: regularPrice,
    discountPercent,
    stockQty,
    reservedQty: Math.max(0, Math.floor(Number(product.reservedQty) || 0)),
    soldQty: Math.max(0, Math.floor(Number(product.soldQty) || 0)),
    minStockAlert,
    stockStatus,
    featured: Boolean(product.featured),
    bestSeller: Boolean(product.bestSeller),
    newArrival: Boolean(product.newArrival),
    expiryDate: product.expiryDate.trim().slice(0, 40),
    manufacturer: product.manufacturer.trim().slice(0, 160),
    displayOrder: Math.max(0, Number(product.displayOrder) || 0),
    variantsJson: JSON.stringify(product.variants ?? []).slice(0, 16000),
    active: Boolean(product.active),
    createdAt: existing?.exists() ? existing.data().createdAt : serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdBy: existing?.exists() ? String(existing.data().createdBy ?? user.uid) : user.uid,
  };

  try {
    await setDoc(ref, payload);
    void logActivity(
      existing?.exists() ? 'Updated Product' : 'Created Product',
      payload.name,
      `₹${sellingPrice} · Stock ${stockQty}`,
    );
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `products/${id}`);
  }
}

export async function deleteProduct(productId: string, name: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', productId));
    void logActivity('Deleted Product', name, productId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `products/${productId}`);
  }
}

export async function bulkUpdatePrices(
  updates: { id: string; regularPrice: number; sellingPrice: number }[],
): Promise<void> {
  const batch = writeBatch(db);
  for (const item of updates) {
    const reg = Math.max(0, Number(item.regularPrice) || 0);
    const sell = Math.max(0, Number(item.sellingPrice) || 0);
    const disc = reg > sell && reg > 0 ? Math.round(((reg - sell) / reg) * 100) : 0;
    batch.update(doc(db, 'products', item.id), {
      regularPrice: reg,
      originalPrice: reg,
      sellingPrice: sell,
      discountPercent: disc,
      updatedAt: serverTimestamp(),
    });
  }
  await batch.commit();
  void logActivity('Bulk Price Update', `${updates.length} products`);
}

// --- Categories ---
export async function fetchCategoriesAdmin(): Promise<GroceryCategory[]> {
  try {
    const snap = await getDocs(query(collection(db, 'product_categories'), limit(150)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name ?? ''),
          slug: String(data.slug ?? d.id),
          description: String(data.description ?? ''),
          imageUrl: safeMediaUrl(data.imageUrl, ''),
          seoTitle: String(data.seoTitle ?? ''),
          seoDescription: String(data.seoDescription ?? ''),
          displayOrder: Number(data.displayOrder ?? 0),
          active: Boolean(data.active),
        };
      })
      .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'product_categories');
  }
}

export async function fetchPublishedCategories(): Promise<GroceryCategory[]> {
  try {
    const snap = await getDocs(
      query(
        collection(db, 'product_categories'),
        where('active', '==', true),
        limit(100),
      ),
    );
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name ?? ''),
          slug: String(data.slug ?? d.id),
          description: String(data.description ?? ''),
          imageUrl: safeMediaUrl(data.imageUrl, ''),
          seoTitle: String(data.seoTitle ?? ''),
          seoDescription: String(data.seoDescription ?? ''),
          displayOrder: Number(data.displayOrder ?? 0),
          active: Boolean(data.active),
        };
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [];
  }
}

export async function saveCategory(
  cat: Omit<GroceryCategory, 'id'> & { id?: string },
): Promise<string> {
  const slug = toSlug(cat.slug || cat.name) || `cat-${Date.now()}`;
  const id = sanitizeDocId(cat.id || slug);
  const ref = doc(db, 'product_categories', id);
  const existing = await getDoc(ref);
  const payload = {
    name: cat.name.trim().slice(0, 100),
    slug: slug.slice(0, 120),
    description: cat.description.trim().slice(0, 500),
    imageUrl: safeMediaUrl(cat.imageUrl, ''),
    seoTitle: cat.seoTitle.trim().slice(0, 120),
    seoDescription: cat.seoDescription.trim().slice(0, 320),
    displayOrder: Math.max(0, Number(cat.displayOrder) || 0),
    active: Boolean(cat.active),
    createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  await setDoc(ref, payload);
  void logActivity(
    existing.exists() ? 'Updated Category' : 'Created Category',
    payload.name,
  );
  return id;
}

export async function deleteCategory(id: string, name: string): Promise<void> {
  await deleteDoc(doc(db, 'product_categories', id));
  void logActivity('Deleted Category', name);
}

export async function seedInitialCategories(): Promise<number> {
  const batch = writeBatch(db);
  let count = 0;
  for (let i = 0; i < INITIAL_GROCERY_CATEGORIES.length; i += 1) {
    const name = INITIAL_GROCERY_CATEGORIES[i];
    const slug = toSlug(name);
    const ref = doc(db, 'product_categories', slug);
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      batch.set(ref, {
        name,
        slug,
        description: `Browse ${name} at AAPKA BAZAAR.`,
        imageUrl: '',
        seoTitle: `${name} | AAPKA BAZAAR`,
        seoDescription: `Shop quality ${name.toLowerCase()} online at AAPKA BAZAAR.`,
        displayOrder: i + 1,
        active: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count += 1;
    }
  }
  if (count > 0) {
    await batch.commit();
    void logActivity('Seeded Categories', `${count} initial grocery categories`);
  }
  return count;
}

// --- Inventory & Stock Movements ---
export async function adjustProductStock(params: {
  productId: string;
  changeType: StockMovement['changeType'];
  quantity: number;
  reason: string;
  supplierName?: string;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const qty = Math.floor(Math.abs(Number(params.quantity) || 0));
  if (qty <= 0 && params.changeType !== 'adjust') {
    throw new Error('Quantity must be greater than zero.');
  }

  await runTransaction(db, async (tx) => {
    const prodRef = doc(db, 'products', params.productId);
    const snap = await tx.get(prodRef);
    if (!snap.exists()) throw new Error('Product not found.');
    const data = snap.data();
    const prev = Math.max(0, Number(data.stockQty ?? 0));
    const minAlert = Math.max(0, Number(data.minStockAlert ?? 5));
    let next = prev;
    let delta = qty;
    if (params.changeType === 'add' || params.changeType === 'purchase' || params.changeType === 'return') {
      next = prev + qty;
      delta = qty;
    } else if (params.changeType === 'reduce' || params.changeType === 'order') {
      if (prev - qty < 0) throw new Error('Insufficient stock. Cannot go negative.');
      next = prev - qty;
      delta = -qty;
    } else {
      next = Math.max(0, Math.floor(Number(params.quantity) || 0));
      delta = next - prev;
    }

    tx.update(prodRef, {
      stockQty: next,
      stockStatus: computeStockStatus(next, minAlert),
      updatedAt: serverTimestamp(),
    });

    const movRef = doc(collection(db, 'stock_movements'));
    tx.set(movRef, {
      productId: params.productId,
      productName: String(data.name ?? params.productId).slice(0, 160),
      changeType: params.changeType,
      quantityDelta: delta,
      previousStock: prev,
      newStock: next,
      reason: params.reason.trim().slice(0, 300),
      supplierName: (params.supplierName ?? '').trim().slice(0, 120),
      orderId: '',
      actorUid: user.uid,
      actorEmail: user.email ?? '',
      createdAt: serverTimestamp(),
    });
  });

  void logActivity('Stock Adjustment', params.productId, `${params.changeType} (${params.quantity})`);
}

export async function fetchStockMovements(max = 80): Promise<StockMovement[]> {
  try {
    const q = query(
      collection(db, 'stock_movements'),
      orderBy('createdAt', 'desc'),
      limit(max),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        productId: String(data.productId ?? ''),
        productName: String(data.productName ?? ''),
        changeType: (data.changeType ?? 'adjust') as StockMovement['changeType'],
        quantityDelta: Number(data.quantityDelta ?? 0),
        previousStock: Number(data.previousStock ?? 0),
        newStock: Number(data.newStock ?? 0),
        reason: String(data.reason ?? ''),
        supplierName: String(data.supplierName ?? ''),
        orderId: String(data.orderId ?? ''),
        actorUid: String(data.actorUid ?? ''),
        actorEmail: String(data.actorEmail ?? ''),
        createdAt: formatIsoDate(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

export async function fetchSuppliers(): Promise<SupplierRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'suppliers'), limit(100)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        phone: String(data.phone ?? ''),
        email: String(data.email ?? ''),
        address: String(data.address ?? ''),
        notes: String(data.notes ?? ''),
        active: data.active !== false,
      };
    });
  } catch {
    return [];
  }
}

export async function saveSupplier(s: Omit<SupplierRecord, 'id'> & { id?: string }): Promise<void> {
  const id = s.id ? sanitizeDocId(s.id) : sanitizeDocId(`sup_${Date.now()}`);
  await setDoc(doc(db, 'suppliers', id), {
    name: s.name.trim().slice(0, 120),
    phone: s.phone.trim().slice(0, 30),
    email: s.email.trim().slice(0, 160),
    address: s.address.trim().slice(0, 300),
    notes: s.notes.trim().slice(0, 500),
    active: Boolean(s.active),
    updatedAt: serverTimestamp(),
  });
  void logActivity('Saved Supplier', s.name);
}

export async function deleteSupplier(id: string): Promise<void> {
  await deleteDoc(doc(db, 'suppliers', id));
}

// --- Offers ---
export async function fetchOffers(publishedOnly = false): Promise<OfferRecord[]> {
  try {
    const q = publishedOnly
      ? query(collection(db, 'offers'), where('status', '==', 'published'), limit(60))
      : query(collection(db, 'offers'), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title ?? ''),
          description: String(data.description ?? ''),
          imageUrl: safeMediaUrl(data.imageUrl, ''),
          offerType: (data.offerType ?? 'percentage') as OfferRecord['offerType'],
          discountValue: Number(data.discountValue ?? 0),
          minOrderValue: Number(data.minOrderValue ?? 0),
          maxDiscount: Number(data.maxDiscount ?? 0),
          couponCode: String(data.couponCode ?? ''),
          applicableIds: String(data.applicableIds ?? ''),
          startDate: String(data.startDate ?? ''),
          endDate: String(data.endDate ?? ''),
          status: (data.status ?? 'draft') as OfferRecord['status'],
          displayOrder: Number(data.displayOrder ?? 0),
        };
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [];
  }
}

export async function saveOffer(offer: Omit<OfferRecord, 'id'> & { id?: string }): Promise<void> {
  const id = offer.id ? sanitizeDocId(offer.id) : sanitizeDocId(`offer_${Date.now()}`);
  const ref = doc(db, 'offers', id);
  const existing = await getDoc(ref);
  await setDoc(ref, {
    title: offer.title.trim().slice(0, 140),
    description: offer.description.trim().slice(0, 600),
    imageUrl: safeMediaUrl(offer.imageUrl, ''),
    offerType: offer.offerType,
    discountValue: Math.max(0, Number(offer.discountValue) || 0),
    minOrderValue: Math.max(0, Number(offer.minOrderValue) || 0),
    maxDiscount: Math.max(0, Number(offer.maxDiscount) || 0),
    couponCode: offer.couponCode.trim().toUpperCase().slice(0, 40),
    applicableIds: offer.applicableIds.trim().slice(0, 1000),
    startDate: offer.startDate.trim().slice(0, 40),
    endDate: offer.endDate.trim().slice(0, 40),
    status: offer.status,
    displayOrder: Math.max(0, Number(offer.displayOrder) || 0),
    createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  void logActivity('Saved Offer', offer.title, offer.status);
}

export async function deleteOffer(id: string): Promise<void> {
  await deleteDoc(doc(db, 'offers', id));
  void logActivity('Deleted Offer', id);
}

// --- Banners ---
export async function fetchBanners(publishedOnly = false): Promise<BannerRecord[]> {
  try {
    const q = publishedOnly
      ? query(collection(db, 'banners'), where('published', '==', true), limit(40))
      : query(collection(db, 'banners'), limit(80));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title ?? ''),
          subheading: String(data.subheading ?? ''),
          description: String(data.description ?? ''),
          placement: (data.placement ?? 'hero') as BannerRecord['placement'],
          desktopImageUrl: safeMediaUrl(data.desktopImageUrl, ''),
          mobileImageUrl: safeMediaUrl(data.mobileImageUrl, ''),
          buttonText: String(data.buttonText ?? ''),
          buttonUrl: String(data.buttonUrl ?? ''),
          displayOrder: Number(data.displayOrder ?? 0),
          startDate: String(data.startDate ?? ''),
          endDate: String(data.endDate ?? ''),
          published: Boolean(data.published),
        };
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [];
  }
}

export async function saveBanner(banner: Omit<BannerRecord, 'id'> & { id?: string }): Promise<void> {
  const id = banner.id ? sanitizeDocId(banner.id) : sanitizeDocId(`banner_${Date.now()}`);
  await setDoc(doc(db, 'banners', id), {
    title: banner.title.trim().slice(0, 140),
    subheading: banner.subheading.trim().slice(0, 200),
    description: banner.description.trim().slice(0, 400),
    placement: banner.placement,
    desktopImageUrl: safeMediaUrl(banner.desktopImageUrl, ''),
    mobileImageUrl: safeMediaUrl(banner.mobileImageUrl, ''),
    buttonText: banner.buttonText.trim().slice(0, 60),
    buttonUrl: banner.buttonUrl.trim().slice(0, 300),
    displayOrder: Math.max(0, Number(banner.displayOrder) || 0),
    startDate: banner.startDate.trim().slice(0, 40),
    endDate: banner.endDate.trim().slice(0, 40),
    published: Boolean(banner.published),
    updatedAt: serverTimestamp(),
  });
  void logActivity('Saved Banner', banner.title);
}

export async function deleteBanner(id: string): Promise<void> {
  await deleteDoc(doc(db, 'banners', id));
  void logActivity('Deleted Banner', id);
}

// --- Videos ---
export async function fetchVideos(publishedOnly = false): Promise<VideoRecord[]> {
  try {
    const q = publishedOnly
      ? query(collection(db, 'videos'), where('published', '==', true), limit(40))
      : query(collection(db, 'videos'), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title ?? ''),
        description: String(data.description ?? ''),
        sourceType: (data.sourceType ?? 'youtube') as VideoRecord['sourceType'],
        videoUrl: safeMediaUrl(data.videoUrl, ''),
        thumbnailUrl: safeMediaUrl(data.thumbnailUrl, ''),
        assignedSection: String(data.assignedSection ?? ''),
        published: Boolean(data.published),
      };
    });
  } catch {
    return [];
  }
}

export async function saveVideo(v: Omit<VideoRecord, 'id'> & { id?: string }): Promise<void> {
  const id = v.id ? sanitizeDocId(v.id) : sanitizeDocId(`vid_${Date.now()}`);
  await setDoc(doc(db, 'videos', id), {
    title: v.title.trim().slice(0, 140),
    description: v.description.trim().slice(0, 500),
    sourceType: v.sourceType,
    videoUrl: safeMediaUrl(v.videoUrl, ''),
    thumbnailUrl: safeMediaUrl(v.thumbnailUrl, ''),
    assignedSection: v.assignedSection.trim().slice(0, 80),
    published: Boolean(v.published),
    updatedAt: serverTimestamp(),
  });
  void logActivity('Saved Video', v.title);
}

export async function deleteVideo(id: string): Promise<void> {
  await deleteDoc(doc(db, 'videos', id));
}

// --- Coupons ---
export async function fetchCoupons(): Promise<CouponRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'coupons'), limit(100)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        code: String(data.code ?? d.id),
        description: String(data.description ?? ''),
        discountType: data.discountType === 'flat' ? 'flat' : 'percentage',
        discountValue: Number(data.discountValue ?? 0),
        minOrder: Number(data.minOrder ?? 0),
        maxDiscount: Number(data.maxDiscount ?? 0),
        startDate: String(data.startDate ?? ''),
        expiryDate: String(data.expiryDate ?? ''),
        usageLimit: Number(data.usageLimit ?? 0),
        usedCount: Number(data.usedCount ?? 0),
        perCustomerLimit: Number(data.perCustomerLimit ?? 0),
        applicableCategories: String(data.applicableCategories ?? ''),
        active: Boolean(data.active),
      };
    });
  } catch {
    return [];
  }
}

export async function saveCoupon(c: CouponRecord): Promise<void> {
  const code = c.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 40);
  if (code.length < 2) throw new Error('Coupon code must be at least 2 alphanumeric characters.');
  await setDoc(doc(db, 'coupons', code), {
    code,
    description: c.description.trim().slice(0, 300),
    discountType: c.discountType,
    discountValue: Math.max(0, Number(c.discountValue) || 0),
    minOrder: Math.max(0, Number(c.minOrder) || 0),
    maxDiscount: Math.max(0, Number(c.maxDiscount) || 0),
    startDate: c.startDate.trim().slice(0, 40),
    expiryDate: c.expiryDate.trim().slice(0, 40),
    usageLimit: Math.max(0, Math.floor(Number(c.usageLimit) || 0)),
    usedCount: Math.max(0, Math.floor(Number(c.usedCount) || 0)),
    perCustomerLimit: Math.max(0, Math.floor(Number(c.perCustomerLimit) || 0)),
    applicableCategories: c.applicableCategories.trim().slice(0, 500),
    active: Boolean(c.active),
    updatedAt: serverTimestamp(),
  });
  void logActivity('Saved Coupon', code);
}

export async function deleteCoupon(code: string): Promise<void> {
  await deleteDoc(doc(db, 'coupons', code));
  void logActivity('Deleted Coupon', code);
}

export async function validateCouponCode(
  rawCode: string,
  subtotal: number,
): Promise<{ coupon: CouponRecord; discount: number }> {
  const code = rawCode.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  if (!code) throw new Error('Enter a valid coupon code.');
  const snap = await getDoc(doc(db, 'coupons', code));
  if (!snap.exists()) throw new Error('Coupon code not found.');
  const data = snap.data();
  if (!data.active) throw new Error('This coupon is currently inactive.');
  const today = new Date().toISOString().slice(0, 10);
  if (data.startDate && String(data.startDate) > today) {
    throw new Error('This coupon is not active yet.');
  }
  if (data.expiryDate && String(data.expiryDate) < today) {
    throw new Error('This coupon has expired.');
  }
  const usageLimit = Number(data.usageLimit ?? 0);
  const usedCount = Number(data.usedCount ?? 0);
  if (usageLimit > 0 && usedCount >= usageLimit) {
    throw new Error('This coupon has reached its usage limit.');
  }
  const minOrder = Number(data.minOrder ?? 0);
  if (subtotal < minOrder) {
    throw new Error(`Minimum order value ₹${minOrder} required for ${code}.`);
  }
  const discountType = data.discountType === 'flat' ? 'flat' : 'percentage';
  const discountValue = Number(data.discountValue ?? 0);
  const maxDiscount = Number(data.maxDiscount ?? 0);
  let discount =
    discountType === 'flat' ? discountValue : (subtotal * discountValue) / 100;
  if (maxDiscount > 0) discount = Math.min(discount, maxDiscount);
  discount = Math.min(subtotal, Math.round(discount));

  return {
    coupon: {
      code,
      description: String(data.description ?? ''),
      discountType,
      discountValue,
      minOrder,
      maxDiscount,
      startDate: String(data.startDate ?? ''),
      expiryDate: String(data.expiryDate ?? ''),
      usageLimit,
      usedCount,
      perCustomerLimit: Number(data.perCustomerLimit ?? 0),
      applicableCategories: String(data.applicableCategories ?? ''),
      active: true,
    },
    discount,
  };
}

// --- Orders (with atomic price & stock validation transaction) ---
function mapOrderDoc(id: string, data: Record<string, unknown>): OrderRecord {
  let items: OrderItem[] = [];
  if (typeof data.itemsJson === 'string') {
    try {
      const parsed = JSON.parse(data.itemsJson);
      if (Array.isArray(parsed)) items = parsed as OrderItem[];
    } catch {
      items = [];
    }
  }
  return {
    id,
    orderNumber: String(data.orderNumber ?? id),
    customerUid: String(data.customerUid ?? ''),
    customerName: String(data.customerName ?? ''),
    phone: String(data.phone ?? ''),
    email: String(data.email ?? ''),
    address: String(data.address ?? ''),
    pinCode: String(data.pinCode ?? ''),
    landmark: String(data.landmark ?? ''),
    orderNotes: String(data.orderNotes ?? ''),
    internalNotes: String(data.internalNotes ?? ''),
    items,
    subtotal: Number(data.subtotal ?? 0),
    discount: Number(data.discount ?? 0),
    couponCode: String(data.couponCode ?? ''),
    deliveryCharge: Number(data.deliveryCharge ?? 0),
    total: Number(data.total ?? 0),
    paymentMethod: (data.paymentMethod ?? 'cod') as OrderRecord['paymentMethod'],
    paymentStatus: (data.paymentStatus ?? 'pending') as OrderRecord['paymentStatus'],
    transactionRef: String(data.transactionRef ?? ''),
    status: (data.status ?? 'new') as OrderStatus,
    createdAt: formatIsoDate(data.createdAt),
  };
}

export async function fetchOrders(max = 100): Promise<OrderRecord[]> {
  const q = query(
    collection(db, 'orders'),
    orderBy('createdAt', 'desc'),
    limit(max),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => mapOrderDoc(d.id, d.data() as Record<string, unknown>));
}

export async function fetchCustomerOrders(uid: string): Promise<OrderRecord[]> {
  try {
    const q = query(
      collection(db, 'orders'),
      where('customerUid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapOrderDoc(d.id, d.data() as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function updateOrderStatus(
  orderId: string,
  updates: {
    status?: OrderStatus;
    paymentStatus?: OrderRecord['paymentStatus'];
    internalNotes?: string;
    transactionRef?: string;
  },
): Promise<void> {
  const ref = doc(db, 'orders', orderId);
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.paymentStatus !== undefined) payload.paymentStatus = updates.paymentStatus;
  if (updates.internalNotes !== undefined) {
    payload.internalNotes = updates.internalNotes.slice(0, 800);
  }
  if (updates.transactionRef !== undefined) {
    payload.transactionRef = updates.transactionRef.slice(0, 120);
  }
  await updateDoc(ref, payload);
  void logActivity('Updated Order', orderId, updates.status ?? updates.paymentStatus ?? '');
}

export async function placeOrderTransaction(params: {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  pinCode: string;
  landmark: string;
  orderNotes: string;
  paymentMethod: OrderRecord['paymentMethod'];
  couponCode?: string;
  cartItems: { productId: string; quantity: number; variantLabel?: string }[];
  deliveryConfig: DeliveryConfig;
  orderPrefix?: string;
}): Promise<OrderRecord> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in to place your order securely.');
  }
  if (params.cartItems.length === 0) {
    throw new Error('Your cart is empty.');
  }

  const orderId = sanitizeDocId(`ord_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const orderNumber = `${(params.orderPrefix || 'AKB').toUpperCase()}-${String(Date.now()).slice(-6)}`;

  const created = await runTransaction(db, async (tx) => {
    const verifiedItems: OrderItem[] = [];
    let subtotal = 0;

    // Fetch & verify every product's authoritative price and stock inside the transaction
    for (const reqItem of params.cartItems) {
      const qty = Math.max(1, Math.floor(Number(reqItem.quantity) || 0));
      const prodRef = doc(db, 'products', reqItem.productId);
      const snap = await tx.get(prodRef);
      if (!snap.exists()) {
        throw new Error('One of the items in your cart is no longer available.');
      }
      const pData = snap.data();
      if (!pData.active) {
        throw new Error(`${String(pData.name ?? 'Product')} is currently unavailable.`);
      }

      const unitPrice = Number(pData.sellingPrice ?? 0);
      const prevStock = Number(pData.stockQty ?? 0);
      const hasManagedStock = typeof pData.stockQty === 'number';
      if (hasManagedStock && prevStock < qty) {
        throw new Error(`Insufficient stock for ${String(pData.name ?? 'product')} (only ${prevStock} left).`);
      }

      const lineTotal = Math.round(unitPrice * qty);
      subtotal += lineTotal;
      verifiedItems.push({
        productId: snap.id,
        name: String(pData.name ?? ''),
        variantLabel: reqItem.variantLabel,
        weight: String(pData.weight ?? ''),
        quantity: qty,
        unitPrice,
        lineTotal,
        imageUrl: safeMediaUrl(pData.imageUrl, ''),
      });

      if (hasManagedStock) {
        const nextStock = prevStock - qty;
        const minAlert = Number(pData.minStockAlert ?? 5);
        tx.update(prodRef, {
          stockQty: nextStock,
          soldQty: Number(pData.soldQty ?? 0) + qty,
          stockStatus: computeStockStatus(nextStock, minAlert),
          updatedAt: serverTimestamp(),
        });

        const movRef = doc(collection(db, 'stock_movements'));
        tx.set(movRef, {
          productId: snap.id,
          productName: String(pData.name ?? snap.id).slice(0, 160),
          changeType: 'order',
          quantityDelta: -qty,
          previousStock: prevStock,
          newStock: nextStock,
          reason: `Order ${orderNumber}`,
          supplierName: '',
          orderId,
          actorUid: user.uid,
          actorEmail: user.email ?? '',
          createdAt: serverTimestamp(),
        });
      }
    }

    // Re-validate coupon if supplied
    let discount = 0;
    let appliedCoupon = '';
    if (params.couponCode?.trim()) {
      const code = params.couponCode.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      const coupRef = doc(db, 'coupons', code);
      const cSnap = await tx.get(coupRef);
      if (cSnap.exists() && cSnap.data().active) {
        const cData = cSnap.data();
        const today = new Date().toISOString().slice(0, 10);
        const minOrder = Number(cData.minOrder ?? 0);
        const limitVal = Number(cData.usageLimit ?? 0);
        const usedVal = Number(cData.usedCount ?? 0);
        if (
          (!cData.startDate || String(cData.startDate) <= today) &&
          (!cData.expiryDate || String(cData.expiryDate) >= today) &&
          (limitVal === 0 || usedVal < limitVal) &&
          subtotal >= minOrder
        ) {
          discount =
            cData.discountType === 'flat'
              ? Number(cData.discountValue ?? 0)
              : (subtotal * Number(cData.discountValue ?? 0)) / 100;
          const maxD = Number(cData.maxDiscount ?? 0);
          if (maxD > 0) discount = Math.min(discount, maxD);
          discount = Math.min(subtotal, Math.round(discount));
          appliedCoupon = code;
          tx.update(coupRef, {
            usedCount: usedVal + 1,
            updatedAt: serverTimestamp(),
          });
        }
      }
    }

    // Compute authoritative delivery fee from DeliveryConfig
    let deliveryCharge = 0;
    if (params.deliveryConfig.deliveryEnabled) {
      const pinRule = params.deliveryConfig.pinCodes.find(
        (p) => p.active && p.pinCode === params.pinCode.trim(),
      );
      const baseCharge = pinRule ? pinRule.charge : params.deliveryConfig.defaultCharge;
      deliveryCharge =
        params.deliveryConfig.freeDeliveryThreshold > 0 &&
        subtotal >= params.deliveryConfig.freeDeliveryThreshold
          ? 0
          : Math.max(0, Number(baseCharge) || 0);
    }

    const total = Math.max(0, subtotal - discount + deliveryCharge);

    const orderDoc = {
      orderNumber,
      customerUid: user.uid,
      customerName: params.customerName.trim().slice(0, 120),
      phone: params.phone.trim().slice(0, 30),
      email: params.email.trim().slice(0, 160),
      address: params.address.trim().slice(0, 400),
      pinCode: params.pinCode.trim().slice(0, 12),
      landmark: params.landmark.trim().slice(0, 160),
      orderNotes: params.orderNotes.trim().slice(0, 500),
      internalNotes: '',
      itemsJson: JSON.stringify(verifiedItems).slice(0, 32000),
      subtotal,
      discount,
      couponCode: appliedCoupon,
      deliveryCharge,
      total,
      paymentMethod: params.paymentMethod,
      paymentStatus: 'pending' as const,
      transactionRef: '',
      status: 'new' as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    tx.set(doc(db, 'orders', orderId), orderDoc);

    const custRef = doc(db, 'customers', user.uid);
    const custSnap = await tx.get(custRef);
    tx.set(custRef, {
      name: orderDoc.customerName,
      phone: orderDoc.phone,
      email: orderDoc.email || user.email || '',
      address: orderDoc.address,
      pinCode: orderDoc.pinCode,
      landmark: orderDoc.landmark,
      totalOrders: (custSnap.exists() ? Number(custSnap.data().totalOrders ?? 0) : 0) + 1,
      totalSpent: (custSnap.exists() ? Number(custSnap.data().totalSpent ?? 0) : 0) + total,
      status: custSnap.exists() ? String(custSnap.data().status ?? 'active') : 'active',
      notes: custSnap.exists() ? String(custSnap.data().notes ?? '') : '',
      createdAt: custSnap.exists() ? custSnap.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      id: orderId,
      ...orderDoc,
      items: verifiedItems,
      createdAt: new Date().toISOString(),
    };
  });

  return created;
}

// --- Customers ---
export async function fetchCustomers(max = 150): Promise<CustomerRecord[]> {
  const snap = await getDocs(query(collection(db, 'customers'), limit(max)));
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      name: String(data.name ?? ''),
      phone: String(data.phone ?? ''),
      email: String(data.email ?? ''),
      address: String(data.address ?? ''),
      pinCode: String(data.pinCode ?? ''),
      landmark: String(data.landmark ?? ''),
      totalOrders: Number(data.totalOrders ?? 0),
      totalSpent: Number(data.totalSpent ?? 0),
      status: (data.status ?? 'active') as CustomerRecord['status'],
      notes: String(data.notes ?? ''),
      createdAt: formatIsoDate(data.createdAt),
    };
  });
}

export async function updateCustomerAdmin(
  id: string,
  updates: { status?: CustomerRecord['status']; notes?: string; phone?: string },
): Promise<void> {
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.status) payload.status = updates.status;
  if (updates.notes !== undefined) payload.notes = updates.notes.slice(0, 500);
  if (updates.phone !== undefined) payload.phone = updates.phone.slice(0, 30);
  await updateDoc(doc(db, 'customers', id), payload);
  void logActivity('Updated Customer', id);
}

// --- Enquiries ---
export async function fetchEnquiries(max = 150): Promise<EnquiryRecord[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(max)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        phone: String(data.phone ?? ''),
        email: String(data.email ?? ''),
        subject: String(data.subject ?? data.enquiryType ?? 'General'),
        message: String(data.message ?? ''),
        enquiryType: data.enquiryType === 'membership' ? 'membership' : 'contact',
        status: (data.status ?? 'new') as EnquiryRecord['status'],
        internalNotes: String(data.internalNotes ?? ''),
        createdAt: formatIsoDate(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

export async function updateEnquiryAdmin(
  id: string,
  status: EnquiryRecord['status'],
  internalNotes: string,
): Promise<void> {
  await updateDoc(doc(db, 'enquiries', id), {
    status,
    internalNotes: internalNotes.slice(0, 800),
  });
  void logActivity('Updated Enquiry', id, status);
}

export async function deleteEnquiryAdmin(id: string): Promise<void> {
  await deleteDoc(doc(db, 'enquiries', id));
  void logActivity('Deleted Enquiry', id);
}

// --- CMS Config ---
export async function fetchCmsConfig<T>(key: string, fallback: T): Promise<T> {
  try {
    const snap = await getDoc(doc(db, 'cms_config', sanitizeDocId(key)));
    if (!snap.exists()) return fallback;
    const raw = snap.data().payloadJson;
    if (typeof raw !== 'string') return fallback;
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return fallback;
  }
}

export async function saveCmsConfig<T>(key: string, payload: T): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Admin login required.');
  const docId = sanitizeDocId(key);
  const ref = doc(db, 'cms_config', docId);
  const existing = await getDoc(ref);
  const versionNumber = existing.exists()
    ? Number(existing.data().versionNumber ?? 0) + 1
    : 1;
  await setDoc(ref, {
    configKey: docId,
    payloadJson: JSON.stringify(payload).slice(0, 120000),
    versionNumber,
    updatedAt: serverTimestamp(),
    updatedBy: user.uid,
  });
  void logActivity('Saved Config', docId, `v${versionNumber}`);
}

// --- CMS Pages, Draft / Publish & Revisions ---
function parseJsonArray<T>(raw: unknown): T[] {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export async function fetchCmsPage(
  pageId: string,
  pageName: string,
  slug: string,
): Promise<CmsPageDoc> {
  try {
    const snap = await getDoc(doc(db, 'cms_pages', sanitizeDocId(pageId)));
    if (!snap.exists()) {
      return {
        pageId,
        pageName,
        slug,
        status: 'draft',
        draftTitle: pageName,
        draftSubtitle: '',
        draftSections: [],
        publishedTitle: pageName,
        publishedSubtitle: '',
        publishedSections: [],
        seo: { ...DEFAULT_SEO_ENTRY, title: `${pageName} | AAPKA BAZAAR` },
        versionNumber: 1,
        hasUnpublishedChanges: false,
      };
    }
    const data = snap.data();
    let seo: SeoEntry = { ...DEFAULT_SEO_ENTRY, title: `${pageName} | AAPKA BAZAAR` };
    if (typeof data.seoJson === 'string' && data.seoJson.trim()) {
      try {
        seo = { ...seo, ...(JSON.parse(data.seoJson) as Partial<SeoEntry>) };
      } catch {
        // Keep defaults
      }
    }
    return {
      pageId,
      pageName: String(data.pageName ?? pageName),
      slug: String(data.slug ?? slug),
      status: data.status === 'published' ? 'published' : 'draft',
      draftTitle: String(data.draftTitle ?? pageName),
      draftSubtitle: String(data.draftSubtitle ?? ''),
      draftSections: parseJsonArray<CmsSection>(data.draftSectionsJson),
      publishedTitle: String(data.publishedTitle ?? pageName),
      publishedSubtitle: String(data.publishedSubtitle ?? ''),
      publishedSections: parseJsonArray<CmsSection>(data.publishedSectionsJson),
      seo,
      versionNumber: Number(data.versionNumber ?? 1),
      hasUnpublishedChanges: Boolean(data.hasUnpublishedChanges),
      updatedAt: formatIsoDate(data.updatedAt),
    };
  } catch {
    return {
      pageId,
      pageName,
      slug,
      status: 'draft',
      draftTitle: pageName,
      draftSubtitle: '',
      draftSections: [],
      publishedTitle: pageName,
      publishedSubtitle: '',
      publishedSections: [],
      seo: { ...DEFAULT_SEO_ENTRY, title: `${pageName} | AAPKA BAZAAR` },
      versionNumber: 1,
      hasUnpublishedChanges: false,
    };
  }
}

export async function saveCmsPageDraft(page: CmsPageDoc): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const ref = doc(db, 'cms_pages', sanitizeDocId(page.pageId));
  await setDoc(ref, {
    pageId: page.pageId,
    pageName: page.pageName.slice(0, 80),
    slug: page.slug.slice(0, 120),
    status: page.status,
    draftTitle: page.draftTitle.slice(0, 160),
    draftSubtitle: page.draftSubtitle.slice(0, 400),
    draftSectionsJson: JSON.stringify(page.draftSections).slice(0, 180000),
    publishedTitle: page.publishedTitle.slice(0, 160),
    publishedSubtitle: page.publishedSubtitle.slice(0, 400),
    publishedSectionsJson: JSON.stringify(page.publishedSections).slice(0, 180000),
    seoJson: JSON.stringify(page.seo).slice(0, 8000),
    versionNumber: Math.max(1, page.versionNumber),
    hasUnpublishedChanges: true,
    updatedAt: serverTimestamp(),
    updatedBy: user.uid,
  });
}

export async function publishCmsPage(page: CmsPageDoc, summary = 'Published changes'): Promise<number> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const nextVersion = Math.max(1, page.versionNumber) + 1;
  const serialized = JSON.stringify(page.draftSections).slice(0, 180000);
  const batch = writeBatch(db);
  batch.set(doc(db, 'cms_pages', sanitizeDocId(page.pageId)), {
    pageId: page.pageId,
    pageName: page.pageName.slice(0, 80),
    slug: page.slug.slice(0, 120),
    status: 'published',
    draftTitle: page.draftTitle.slice(0, 160),
    draftSubtitle: page.draftSubtitle.slice(0, 400),
    draftSectionsJson: serialized,
    publishedTitle: page.draftTitle.slice(0, 160),
    publishedSubtitle: page.draftSubtitle.slice(0, 400),
    publishedSectionsJson: serialized,
    seoJson: JSON.stringify(page.seo).slice(0, 8000),
    versionNumber: nextVersion,
    hasUnpublishedChanges: false,
    updatedAt: serverTimestamp(),
    updatedBy: user.uid,
  });
  batch.set(doc(collection(db, 'page_revisions')), {
    pageId: page.pageId,
    pageName: page.pageName.slice(0, 80),
    versionNumber: nextVersion,
    previousContentJson: JSON.stringify(page.publishedSections).slice(0, 180000),
    updatedContentJson: serialized,
    summary: summary.slice(0, 240),
    updatedBy: user.uid,
    updatedByEmail: user.email ?? '',
    createdAt: serverTimestamp(),
  });
  await batch.commit();
  void logActivity('Published Page', page.pageName, `v${nextVersion}`);
  return nextVersion;
}

export async function fetchRevisions(pageId?: string): Promise<PageRevision[]> {
  try {
    const q = pageId
      ? query(
          collection(db, 'page_revisions'),
          where('pageId', '==', pageId),
          orderBy('createdAt', 'desc'),
          limit(30),
        )
      : query(collection(db, 'page_revisions'), orderBy('createdAt', 'desc'), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        pageId: String(data.pageId ?? ''),
        pageName: String(data.pageName ?? ''),
        versionNumber: Number(data.versionNumber ?? 1),
        updatedContentJson: String(data.updatedContentJson ?? '[]'),
        summary: String(data.summary ?? ''),
        updatedByEmail: String(data.updatedByEmail ?? ''),
        createdAt: formatIsoDate(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

// --- Media Library (Firebase Storage) ---
const ALLOWED_MEDIA_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'video/mp4',
  'video/webm',
]);

export async function fetchMediaLibrary(): Promise<MediaItem[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'media_library'), orderBy('createdAt', 'desc'), limit(120)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        fileName: String(data.fileName ?? ''),
        fileType: String(data.fileType ?? ''),
        storagePath: String(data.storagePath ?? ''),
        downloadUrl: safeMediaUrl(data.downloadUrl, ''),
        fileSize: Number(data.fileSize ?? 0),
        category: String(data.category ?? 'general'),
        title: String(data.title ?? data.fileName ?? ''),
        altText: String(data.altText ?? ''),
        description: String(data.description ?? ''),
        uploadedBy: String(data.uploadedBy ?? ''),
        createdAt: formatIsoDate(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

export async function uploadMediaAsset(
  file: File,
  category = 'products',
  altText = '',
): Promise<MediaItem> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  if (!ALLOWED_MEDIA_TYPES.has(file.type)) {
    throw new Error('Only JPG, PNG, WEBP images and MP4/WEBM videos are supported.');
  }
  const maxBytes = file.type.startsWith('video/') ? 50 * 1024 * 1024 : 8 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error(`File exceeds maximum size (${file.type.startsWith('video/') ? '50MB' : '8MB'}).`);
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
  const path = `cms_media/${category}/${Date.now()}_${safeName}`;
  const fileRef = storageRef(storage, path);
  await uploadBytes(fileRef, file, { contentType: file.type });
  const downloadUrl = await getDownloadURL(fileRef);

  const docRef = await addDoc(collection(db, 'media_library'), {
    fileName: safeName,
    fileType: file.type,
    storagePath: path,
    downloadUrl,
    fileSize: file.size,
    category: category.slice(0, 40),
    title: safeName.replace(/\.[^.]+$/, '').slice(0, 160),
    altText: altText.slice(0, 240),
    description: '',
    uploadedBy: user.uid,
    createdAt: serverTimestamp(),
  });

  void logActivity('Uploaded Media', safeName, category);
  return {
    id: docRef.id,
    fileName: safeName,
    fileType: file.type,
    storagePath: path,
    downloadUrl,
    fileSize: file.size,
    category,
    title: safeName.replace(/\.[^.]+$/, ''),
    altText,
    description: '',
    uploadedBy: user.uid,
    createdAt: new Date().toISOString(),
  };
}

export async function updateMediaAsset(
  id: string,
  updates: { title: string; altText: string; description: string; category: string },
): Promise<void> {
  await updateDoc(doc(db, 'media_library', id), {
    title: updates.title.slice(0, 160),
    altText: updates.altText.slice(0, 240),
    description: updates.description.slice(0, 400),
    category: updates.category.slice(0, 40),
  });
}

export async function deleteMediaAsset(item: MediaItem): Promise<void> {
  if (item.storagePath) {
    try {
      await deleteObject(storageRef(storage, item.storagePath));
    } catch {
      // Proceed removing metadata if object already deleted
    }
  }
  await deleteDoc(doc(db, 'media_library', item.id));
  void logActivity('Deleted Media', item.fileName);
}

// --- Admin Users ---
export async function fetchAdminUsers(): Promise<AdminUserRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'admins'), limit(50)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        email: String(data.email ?? ''),
        displayName: String(data.displayName ?? ''),
        role: (data.role === 'super_admin' || data.role === 'owner'
          ? 'super_admin'
          : data.role === 'admin'
            ? 'admin'
            : 'editor') as AdminUserRecord['role'],
        active: data.active !== false,
      };
    });
  } catch {
    return [];
  }
}

export async function saveAdminUser(
  uid: string,
  data: Omit<AdminUserRecord, 'id'>,
): Promise<void> {
  const id = sanitizeDocId(uid);
  const ref = doc(db, 'admins', id);
  const existing = await getDoc(ref);
  await setDoc(ref, {
    email: data.email.trim().slice(0, 160),
    displayName: data.displayName.trim().slice(0, 120),
    role: data.role,
    active: Boolean(data.active),
    createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  void logActivity('Saved Admin Role', data.email, data.role);
}

export async function deleteAdminUser(uid: string): Promise<void> {
  await deleteDoc(doc(db, 'admins', uid));
  void logActivity('Removed Admin', uid);
}

// --- Backups & Export ---
export async function fetchBackups(): Promise<BackupRecord[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'backups'), orderBy('createdAt', 'desc'), limit(25)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        label: String(data.label ?? ''),
        collectionsSummary: String(data.collectionsSummary ?? ''),
        sizeBytes: Number(data.sizeBytes ?? 0),
        createdByEmail: String(data.createdByEmail ?? ''),
        createdAt: formatIsoDate(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

export async function exportFullBackupJson(label: string): Promise<{ json: string; sizeBytes: number }> {
  const user = auth.currentUser;
  if (!user) throw new Error('Super Admin required.');
  const [products, categories, offers, banners, coupons, orders, customers, enquiries] =
    await Promise.all([
      fetchProductsAdmin().catch(() => []),
      fetchCategoriesAdmin().catch(() => []),
      fetchOffers(false).catch(() => []),
      fetchBanners(false).catch(() => []),
      fetchCoupons().catch(() => []),
      fetchOrders(300).catch(() => []),
      fetchCustomers(300).catch(() => []),
      fetchEnquiries(300).catch(() => []),
    ]);

  const dump = {
    exportedAt: new Date().toISOString(),
    label,
    products,
    categories,
    offers,
    banners,
    coupons,
    orders,
    customers,
    enquiries,
  };
  const json = JSON.stringify(dump, null, 2);
  const sizeBytes = new Blob([json]).size;

  await addDoc(collection(db, 'backups'), {
    label: label.slice(0, 120),
    collectionsSummary: `${products.length} products, ${categories.length} categories, ${orders.length} orders`,
    sizeBytes,
    createdBy: user.uid,
    createdByEmail: user.email ?? '',
    createdAt: serverTimestamp(),
  });
  void logActivity('Created Backup', label, `${Math.round(sizeBytes / 1024)} KB`);
  return { json, sizeBytes };
}

export function downloadTextFile(filename: string, content: string, mime = 'application/json') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function rowsToCsv(headers: string[], rows: (string | number)[][]): string {
  const escape = (v: string | number) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  return [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\n');
}

// --- Gallery Items CRUD (reuses Firestore `galleryItems` collection) ---
export async function fetchGalleryItemsCms(publishedOnly = false): Promise<GalleryCmsItem[]> {
  try {
    const q = publishedOnly
      ? query(collection(db, 'galleryItems'), where('isPublished', '==', true), limit(150))
      : query(collection(db, 'galleryItems'), limit(150));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const cat = String(data.category ?? 'grocery-products');
        const validCat = (
          [
            'store-interior',
            'grocery-products',
            'dry-fruits',
            'personal-care',
            'household',
            'shopping-experience',
          ].includes(cat)
            ? cat
            : 'grocery-products'
        ) as GalleryCmsItem['category'];
        return {
          id: d.id,
          title: String(data.title ?? ''),
          description: String(data.description ?? ''),
          category: validCat,
          mediaType: (data.mediaType === 'video' ? 'video' : 'image') as GalleryCmsItem['mediaType'],
          imageUrl: safeMediaUrl(data.imageUrl, ''),
          videoUrl: safeMediaUrl(data.videoUrl, ''),
          altText: String(data.altText ?? ''),
          displayOrder: Number(data.displayOrder ?? 0),
          isFeatured: Boolean(data.isFeatured),
          isPublished: Boolean(data.isPublished),
          createdAt: formatIsoDate(data.createdAt),
        };
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [];
  }
}

export async function saveGalleryItemCms(
  item: Omit<GalleryCmsItem, 'id'> & { id?: string },
): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Admin sign-in required.');
  const id = item.id ? sanitizeDocId(item.id) : sanitizeDocId(`gal_${Date.now()}`);
  const ref = doc(db, 'galleryItems', id);
  const existing = item.id ? await getDoc(ref) : null;

  const payload = {
    title: item.title.trim().slice(0, 140),
    description: item.description.trim().slice(0, 500),
    category: item.category,
    mediaType: item.mediaType,
    imageUrl: safeMediaUrl(item.imageUrl, '/assets/aistudio/grocery_7eaea3c8.jpeg'),
    videoUrl: item.videoUrl ? safeMediaUrl(item.videoUrl, '') : '',
    altText: (item.altText || item.title).trim().slice(0, 240),
    displayOrder: Math.max(0, Math.min(10000, Number(item.displayOrder) || 0)),
    isFeatured: Boolean(item.isFeatured),
    isPublished: Boolean(item.isPublished),
    createdAt: existing?.exists() ? existing.data().createdAt : serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdBy: existing?.exists() ? String(existing.data().createdBy ?? user.uid) : user.uid,
  };

  await setDoc(ref, payload);
  void logActivity(
    existing?.exists() ? 'Updated Gallery Item' : 'Added Gallery Item',
    payload.title,
    payload.category,
  );
  return id;
}

export async function deleteGalleryItemCms(id: string, title: string): Promise<void> {
  await deleteDoc(doc(db, 'galleryItems', id));
  void logActivity('Deleted Gallery Item', title);
}

// --- Safe Backup Restore (Super Admin) ---
export async function restoreBackupJson(rawJson: string): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Super Admin required.');
  const parsed = JSON.parse(rawJson) as {
    products?: GroceryProduct[];
    categories?: GroceryCategory[];
    offers?: OfferRecord[];
    banners?: BannerRecord[];
    coupons?: CouponRecord[];
  };
  let restored = 0;
  if (Array.isArray(parsed.categories)) {
    for (const c of parsed.categories.slice(0, 100)) {
      await saveCategory(c);
      restored += 1;
    }
  }
  if (Array.isArray(parsed.products)) {
    for (const p of parsed.products.slice(0, 150)) {
      await saveProduct(p);
      restored += 1;
    }
  }
  if (Array.isArray(parsed.offers)) {
    for (const o of parsed.offers.slice(0, 60)) {
      await saveOffer(o);
      restored += 1;
    }
  }
  if (Array.isArray(parsed.banners)) {
    for (const b of parsed.banners.slice(0, 40)) {
      await saveBanner(b);
      restored += 1;
    }
  }
  if (Array.isArray(parsed.coupons)) {
    for (const c of parsed.coupons.slice(0, 60)) {
      await saveCoupon(c);
      restored += 1;
    }
  }
  void logActivity('Restored Backup', `${restored} records`);
  return `Restored ${restored} catalog & marketing records from backup.`;
}

