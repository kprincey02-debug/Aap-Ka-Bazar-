import { useEffect, useState, type FormEvent } from 'react';
import { Loader2, LogOut, Package, UserCircle } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { fetchCustomerOrders } from '../services/groceryCmsService';
import type { OrderRecord } from '../types/cms';
function OrderStatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  const cls =
    s === 'delivered' || s === 'paid' || s === 'active'
      ? 'bg-[#EAF7ED] text-[#10552B] border-[#bce3c7]'
      : s === 'cancelled' || s === 'failed'
        ? 'bg-red-50 text-red-700 border-red-200'
        : s === 'pending' || s === 'new'
          ? 'bg-amber-50 text-amber-800 border-amber-200'
          : 'bg-[#f1f5f1] text-[#3d4a3d] border-[#dce4dc]';

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-display text-[11px] font-semibold capitalize whitespace-nowrap ${cls}`}>
      {status.replace(/_/g, ' ')}
    </span>
  );
}

const fieldCls =
  'h-[42px] w-full rounded-[10px] border border-akb-border bg-white px-3.5 font-body text-[14px] text-akb-text focus:border-[#16803C] focus:outline-none';

export function MyAccountPage({ onNavigate }: { onNavigate: (href: string) => void }) {
  const {
    user,
    authReady,
    authError,
    authSuccess,
    signInWithEmail,
    signInWithGoogle,
    registerCustomer,
    logout,
    clearAuthMessages,
    websiteSettings,
  } = useAppContext();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const sym = websiteSettings.currencySymbol || '₹';

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    setLoadingOrders(true);
    void fetchCustomerOrders(user.uid)
      .then((list) => setOrders(list))
      .finally(() => setLoadingOrders(false));
  }, [user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email, password);
      } else {
        await registerCustomer(name, email, password);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!authReady) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-akb-surface">
        <Loader2 className="h-7 w-7 animate-spin text-[#16803C]" />
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-[65vh] bg-akb-surface py-12">
        <div className="mx-auto max-w-[440px] px-4">
          <div className="rounded-[22px] border border-akb-border bg-white p-7 shadow-sm">
            <h1 className="font-display text-[24px] font-bold text-akb-text">
              {mode === 'login' ? 'Customer Sign In' : 'Create Customer Account'}
            </h1>
            <p className="mt-1 font-body text-[13.5px] text-akb-muted">
              Track your grocery orders and check out faster.
            </p>

            <div className="mt-5 grid grid-cols-2 rounded-[10px] bg-akb-surface p-1">
              <button
                type="button"
                onClick={() => {
                  clearAuthMessages();
                  setMode('login');
                }}
                className={`h-9 cursor-pointer rounded-[8px] font-display text-[13px] font-semibold ${
                  mode === 'login' ? 'bg-white text-[#10552B] shadow-xs' : 'text-akb-muted'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAuthMessages();
                  setMode('register');
                }}
                className={`h-9 cursor-pointer rounded-[8px] font-display text-[13px] font-semibold ${
                  mode === 'register' ? 'bg-white text-[#10552B] shadow-xs' : 'text-akb-muted'
                }`}
              >
                Register
              </button>
            </div>

            {authError && (
              <p className="mt-4 rounded-[10px] bg-red-50 p-3 font-body text-[12.5px] text-red-700">
                {authError}
              </p>
            )}
            {authSuccess && (
              <p className="mt-4 rounded-[10px] bg-[#EAF7ED] p-3 font-body text-[12.5px] text-[#10552B]">
                {authSuccess}
              </p>
            )}

            <form onSubmit={(e) => void handleSubmit(e)} className="mt-4 space-y-3.5">
              {mode === 'register' && (
                <div>
                  <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                    Full Name
                  </label>
                  <input required className={fieldCls} value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              )}
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Email Address
                </label>
                <input type="email" required className={fieldCls} value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block font-display text-[12.5px] font-semibold text-akb-text">
                  Password
                </label>
                <input type="password" required className={fieldCls} value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#16803C] font-display text-[14px] font-semibold text-white hover:bg-[#10552B] disabled:opacity-60"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="mt-3 inline-flex h-[42px] w-full cursor-pointer items-center justify-center rounded-[10px] border border-akb-border font-display text-[13.5px] font-semibold text-akb-text hover:bg-akb-surface"
            >
              Continue with Google
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[65vh] bg-akb-surface py-10 md:py-14">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-akb-border bg-white p-6">
          <div className="flex items-center gap-3">
            <UserCircle className="h-11 w-11 text-[#16803C]" />
            <div>
              <h1 className="font-display text-[22px] font-bold text-akb-text">
                {user.displayName || user.email?.split('@')[0]}
              </h1>
              <p className="font-body text-[13.5px] text-akb-muted">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-akb-border px-4 font-display text-[13px] font-semibold text-akb-text hover:bg-akb-surface"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="rounded-[18px] border border-akb-border bg-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <Package className="h-5 w-5 text-[#16803C]" />
            <h2 className="font-display text-[18px] font-bold text-akb-text">
              My Orders
            </h2>
          </div>

          {loadingOrders ? (
            <p className="py-8 text-center font-body text-akb-muted">Loading your orders…</p>
          ) : orders.length === 0 ? (
            <div className="rounded-[12px] border border-dashed border-akb-border bg-akb-surface p-8 text-center">
              <p className="font-body text-[14px] text-akb-muted">
                You haven&apos;t placed any orders yet.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="mt-4 inline-flex h-[40px] cursor-pointer items-center rounded-[10px] bg-[#16803C] px-5 font-display text-[13px] font-semibold text-white hover:bg-[#10552B]"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="rounded-[14px] border border-akb-border p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-[15px] font-bold text-[#10552B]">
                        {order.orderNumber}
                      </p>
                      <p className="font-body text-[12px] text-akb-muted">
                        {order.createdAt ? new Date(order.createdAt).toLocaleString('en-IN') : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <OrderStatusBadge status={order.status} />
                      <span className="font-display text-[15px] font-bold tabular-nums text-akb-text">
                        {sym}{order.total.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 font-body text-[13px] text-akb-muted">
                    {order.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
