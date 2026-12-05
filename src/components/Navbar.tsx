import type { RefObject } from 'react';
import type { User } from 'firebase/auth';
import { Search, ShoppingBag, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';

export type AppPage =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'macro-lab'
  | 'orders'
  | 'craft'
  | 'account';

interface NavbarProps {
  currentPage: AppPage;
  user: User | null;
  cartCount: number;
  cartBumpKey: number;
  searchQuery: string;
  cartButtonRef: RefObject<HTMLButtonElement | null>;
  onSearchChange: (q: string) => void;
  onNavigate: (page: AppPage) => void;
  onOpenCart: () => void;
}

const NAV_LINKS: { page: AppPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'products', label: 'Products' },
  { page: 'macro-lab', label: 'Macro Lab' },
  { page: 'orders', label: 'Orders' },
  { page: 'craft', label: 'Company' },
];

export function Navbar({
  currentPage,
  user,
  cartCount,
  cartBumpKey,
  searchQuery,
  cartButtonRef,
  onSearchChange,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  const effectiveNavPage =
    currentPage === 'product-detail' ? 'products' : currentPage;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      className="sticky top-0 z-40 bg-gradient-to-r from-[#08080B]/95 via-[#18060A]/95 to-[#08080B]/95 backdrop-blur-xl border-b border-[#EF4444]/25 text-white shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand mark */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('home')}
          className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5"
        >
          <motion.span
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.4 }}
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#EF4444] to-[#7F1D1D] text-white font-display text-sm font-black grid place-items-center shadow-[0_0_18px_rgba(239,68,68,0.5)]"
          >
            N
          </motion.span>
          <span>
            Nutra<span className="text-[#EF4444]">Pol</span>
          </span>
        </motion.button>

        {/* Live E-Commerce Search Bar */}
        <div className="hidden xl:block relative w-64">
          <Search className="w-4 h-4 text-[#FCA5A5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (currentPage !== 'products') {
                onNavigate('products');
              }
            }}
            placeholder="Search whey, matcha, creatine..."
            aria-label="Search products"
            className="w-full h-9 pl-10 pr-4 rounded-xl bg-white/8 border border-[#EF4444]/25 text-xs text-white placeholder:text-[#B3A4A8] focus:outline-none focus:border-[#EF4444] transition-colors"
          />
        </div>

        {/* Zone 2: Clean single-line page links */}
        <nav
          aria-label="Primary page navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#C7B8BC]"
        >
          {NAV_LINKS.map((link) => {
            const active = effectiveNavPage === link.page;
            return (
              <motion.button
                key={link.page}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onNavigate(link.page)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-white font-bold' : 'hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-gradient-to-r from-[#EF4444] to-[#DC2626] rounded-full shadow-[0_0_12px_rgba(239,68,68,0.8)]"
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Zone 3: Cart with bump + Google Sign In / Profile */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            ref={cartButtonRef}
            key={`cart-btn-${cartBumpKey}`}
            type="button"
            initial={cartBumpKey > 0 ? { scale: 1.22, rotate: -4 } : false}
            animate={{ scale: 1, rotate: 0 }}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 460, damping: 18 }}
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="btn-shine h-10 px-4 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold flex items-center gap-2 shadow-[0_6px_22px_rgba(220,38,38,0.4)] whitespace-nowrap shrink-0 cursor-pointer border border-[#EF4444]/40"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            <span className="font-mono-tabular text-xs px-1.5 py-0.5 rounded-full bg-[#070709] text-[#FCA5A5] font-extrabold">
              {cartCount}
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => onNavigate('account')}
            className={`h-10 px-3.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-[175px] ${
              currentPage === 'account'
                ? 'bg-[#EF4444] border-[#EF4444] text-white'
                : 'bg-white/8 border-[#EF4444]/30 text-white hover:border-[#EF4444]'
            }`}
          >
            {user ? (
              <>
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Google account'}
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 rounded-full object-cover shrink-0 border border-[#EF4444]"
                  />
                ) : (
                  <UserIcon className="w-4 h-4 shrink-0 text-[#FCA5A5]" />
                )}
                <span className="truncate">
                  {user.displayName?.split(' ')[0] || 'Account'}
                </span>
              </>
            ) : (
              <>
                <UserIcon className="w-4 h-4 shrink-0 text-[#FCA5A5]" />
                <span>Sign In</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile horizontal page bar */}
      <div className="md:hidden border-t border-[#EF4444]/20 px-4 py-2 flex items-center gap-2.5 overflow-x-auto">
        {NAV_LINKS.map((link) => {
          const active = effectiveNavPage === link.page;
          return (
            <button
              key={link.page}
              type="button"
              onClick={() => onNavigate(link.page)}
              className={`text-xs font-semibold whitespace-nowrap shrink-0 py-1.5 px-3 rounded-lg transition-colors cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white'
                  : 'text-[#C7B8BC] hover:text-white'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </div>
    </motion.header>
  );
}
