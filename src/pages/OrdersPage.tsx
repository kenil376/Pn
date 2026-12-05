import type { User } from 'firebase/auth';
import { ArrowRight, PackageCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { ShineButton } from '../components/AbstractMotionBackdrop';

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  city: string;
  paymentMethod: string;
  total: number;
  itemCount: number;
  summary: string;
  status: 'confirmed' | 'preparing' | 'shipped' | 'delivered';
  createdAtLabel: string;
}

interface OrdersPageProps {
  user: User | null;
  orders: OrderRecord[];
  loading: boolean;
  onGoToAccount: () => void;
  onGoToProducts: () => void;
}

const ORDER_STEPS = ['confirmed', 'preparing', 'shipped', 'delivered'] as const;

export function OrdersPage({
  user,
  orders,
  loading,
  onGoToAccount,
  onGoToProducts,
}: OrdersPageProps) {
  return (
    <section className="max-w-[1000px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="border-b border-[#EF4444]/25 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <p className="text-xs font-mono-tabular font-bold text-[#EF4444]">
            Order Tracking & Receipts
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
            <span className="shimmer-text-dark">Your NutraPol Orders</span>
          </h1>
        </div>
        {user && (
          <p className="text-xs text-[#B3A4A8]">
            Signed in as{' '}
            <span className="font-semibold text-white">{user.email}</span>
          </p>
        )}
      </motion.div>

      {!user ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="red-black-card border border-[#EF4444]/30 rounded-3xl p-10 text-center space-y-5 shadow-[0_22px_54px_rgba(0,0,0,0.65)]"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          >
            <PackageCheck className="w-10 h-10 text-[#EF4444] mx-auto" />
          </motion.div>
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-white">
              Sign in with Google to view orders
            </h2>
            <p className="text-sm text-[#B3A4A8] max-w-md mx-auto">
              Every Google ID maintains its own private order history, delivery
              status timeline, and saved checkout receipts.
            </p>
          </div>
          <ShineButton
            onClick={onGoToAccount}
            className="cta-glow h-11 px-6 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-extrabold mx-auto border border-[#EF4444]/40"
          >
            <span>Continue with Google</span>
            <ArrowRight className="w-4 h-4" />
          </ShineButton>
        </motion.div>
      ) : loading ? (
        <div className="red-black-card border border-[#EF4444]/25 rounded-2xl p-10 text-center text-sm text-[#B3A4A8]">
          Loading your saved orders...
        </div>
      ) : orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="red-black-card border border-[#EF4444]/25 rounded-3xl p-10 text-center space-y-4 shadow-sm"
        >
          <p className="font-display text-xl font-bold text-white">
            No orders yet for {user.displayName?.split(' ')[0] || 'your account'}
          </p>
          <p className="text-sm text-[#B3A4A8] max-w-sm mx-auto">
            Add any protein formula to your cart and place an order to see live
            tracking here.
          </p>
          <ShineButton
            onClick={onGoToProducts}
            className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-extrabold mx-auto border border-[#EF4444]/40"
          >
            <span>Browse All Formulas</span>
            <ArrowRight className="w-4 h-4" />
          </ShineButton>
        </motion.div>
      ) : (
        <div className="space-y-5">
          {orders.map((order, idx) => {
            const activeStepIdx = Math.max(
              0,
              ORDER_STEPS.indexOf(order.status)
            );
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                transition={{ delay: idx * 0.07, duration: 0.35 }}
                className="red-black-card border border-[#EF4444]/25 hover:border-[#EF4444] rounded-2xl p-6 space-y-5 transition-colors shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono-tabular text-sm font-bold text-white">
                      Order #{order.orderNumber}
                    </p>
                    <p className="text-xs text-[#B3A4A8] mt-0.5">
                      {order.createdAtLabel} · {order.city} ·{' '}
                      {order.paymentMethod}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-white bg-[#10B981] px-3 py-1 rounded-lg capitalize">
                    {order.status}
                  </span>
                </div>

                {/* Animated 4-step tracking progress */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {ORDER_STEPS.map((stepName, sIdx) => {
                    const reached = sIdx <= activeStepIdx;
                    return (
                      <div key={stepName} className="space-y-1.5">
                        <div className="h-1.5 rounded-full bg-[#070709] border border-[#EF4444]/20 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: reached ? 1 : 0 }}
                            transition={{ duration: 0.55, delay: sIdx * 0.1 }}
                            style={{ originX: 0 }}
                            className="h-full bg-gradient-to-r from-[#EF4444] to-[#991B1B]"
                          />
                        </div>
                        <p
                          className={`text-[11px] capitalize ${
                            reached
                              ? 'font-semibold text-white'
                              : 'text-[#B3A4A8]/50'
                          }`}
                        >
                          {stepName}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <p className="text-sm text-[#B3A4A8]">{order.summary}</p>

                <div className="pt-3 border-t border-[#EF4444]/22 flex items-center justify-between text-xs">
                  <span className="text-[#B3A4A8]">
                    {order.itemCount}{' '}
                    {order.itemCount === 1 ? 'item' : 'items'}
                  </span>
                  <span className="font-mono-tabular font-bold text-base text-[#F87171]">
                    ₹{order.total.toLocaleString('en-IN')}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
