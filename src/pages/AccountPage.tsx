import { useState } from 'react';
import type { User } from 'firebase/auth';
import { ArrowRight, CheckCircle2, LogOut, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { ShineButton } from '../components/AbstractMotionBackdrop';
import { signInWithGoogleAccount, signOutAccount } from '../firebase';

interface AccountPageProps {
  user: User | null;
  onGoToOrders: () => void;
  onGoToProducts: () => void;
}

export function AccountPage({
  user,
  onGoToOrders,
  onGoToProducts,
}: AccountPageProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleAuth = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await signInWithGoogleAccount();
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to connect Google account.';
      if (msg.includes('popup-closed-by-user')) {
        setErrorMsg('Google sign-in popup was closed before completing.');
      } else if (msg.includes('popup-blocked')) {
        setErrorMsg(
          'Please allow popups in your browser to sign in with Google.'
        );
      } else {
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await signOutAccount();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to log out.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-[680px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="red-black-card border border-[#EF4444]/30 rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
      >
        <div className="px-6 sm:px-8 py-6 bg-gradient-to-r from-[#1F070C] via-[#7F1D1D] to-[#DC2626] text-white border-b border-[#EF4444]/25">
          <p className="text-xs font-mono-tabular text-[#FCA5A5]">
            NutraPol Member Access
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
            {user ? (
              <span className="shimmer-text-hero">Your Google Account</span>
            ) : mode === 'signin' ? (
              <span className="shimmer-text-hero">Sign in with Google</span>
            ) : (
              <span className="shimmer-text-hero">Sign up with Google</span>
            )}
          </h1>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {user ? (
            <>
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-5 p-5 rounded-2xl bg-[#070709] border border-[#EF4444]/25"
              >
                {/* Avatar with Conic Spinning Halo Ring & Orbiting Glowing Dot */}
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="conic-ring-spin absolute inset-0 rounded-full p-[3px]"
                    style={{
                      background:
                        'conic-gradient(from 0deg, #EF4444, #FCA5A5, #18060A, #EF4444)',
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-[#070709]" />
                  </div>

                  {/* Orbiting Glowing Dot */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#EF4444] shadow-[0_0_12px_#EF4444]" />
                  </motion.div>

                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User avatar'}
                      referrerPolicy="no-referrer"
                      className="relative z-10 w-[54px] h-[54px] rounded-full object-cover"
                    />
                  ) : (
                    <div className="relative z-10 w-[54px] h-[54px] rounded-full bg-gradient-to-br from-[#DC2626] to-[#991B1B] text-white flex items-center justify-center font-display font-bold text-xl">
                      {(user.displayName || user.email || 'N')[0].toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold text-white truncate">
                    {user.displayName || 'NutraPol Member'}
                  </p>
                  <p className="text-sm text-[#B3A4A8] truncate">
                    {user.email}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-[#10B981] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Verified Google Session</span>
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onGoToOrders}
                  className="h-12 px-5 rounded-xl bg-[#070709] border border-[#EF4444]/25 text-white text-sm font-semibold flex items-center justify-between hover:border-[#EF4444] transition-colors cursor-pointer"
                >
                  <span>View My Orders</span>
                  <ArrowRight className="w-4 h-4 text-[#F87171]" />
                </motion.button>

                <ShineButton
                  onClick={onGoToProducts}
                  className="cta-glow h-12 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-extrabold border border-[#EF4444]/40"
                >
                  <span>Shop Formulas</span>
                  <ArrowRight className="w-4 h-4" />
                </ShineButton>
              </div>

              <div className="pt-4 border-t border-[#EF4444]/22 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  disabled={loading}
                  onClick={handleGoogleAuth}
                  className="h-11 px-4 rounded-xl border border-[#EF4444]/25 bg-[#070709] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:border-[#EF4444] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 text-[#F87171]" />
                  <span>
                    {loading ? 'Opening Google...' : 'Switch Google Account'}
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  disabled={loading}
                  onClick={handleLogout}
                  className="h-11 px-4 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/12 text-[#FCA5A5] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#EF4444]/25 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </motion.button>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#070709] border border-[#EF4444]/25">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setErrorMsg(null);
                  }}
                  className={`relative py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'signin'
                      ? 'text-white'
                      : 'text-[#B3A4A8] hover:text-white'
                  }`}
                >
                  {mode === 'signin' && (
                    <motion.span
                      layoutId="account-auth-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#991B1B] rounded-lg"
                    />
                  )}
                  <span className="relative z-10 font-bold">Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMsg(null);
                  }}
                  className={`relative py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'text-white'
                      : 'text-[#B3A4A8] hover:text-white'
                  }`}
                >
                  {mode === 'signup' && (
                    <motion.span
                      layoutId="account-auth-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#991B1B] rounded-lg"
                    />
                  )}
                  <span className="relative z-10 font-bold">Sign Up</span>
                </button>
              </div>

              <p className="text-sm text-[#B3A4A8] leading-relaxed">
                {mode === 'signin'
                  ? 'Select your Google ID to load your personal NutraPol cart, saved macro goal, and order tracking receipts.'
                  : 'Create your NutraPol profile in one click with Google. Every user opens their own Google account cleanly.'}
              </p>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/40 text-xs text-[#FCA5A5]"
                >
                  {errorMsg}
                </div>
              )}

              <ShineButton
                disabled={loading}
                onClick={handleGoogleAuth}
                className="cta-glow w-full h-12 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-extrabold disabled:opacity-60 border border-[#EF4444]/40"
              >
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99-3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                </span>
                <span>
                  {loading
                    ? 'Connecting Google ID...'
                    : mode === 'signin'
                      ? 'Continue with Google'
                      : 'Sign Up with Google'}
                </span>
              </ShineButton>
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
}
