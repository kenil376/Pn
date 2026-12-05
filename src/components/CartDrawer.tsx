import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { PackSize } from '../data/products';

export interface CartItemData {
  id: string;
  productId: string;
  productName: string;
  flavor: string;
  size: PackSize;
  unitPrice: number;
  quantity: number;
}

export interface CheckoutPayload {
  customerName: string;
  customerEmail: string;
  phone: string;
  shippingAddress: string;
  city: string;
  postalCode: string;
  paymentMethod: 'UPI / Card' | 'Cash on Delivery';
  promoCode?: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  user: User | null;
  items: CartItemData[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, nextQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onRequireAuth: () => void;
  onPlaceOrder: (payload: CheckoutPayload) => Promise<string>;
  onOpenOrders: () => void;
}

const FREE_SHIPPING_THRESHOLD = 2499;

export function CartDrawer({
  isOpen,
  user,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onRequireAuth,
  onPlaceOrder,
  onOpenOrders,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'UPI / Card' | 'Cash on Delivery'
  >('UPI / Card');
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [confirmedOrderNum, setConfirmedOrderNum] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.displayName || '');
      setCustomerEmail(user.email || '');
    }
  }, [user]);

  useEffect(() => {
    if (!isOpen && step === 'confirmed') {
      setStep('bag');
      setConfirmedOrderNum(null);
    }
  }, [isOpen, step]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const discount =
    appliedPromo === 'GENZ15' ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingFee =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const total = afterDiscount + shippingFee;
  const freeShipRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - afterDiscount
  );
  const shipProgress = Math.min(1, afterDiscount / FREE_SHIPPING_THRESHOLD);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'GENZ15') {
      setAppliedPromo('GENZ15');
      setPromoError(null);
    } else {
      setPromoError('Try code GENZ15 for 15% off your drop.');
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onRequireAuth();
      return;
    }
    if (
      customerName.trim().length < 1 ||
      phone.trim().length < 6 ||
      shippingAddress.trim().length < 5 ||
      city.trim().length < 2 ||
      postalCode.trim().length < 4
    ) {
      setCheckoutError('Please complete all shipping fields accurately.');
      return;
    }
    setSubmitting(true);
    setCheckoutError(null);
    try {
      const orderNum = await onPlaceOrder({
        customerName: customerName.trim().slice(0, 100),
        customerEmail: (customerEmail || user.email || '').trim().slice(0, 160),
        phone: phone.trim().slice(0, 24),
        shippingAddress: shippingAddress.trim().slice(0, 240),
        city: city.trim().slice(0, 80),
        postalCode: postalCode.trim().slice(0, 16),
        paymentMethod,
        promoCode: appliedPromo ?? undefined,
        subtotal,
        discount,
        shippingFee,
        total,
      });
      setConfirmedOrderNum(orderNum);
      setStep('confirmed');
    } catch (err) {
      setCheckoutError(
        err instanceof Error ? err.message : 'Unable to place order right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-gradient-to-b from-[#12090C] to-[#070709] text-white h-full flex flex-col border-l border-[#EF4444]/25 shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-[#1D070C] to-[#0C080A] border-b border-[#EF4444]/25 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    aria-label="Back to bag"
                    onClick={() => setStep('bag')}
                    className="w-8 h-8 rounded-lg border border-[#EF4444]/30 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#EF4444]" />
                  </motion.button>
                )}
                <h2 className="font-display text-lg font-bold">
                  {step === 'bag'
                    ? 'Your Cart'
                    : step === 'checkout'
                      ? 'Express Checkout'
                      : 'Order Confirmed'}
                </h2>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                aria-label="Close cart drawer"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#B3A4A8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {step === 'confirmed' && confirmedOrderNum ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="red-black-card border border-[#10B981]/40 rounded-2xl p-6 text-center space-y-4 my-6 shadow-xl"
                >
                  <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                    className="w-16 h-16 rounded-full bg-[#10B981] text-[#042119] flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(16,185,129,0.45)]"
                  >
                    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                      <motion.path
                        d="M5 13l4 4L19 7"
                        stroke="#042119"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
                      />
                    </svg>
                  </motion.div>
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs text-[#34D399] font-bold">
                      Order #{confirmedOrderNum}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Confirmed & Preparing
                    </h3>
                  </div>
                  <p className="text-sm text-[#B3A4A8] leading-relaxed">
                    Your fresh Privilon Healthcare NutraPol batch is queued for
                    dispatch and saved to your Google account.
                  </p>
                  <div className="pt-2 space-y-2.5">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        onClose();
                        onOpenOrders();
                      }}
                      className="btn-shine w-full h-11 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-bold cursor-pointer"
                    >
                      Track Order in History
                    </motion.button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full h-11 rounded-xl border border-white/15 bg-transparent text-white text-sm font-semibold hover:bg-white/8 transition-colors cursor-pointer"
                    >
                      Keep Shopping
                    </button>
                  </div>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity }}
                    className="w-16 h-16 rounded-2xl red-black-card border border-[#EF4444]/30 flex items-center justify-center text-[#EF4444]"
                  >
                    <ShoppingBag className="w-7 h-7" />
                  </motion.div>
                  <div className="space-y-1">
                    <p className="font-display text-lg font-bold text-white">
                      Your cart is empty
                    </p>
                    <p className="text-sm text-[#B3A4A8] max-w-xs">
                      Pick a cold-filtered protein tub or test all 6 formulas in
                      the Discovery Sachet Vault.
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    className="btn-shine h-10 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold cursor-pointer"
                  >
                    Browse Formulas
                  </motion.button>
                </div>
              ) : step === 'bag' ? (
                <>
                  {/* Free Shipping Progress */}
                  <div className="red-black-card border border-[#EF4444]/25 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-white">
                        {freeShipRemaining === 0
                          ? 'Free express delivery unlocked'
                          : `Add ₹${freeShipRemaining.toLocaleString('en-IN')} for free delivery`}
                      </span>
                      <span className="font-mono-tabular font-bold text-[#FCA5A5]">
                        {Math.round(shipProgress * 100)}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: shipProgress }}
                        transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                        style={{ originX: 0 }}
                        className="h-full bg-gradient-to-r from-[#EF4444] to-[#991B1B] rounded-full"
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  <AnimatePresence initial={false}>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <motion.div
                          layout
                          key={item.id}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 60 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                          className="red-black-card border border-[#EF4444]/20 rounded-2xl p-4 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <p className="font-display text-sm font-bold text-white truncate">
                              {item.productName}
                            </p>
                            <p className="text-xs text-[#B3A4A8]">
                              {item.flavor} · {item.size}
                            </p>
                            <p className="font-mono-tabular text-sm font-bold text-[#FCA5A5]">
                              ₹
                              {(
                                item.unitPrice * item.quantity
                              ).toLocaleString('en-IN')}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="h-9 px-1.5 rounded-xl border border-white/15 bg-[#070709] flex items-center gap-2">
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.8 }}
                                aria-label="Decrease item quantity"
                                onClick={() =>
                                  onUpdateQuantity(item.id, item.quantity - 1)
                                }
                                className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white/10 cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </motion.button>
                              <span className="font-mono-tabular text-xs font-bold w-4 text-center">
                                {item.quantity}
                              </span>
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.8 }}
                                aria-label="Increase item quantity"
                                onClick={() =>
                                  onUpdateQuantity(item.id, item.quantity + 1)
                                }
                                className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white/10 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </motion.button>
                            </div>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.85 }}
                              aria-label="Remove item"
                              onClick={() => onRemoveItem(item.id)}
                              className="w-9 h-9 rounded-xl border border-white/12 flex items-center justify-center text-[#B3A4A8] hover:text-[#EF4444] hover:border-[#EF4444]/40 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </AnimatePresence>

                  {/* Promo Code */}
                  <form
                    onSubmit={handleApplyPromo}
                    className="red-black-card border border-[#EF4444]/20 rounded-2xl p-4 space-y-2"
                  >
                    <label
                      htmlFor="promo-input"
                      className="text-xs font-semibold text-white block"
                    >
                      Promo Code (Try GENZ15)
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="promo-input"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="GENZ15"
                        className="flex-1 h-10 px-3 rounded-xl border border-white/15 bg-[#070709] text-xs font-mono-tabular uppercase text-white focus:outline-none focus:border-[#EF4444]"
                      />
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.94 }}
                        className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold cursor-pointer"
                      >
                        Apply
                      </motion.button>
                    </div>
                    {appliedPromo && (
                      <p className="text-xs text-[#34D399] font-medium">
                        {appliedPromo} applied — 15% off!
                      </p>
                    )}
                    {promoError && (
                      <p className="text-xs text-[#FCA5A5]">{promoError}</p>
                    )}
                  </form>
                </>
              ) : (
                <form
                  id="nutrapol-checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-4"
                >
                  {!user && (
                    <div className="red-black-card border border-[#EF4444]/50 rounded-2xl p-4 space-y-3">
                      <p className="text-xs text-[#B3A4A8] leading-relaxed">
                        Sign in with your Google ID so this order is saved to
                        your personal NutraPol account.
                      </p>
                      <button
                        type="button"
                        onClick={onRequireAuth}
                        className="btn-shine w-full h-10 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold cursor-pointer"
                      >
                        Sign In with Google
                      </button>
                    </div>
                  )}

                  <div className="red-black-card border border-[#EF4444]/20 rounded-2xl p-4 space-y-3">
                    <p className="text-xs font-semibold text-white">
                      Delivery Details
                    </p>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-[#070709] text-sm text-white focus:outline-none focus:border-[#EF4444]"
                    />
                    <input
                      type="email"
                      required
                      maxLength={160}
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-[#070709] text-sm text-white focus:outline-none focus:border-[#EF4444]"
                    />
                    <input
                      type="tel"
                      required
                      maxLength={24}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile Number"
                      className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-[#070709] text-sm text-white focus:outline-none focus:border-[#EF4444]"
                    />
                    <input
                      type="text"
                      required
                      maxLength={240}
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Street Address, Hostel / Flat No."
                      className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-[#070709] text-sm text-white focus:outline-none focus:border-[#EF4444]"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        maxLength={80}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-[#070709] text-sm text-white focus:outline-none focus:border-[#EF4444]"
                      />
                      <input
                        type="text"
                        required
                        maxLength={16}
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="PIN / Postal Code"
                        className="w-full h-11 px-3.5 rounded-xl border border-white/15 bg-[#070709] text-sm text-white focus:outline-none focus:border-[#EF4444]"
                      />
                    </div>
                  </div>

                  <div className="red-black-card border border-[#EF4444]/20 rounded-2xl p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-white">
                      Payment Method
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {(['UPI / Card', 'Cash on Delivery'] as const).map(
                        (pm) => (
                          <button
                            key={pm}
                            type="button"
                            onClick={() => setPaymentMethod(pm)}
                            className={`h-11 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                              paymentMethod === pm
                                ? 'border-[#EF4444] bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white'
                                : 'border-white/15 bg-[#070709] text-[#B3A4A8]'
                            }`}
                          >
                            {pm}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {checkoutError && (
                    <p className="text-xs text-[#FCA5A5] bg-[#3B0912]/70 border border-[#EF4444]/40 rounded-xl p-3">
                      {checkoutError}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Footer Totals & Action */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="p-6 bg-[#0C080A] border-t border-[#EF4444]/20 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#B3A4A8]">
                    <span>Subtotal</span>
                    <span className="font-mono-tabular">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#34D399]">
                      <span>Discount ({appliedPromo})</span>
                      <span className="font-mono-tabular">
                        -₹{discount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#B3A4A8]">
                    <span>Express Shipping</span>
                    <span className="font-mono-tabular">
                      {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                    <span>Total</span>
                    <span className="font-mono-tabular text-base text-[#FCA5A5]">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setStep('checkout')}
                    className="btn-shine cta-glow w-full h-12 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-bold cursor-pointer"
                  >
                    Proceed to Checkout
                  </motion.button>
                ) : (
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    form="nutrapol-checkout-form"
                    disabled={submitting}
                    className="btn-shine cta-glow w-full h-12 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-bold disabled:opacity-50 cursor-pointer"
                  >
                    {submitting
                      ? 'Confirming Order...'
                      : user
                        ? `Place Order · ₹${total.toLocaleString('en-IN')}`
                        : 'Sign In with Google to Place Order'}
                  </motion.button>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
