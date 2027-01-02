# Security Specification — Aap Ka Bazar Admin Panel & Firestore Rules

## 1. Data Invariants
1. Only verified administrators (`email == "kprincey02@gmail.com"` with `email_verified == true`, or a UID present in `/admins/{uid}`) may write to `siteSettings`, `galleryItems`, or `products`, or read/delete `enquiries`.
2. `siteSettings/main` is publicly readable so every visitor sees the live logo, colors, text, and hero images, while writes require verified admin privileges and valid 6-digit hex colors.
3. `galleryItems` public `get` and `list` only return documents where `isPublished == true`. Admins may read, list, create, update, and delete all gallery documents.
4. `products` public `get` and `list` only return documents where `active == true`. Admins may manage all product documents.
5. `enquiries` allows public `create` with strict field validation (`status == 'new'`, `createdAt == request.time`, size bounds). Because enquiries contain PII (`name`, `phone`, `email`), `read`, `list`, `update`, and `delete` are strictly restricted to verified admins.
6. Client SDKs can never create, update, or delete `/admins/{userId}` documents (preventing self-assigned admin privilege escalation).
7. Every document ID path variable must satisfy `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars) on single-document operations.
8. Every `createdAt` must equal `request.time` on `create` and stay immutable on `update`; every `updatedAt` must equal `request.time` on `create` and `update`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated settings hijack**: Anonymous `setDoc` to `/siteSettings/main` with `brandName: "Hacked"`.
2. **Spoofed admin email**: Signed-in user with `email: "kprincey02@gmail.com"` and `email_verified: false` updating `/siteSettings/main`.
3. **Self-assigned admin**: Non-admin user creating `/admins/{ownUid}` with `{ role: "owner" }`.
4. **Ghost/shadow field injection**: Admin updating `/siteSettings/main` with extra field `isSuperRoot: true`.
5. **Color injection**: Admin updating `/siteSettings/main` with `primaryBlue: "red; background:url(javascript:alert(1))"`.
6. **Huge string / DoW attack**: Admin creating `/galleryItems/item-1` with a 50,000-char `description`.
7. **ID poisoning**: Admin creating `/products/<1500-char-junk-id>`.
8. **Draft gallery scraping**: Public visitor listing `/galleryItems` without `where('isPublished', '==', true)`.
9. **Enquiry PII scraping**: Non-admin authenticated user attempting `getDocs(collection(db, 'enquiries'))`.
10. **Enquiry status tampering**: Public visitor creating `/enquiries/e1` with `status: "reviewed"`.
11. **Backdated timestamp**: Admin creating `/products/p1` with `createdAt: Timestamp(2020-01-01)`.
12. **Author UID spoofing**: Admin creating `/galleryItems/g1` with `createdBy: "someone-else-uid"`.
