import { Minus, Plus, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import type { CartEntry, ProductItem } from '../types/store';

export function CartPage({
  items,
  onAddToCart,
  onDecrementCart,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: {
  items: CartEntry[];
  onAddToCart: (product: ProductItem) => void;
  onDecrementCart: (productId: string) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onNavigate: (href: string) => void;
}) {
  const { deliveryConfig, websiteSettings } = useAppContext();
  const sym = websiteSettings.currencySymbol || '₹';
  const subtotal = items.reduce((sum, i) => sum + i.sellingPrice * i.quantity, 0);
  const deliveryEstimate =
    deliveryConfig.deliveryEnabled &&
    !(deliveryConfig.freeDeliveryThreshold > 0 && subtotal >= deliveryConfig.freeDeliveryThreshold)
      ? deliveryConfig.defaultCharge
      : 0;

  return (
    <main className="min-h-[65vh] bg-akb-surface py-10 md:py-14">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-[28px] font-bold text-akb-text sm:text-[34px]">
              Your Shopping Cart
            </h1>
            <p className="font-body text-[14px] text-akb-muted">
              Review your grocery items before proceeding to checkout.
            </p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              className="cursor-pointer font-display text-[13px] font-semibold text-red-600 hover:underline"
            >
              Clear Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="rounded-[18px] border border-dashed border-akb-border bg-white px-6 py-16 text-center">
            <ShoppingCart className="mx-auto h-10 w-10 text-akb-muted" />
            <h2 className="mt-3 font-display text-[20px] font-bold text-akb-text">
              Your cart is empty
            </h2>
            <p className="mt-1 font-body text-[14px] text-akb-muted">
              Explore fresh staples, spices, dry fruits, and everyday essentials.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="mt-5 inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-[10px] bg-akb-blue px-6 font-display text-[14px] font-semibold text-white hover:bg-akb-blue-hover"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-4 rounded-[16px] border border-akb-border bg-white p-4"
                >
                  <img
                    src={item.imageUrl || '/assets/aistudio/grocery_7eaea3c8.jpeg'}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-[12px] border border-akb-border object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-display text-[15px] font-bold text-akb-text">
                      {item.name}
                    </h3>
                    <p className="font-body text-[12.5px] text-akb-muted">
                      {item.weight} · {sym}{item.sellingPrice} each
                    </p>
                    {item.isDemo && (
                      <span className="mt-1 inline-block rounded bg-amber-50 px-2 py-0.5 font-display text-[10.5px] font-bold text-amber-800">
                        Preview Item
                      </span>
                    )}
                    <div className="mt-2.5 flex items-center gap-3">
                      <div className="inline-flex items-center rounded-[9px] border border-akb-border bg-akb-surface">
                        <button
                          type="button"
                          onClick={() => onDecrementCart(item.productId)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-akb-text hover:text-akb-blue"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[28px] text-center font-display text-[13.5px] font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onAddToCart({
                              productId: item.productId,
                              name: item.name,
                              slug: item.productId,
                              brand: 'Aap Ka Bazar',
                              categoryId: '',
                              description: '',
                              imageUrl: item.imageUrl,
                              weight: item.weight,
                              sellingPrice: item.sellingPrice,
                              stockStatus: 'in_stock',
                              featured: false,
                              active: true,
                              isDemo: item.isDemo,
                            })
                          }
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-akb-text hover:text-akb-blue"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId)}
                        className="inline-flex cursor-pointer items-center gap-1 font-display text-[12px] font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="font-display text-[16px] font-bold tabular-nums text-akb-text">
                    {sym}{(item.sellingPrice * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-[18px] border border-akb-border bg-white p-5 shadow-xs">
              <h2 className="font-display text-[17px] font-bold text-akb-text">
                Order Summary
              </h2>
              <div className="mt-4 space-y-2.5 font-body text-[14px] text-akb-muted">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-akb-text tabular-nums">
                    {sym}{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Delivery</span>
                  <span className="font-semibold text-akb-text tabular-nums">
                    {deliveryEstimate === 0 ? 'FREE' : `${sym}${deliveryEstimate}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-akb-border pt-3 font-display text-[16px] font-bold text-akb-text">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">
                    {sym}{(subtotal + deliveryEstimate).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
              <p className="mt-3 font-body text-[12px] text-akb-muted">
                Coupons, PIN-code delivery fees, and live stock are verified at checkout.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/checkout')}
                className="mt-4 inline-flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#16803C] font-display text-[14px] font-semibold text-white hover:bg-[#10552B]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="mt-2.5 inline-flex h-[40px] w-full cursor-pointer items-center justify-center rounded-[10px] border border-akb-border font-display text-[13px] font-semibold text-akb-text hover:bg-akb-surface"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
