import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Lock, Ticket } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import {
  placeOrderTransaction,
  validateCouponCode,
} from '../services/groceryCmsService';
import type { OrderRecord } from '../types/cms';
import type { CartEntry } from '../types/store';

const fieldCls =
  'h-[42px] w-full rounded-[10px] border border-akb-border bg-white px-3.5 font-body text-[14px] text-akb-text focus:border-[#16803C] focus:outline-none';

export function CheckoutPage({
  items,
  onClearCart,
  onNavigate,
}: {
  items: CartEntry[];
  onClearCart: () => void;
  onNavigate: (href: string) => void;
}) {
  const { user, deliveryConfig, paymentConfig, websiteSettings } = useAppContext();
  const sym = websiteSettings.currencySymbol || '₹';

  const [customerName, setCustomerName] = useState(user?.displayName ?? '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(user?.email ?? '');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<OrderRecord['paymentMethod']>('cod');

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMsg, setCouponMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<OrderRecord | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.sellingPrice * i.quantity, 0);
  const deliveryFee = (() => {
    if (!deliveryConfig.deliveryEnabled) return 0;
    const pinRule = deliveryConfig.pinCodes.find(
      (p) => p.active && p.pinCode === pinCode.trim(),
    );
    if (deliveryConfig.freeDeliveryThreshold > 0 && subtotal >= deliveryConfig.freeDeliveryThreshold) {
      return 0;
    }
    return pinRule ? pinRule.charge : deliveryConfig.defaultCharge;
  })();
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyCoupon = async () => {
    setCouponMsg(null);
    try {
      const res = await validateCouponCode(couponInput, subtotal);
      setAppliedCoupon(res.coupon.code);
      setDiscountAmount(res.discount);
      setCouponMsg({ type: 'ok', text: `Coupon ${res.coupon.code} applied (-${sym}${res.discount})!` });
    } catch (err) {
      setAppliedCoupon('');
      setDiscountAmount(0);
      setCouponMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Invalid coupon code.',
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!user) {
      setErrorMsg('Please sign in first to place your order securely.');
      return;
    }
    if (items.length === 0) {
      setErrorMsg('Your cart is empty.');
      return;
    }
    if (deliveryConfig.deliveryEnabled && deliveryConfig.minOrderAmount > 0 && subtotal < deliveryConfig.minOrderAmount) {
      setErrorMsg(`Minimum order amount is ${sym}${deliveryConfig.minOrderAmount}.`);
      return;
    }
    setSubmitting(true);
    try {
      const order = await placeOrderTransaction({
        customerName,
        phone,
        email: email || user.email || '',
        address,
        pinCode,
        landmark,
        orderNotes,
        paymentMethod,
        couponCode: appliedCoupon,
        cartItems: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        deliveryConfig,
        orderPrefix: websiteSettings.orderPrefix,
      });
      setPlacedOrder(order);
      onClearCart();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not place your order.');
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <main className="min-h-[65vh] bg-akb-surface py-12">
        <div className="mx-auto max-w-[600px] px-4">
          <div className="rounded-[22px] border border-[#bce3c7] bg-white p-8 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#16803C]" />
            <h1 className="mt-3 font-display text-[26px] font-bold text-[#10552B]">
              Order Confirmed!
            </h1>
            <p className="mt-1 font-body text-[14.5px] text-akb-muted">
              Thank you, <strong>{placedOrder.customerName}</strong>. Your order number is:
            </p>
            <p className="mt-3 inline-block rounded-[10px] bg-[#EAF7ED] px-4 py-2 font-mono text-[18px] font-bold text-[#10552B]">
              {placedOrder.orderNumber}
            </p>
            <div className="mt-5 rounded-[12px] bg-[#f8faf8] p-4 text-left font-body text-[13.5px] text-[#334033] space-y-1">
              <p><strong>Items:</strong> {placedOrder.items.length}</p>
              <p><strong>Total Paid / Due:</strong> {sym}{placedOrder.total.toLocaleString('en-IN')}</p>
              <p><strong>Payment Method:</strong> {placedOrder.paymentMethod.toUpperCase()}</p>
              <p><strong>Delivery Address:</strong> {placedOrder.address} (PIN: {placedOrder.pinCode})</p>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/my-account')}
                className="inline-flex h-[42px] cursor-pointer items-center rounded-[10px] bg-[#16803C] px-5 font-display text-[13.5px] font-semibold text-white hover:bg-[#10552B]"
              >
                View My Orders
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex h-[42px] cursor-pointer items-center rounded-[10px] border border-akb-border px-5 font-display text-[13.5px] font-semibold text-akb-text"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[65vh] bg-akb-surface py-10 md:py-14">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-[28px] font-bold text-akb-text sm:text-[34px]">
          Checkout
        </h1>
        <p className="mt-1 font-body text-[14px] text-akb-muted">
          Prices, coupons, and stock are verified securely when your order is submitted.
        </p>

        {!user && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-[#bce3c7] bg-[#EAF7ED] p-5">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-[#10552B]" />
              <p className="font-body text-[14px] text-[#10552B]">
                Please sign in to your customer account to place an order and track deliveries.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/my-account')}
              className="inline-flex h-[40px] cursor-pointer items-center rounded-[10px] bg-[#16803C] px-5 font-display text-[13px] font-semibold text-white hover:bg-[#10552B]"
            >
              Sign In / Create Account
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="mt-5 rounded-[12px] border border-red-200 bg-red-50 p-3.5 font-body text-[13.5px] text-red-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-[18px] border border-akb-border bg-white p-6 space-y-4">
            <h2 className="font-display text-[18px] font-bold text-akb-text">
              Delivery Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Full Name *
                </label>
                <input required className={fieldCls} value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Phone Number *
                </label>
                <input required className={fieldCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 9876543210" />
              </div>
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Email Address *
                </label>
                <input type="email" required className={fieldCls} value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  PIN Code *
                </label>
                <input required className={fieldCls} value={pinCode} onChange={(e) => setPinCode(e.target.value)} placeholder="826001" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Full Delivery Address *
                </label>
                <textarea required rows={3} className="w-full rounded-[10px] border border-akb-border p-3 font-body text-[14px] focus:border-[#16803C] focus:outline-none" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Landmark (optional)
                </label>
                <input className={fieldCls} value={landmark} onChange={(e) => setLandmark(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Order Notes (optional)
                </label>
                <input className={fieldCls} value={orderNotes} onChange={(e) => setOrderNotes(e.target.value)} placeholder="Call on arrival" />
              </div>
            </div>

            <div className="border-t border-akb-border pt-4">
              <h2 className="mb-3 font-display text-[17px] font-bold text-akb-text">
                Payment Method
              </h2>
              <div className="space-y-2.5">
                {paymentConfig.codEnabled && (
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-akb-border p-3 font-display text-[13.5px] font-semibold">
                    <input type="radio" name="pay" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-[#16803C]" />
                    Cash on Delivery (COD)
                  </label>
                )}
                {paymentConfig.upiEnabled && (
                  <label className="flex cursor-pointer flex-col gap-1 rounded-[10px] border border-akb-border p-3 font-display text-[13.5px] font-semibold">
                    <span className="flex items-center gap-2.5">
                      <input type="radio" name="pay" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="accent-[#16803C]" />
                      UPI Payment
                    </span>
                    {paymentConfig.upiId && (
                      <span className="pl-6 font-body text-[12px] text-akb-muted">UPI ID: {paymentConfig.upiId}</span>
                    )}
                  </label>
                )}
                {paymentConfig.otherEnabled && (
                  <label className="flex cursor-pointer flex-col gap-1 rounded-[10px] border border-akb-border p-3 font-display text-[13.5px] font-semibold">
                    <span className="flex items-center gap-2.5">
                      <input type="radio" name="pay" checked={paymentMethod === 'other'} onChange={() => setPaymentMethod('other')} className="accent-[#16803C]" />
                      Offline / Bank Instructions
                    </span>
                    {paymentConfig.otherInstructions && (
                      <span className="pl-6 font-body text-[12px] text-akb-muted">{paymentConfig.otherInstructions}</span>
                    )}
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="h-fit rounded-[18px] border border-akb-border bg-white p-5 space-y-4">
            <h2 className="font-display text-[17px] font-bold text-akb-text">
              Order Summary ({items.length})
            </h2>
            <div className="max-h-[240px] space-y-2 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between gap-2 font-body text-[13px]">
                  <span className="truncate text-akb-text">{item.name} × {item.quantity}</span>
                  <span className="font-semibold tabular-nums">{sym}{item.sellingPrice * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-akb-border pt-3">
              <div className="flex gap-2">
                <input
                  className={`${fieldCls} h-[38px] flex-1 uppercase`}
                  placeholder="COUPON CODE"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                />
                <button
                  type="button"
                  onClick={() => void handleApplyCoupon()}
                  className="inline-flex h-[38px] cursor-pointer items-center gap-1 rounded-[10px] border border-[#16803C] px-3 font-display text-[12.5px] font-semibold text-[#16803C] hover:bg-[#EAF7ED]"
                >
                  <Ticket className="h-3.5 w-3.5" />
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p className={`mt-1.5 font-body text-[12px] ${couponMsg.type === 'ok' ? 'text-[#16803C]' : 'text-red-600'}`}>
                  {couponMsg.text}
                </p>
              )}
            </div>

            <div className="space-y-1.5 border-t border-akb-border pt-3 font-body text-[13.5px]">
              <div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">{sym}{subtotal}</span></div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#16803C]"><span>Discount</span><span className="tabular-nums">-{sym}{discountAmount}</span></div>
              )}
              <div className="flex justify-between"><span>Delivery</span><span className="tabular-nums">{deliveryFee === 0 ? 'FREE' : `${sym}${deliveryFee}`}</span></div>
              <div className="flex justify-between pt-2 font-display text-[17px] font-bold text-[#10552B]">
                <span>Total</span>
                <span className="tabular-nums">{sym}{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !user || items.length === 0}
              className="inline-flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#16803C] font-display text-[14px] font-semibold text-white hover:bg-[#10552B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {submitting ? 'Placing Order…' : 'Place Order Securely'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
