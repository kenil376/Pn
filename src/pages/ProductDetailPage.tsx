import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SachetVaultArtwork,
  ShineButton,
  TiltFrame,
} from '../components/AbstractMotionBackdrop';
import {
  NUTRAPOL_PRODUCTS,
  type NutraProduct,
  type PackSize,
  type ProductReview,
} from '../data/products';

interface ProductDetailPageProps {
  product: NutraProduct;
  initialFlavor?: string;
  user: User | null;
  reviews: ProductReview[];
  onBack: () => void;
  onSelectProduct: (product: NutraProduct) => void;
  onAddToCart: (
    product: NutraProduct,
    flavor: string,
    size: PackSize,
    quantity: number,
    sourceRect?: DOMRect
  ) => void;
  onBuyNow: (
    product: NutraProduct,
    flavor: string,
    size: PackSize,
    quantity: number
  ) => void;
  onSubmitReview: (payload: {
    productId: string;
    flavor: string;
    rating: number;
    headline: string;
    comment: string;
  }) => Promise<void>;
  onDeleteReview: (reviewId: string) => Promise<void>;
  onRequireAuth: () => void;
}

export function ProductDetailPage({
  product,
  initialFlavor,
  user,
  reviews,
  onBack,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  onSubmitReview,
  onDeleteReview,
  onRequireAuth,
}: ProductDetailPageProps) {
  const [flavor, setFlavor] = useState(
    initialFlavor || product.flavors[0]?.name || 'Default'
  );
  const [size, setSize] = useState<PackSize>(product.availableSizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [rating, setRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    setFlavor(initialFlavor || product.flavors[0]?.name || 'Default');
    setSize(product.availableSizes[0]);
    setQuantity(1);
    setAddedFeedback(false);
    setHeadline('');
    setComment('');
    setRating(5);
    setReviewError(null);
  }, [product, initialFlavor]);

  const activeFlavorObj =
    product.flavors.find((f) => f.name === flavor) || product.flavors[0];
  const unitPrice = product.priceBySize[size] ?? 0;
  const mrpPrice = product.mrpBySize[size] ?? unitPrice;
  const discountPct =
    mrpPrice > unitPrice
      ? Math.round(((mrpPrice - unitPrice) / mrpPrice) * 100)
      : 0;
  const productReviews = reviews.filter((r) => r.productId === product.id);

  const currentIdx = NUTRAPOL_PRODUCTS.findIndex((p) => p.id === product.id);
  const nextProduct =
    NUTRAPOL_PRODUCTS[(currentIdx + 1) % NUTRAPOL_PRODUCTS.length];

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onAddToCart(product, flavor, size, quantity, rect);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onRequireAuth();
      return;
    }
    if (headline.trim().length < 2 || comment.trim().length < 5) {
      setReviewError('Please add a short headline and at least 5 characters.');
      return;
    }
    setSubmittingReview(true);
    setReviewError(null);
    try {
      await onSubmitReview({
        productId: product.id,
        flavor,
        rating,
        headline: headline.trim(),
        comment: comment.trim(),
      });
      setHeadline('');
      setComment('');
      setRating(5);
    } catch (err) {
      setReviewError(
        err instanceof Error ? err.message : 'Unable to post review.'
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-14">
      {/* Page Breadcrumb & Quick Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EF4444]/25 pb-5">
        <motion.button
          type="button"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="h-10 px-4 rounded-xl border border-[#EF4444]/30 red-black-card text-xs font-semibold text-white inline-flex items-center gap-2 hover:border-[#EF4444] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#EF4444]" />
          <span>Back to All Formulas</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectProduct(nextProduct)}
          className="h-10 px-4 rounded-xl red-black-card border border-[#EF4444]/30 text-xs font-semibold text-white inline-flex items-center gap-2 hover:border-[#EF4444] cursor-pointer"
        >
          <span>Next: {nextProduct.name}</span>
          <ArrowRight className="w-4 h-4 text-[#F87171]" />
        </motion.button>
      </div>

      {/* Main PDP Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: 3D Tilt Visual & Animated Macro Bars */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="lg:col-span-6 space-y-6"
        >
          <TiltFrame>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="aspect-[4/3] w-full rounded-3xl overflow-hidden bg-[#12070A] border border-[#EF4444]/35 shadow-[0_24px_60px_rgba(220,38,38,0.22)]"
            >
              {product.isVaultVisual ? (
                <SachetVaultArtwork />
              ) : (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
            </motion.div>
          </TiltFrame>

          {/* Animated Macro Bars */}
          <div className="red-black-card border border-[#EF4444]/22 rounded-2xl p-6 space-y-5 shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
            <p className="text-xs font-mono-tabular font-bold text-[#F87171]">
              Per Scoop Profile · {product.absorptionSpeed}
            </p>
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Protein', val: `${product.proteinGrams}g` },
                { label: 'BCAAs', val: `${product.bcaaGrams}g` },
                { label: 'Sugar', val: `${product.sugarGrams}g` },
                { label: 'Energy', val: `${product.calories} kcal` },
              ].map((macro, i) => (
                <motion.div
                  key={macro.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="bg-[#070709] border border-[#EF4444]/22 rounded-xl p-3 text-center"
                >
                  <p className="font-mono-tabular text-lg font-bold text-white">
                    {macro.val}
                  </p>
                  <p className="text-[11px] text-[#B3A4A8] mt-0.5">
                    {macro.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              {[
                {
                  name: 'Digestibility & Clean Absorption',
                  pct: product.digestionScore,
                },
                {
                  name: 'Cold-Water Solubility',
                  pct: 97,
                },
              ].map((bar, idx) => (
                <div key={bar.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-white">{bar.name}</span>
                    <span className="font-mono-tabular font-bold text-[#F87171]">
                      {bar.pct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#070709] border border-[#EF4444]/20 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: bar.pct / 100 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.15 + idx * 0.12,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ originX: 0 }}
                      className="h-full bg-gradient-to-r from-[#EF4444] to-[#991B1B] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Contiguous Purchase Module */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.08 }}
          className="lg:col-span-6 red-black-card border border-[#EF4444]/30 rounded-3xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-24 shadow-[0_22px_54px_rgba(0,0,0,0.65)]"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-mono-tabular font-bold text-[#F87171]">
                {product.categoryLabel} · {product.badgeText}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-mono-tabular font-bold text-white">
                <Star className="w-3.5 h-3.5 fill-[#EF4444] text-[#EF4444]" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-2.5 shrink-0">
                <motion.span
                  key={unitPrice}
                  initial={{ scale: 1.15, color: '#EF4444' }}
                  animate={{ scale: 1, color: '#FFFFFF' }}
                  className="font-mono-tabular text-2xl font-bold"
                >
                  ₹{unitPrice.toLocaleString('en-IN')}
                </motion.span>
                {mrpPrice > unitPrice && (
                  <span className="font-mono-tabular text-sm text-[#B3A4A8]/70 line-through">
                    ₹{mrpPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {discountPct > 0 && (
                  <span className="font-mono-tabular text-xs font-bold text-[#10B981]">
                    {discountPct}% OFF
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#B3A4A8] leading-relaxed pt-1">
              {product.description}
            </p>
          </div>

          {/* Flavor Selector with sliding crimson pill */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Select Flavor</span>
              <span className="text-[#B3A4A8]">{activeFlavorObj?.note}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.flavors.map((flav) => {
                const selected = flav.name === flavor;
                return (
                  <motion.button
                    key={flav.name}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setFlavor(flav.name)}
                    className={`relative h-11 px-4 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'border-[#EF4444] text-white'
                        : 'border-[#EF4444]/25 bg-[#070709] text-[#D1C4C8] hover:border-[#EF4444]/60'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="pdp-flavor-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 28,
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#991B1B] rounded-xl"
                      />
                    )}
                    <span
                      className="relative z-10 w-3.5 h-3.5 rounded-full border border-white/30"
                      style={{ backgroundColor: flav.swatchHex }}
                    />
                    <span className="relative z-10 font-bold">{flav.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Pack Size Selector */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-white block">
              Pack Size
            </span>
            <div className="flex gap-2.5">
              {product.availableSizes.map((s) => {
                const active = s === size;
                const priceForSize = product.priceBySize[s] ?? 0;
                return (
                  <motion.button
                    key={s}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSize(s)}
                    className={`relative flex-1 py-3 px-4 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#EF4444] text-white'
                        : 'border-[#EF4444]/25 bg-[#070709] text-[#B3A4A8] hover:border-[#EF4444]/60'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pdp-size-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 28,
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#991B1B] rounded-xl"
                      />
                    )}
                    <span className="relative z-10 font-bold">{s}</span>
                    <span className="relative z-10 font-mono-tabular ml-2 opacity-90">
                      ₹{priceForSize.toLocaleString('en-IN')}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Dual E-Commerce CTAs */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="h-12 px-2.5 rounded-xl border border-[#EF4444]/25 bg-[#070709] flex items-center gap-3 text-white">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.8 }}
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#EF4444]/20 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </motion.button>
                <motion.span
                  key={quantity}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  className="font-mono-tabular text-sm font-bold w-5 text-center"
                >
                  {quantity}
                </motion.span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.8 }}
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#EF4444]/20 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </motion.button>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleAdd}
                className={`flex-1 h-12 px-5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#10B981] text-white'
                    : 'border-2 border-[#EF4444] text-white bg-[#070709] hover:bg-[#EF4444]/18'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4 text-[#F87171]" />
                    <span>
                      Add to Cart · ₹{(unitPrice * quantity).toLocaleString('en-IN')}
                    </span>
                  </>
                )}
              </motion.button>
            </div>

            <ShineButton
              onClick={() => onBuyNow(product, flavor, size, quantity)}
              className="cta-glow w-full h-12 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-extrabold border border-[#EF4444]/40"
            >
              <span>
                Buy Now · Express Checkout (₹
                {(unitPrice * quantity).toLocaleString('en-IN')})
              </span>
              <ArrowRight className="w-4 h-4" />
            </ShineButton>
          </div>

          {/* Clean Label Ingredients */}
          <div className="pt-5 border-t border-[#EF4444]/22 space-y-2">
            <p className="text-xs font-semibold text-white">
              Clean Label Ingredients · {product.mixabilityNote}
            </p>
            <p className="text-xs text-[#B3A4A8] leading-relaxed">
              {product.ingredients.join(' · ')}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Verified Member Reviews */}
      <section className="pt-8 border-t border-[#EF4444]/25 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            Member Reviews ({productReviews.length})
          </h2>
          <p className="text-xs text-[#B3A4A8] mt-1">
            Signed-in Google members can publish verified reviews below.
          </p>
        </div>

        <form
          onSubmit={handleReviewSubmit}
          className="red-black-card border border-[#EF4444]/25 rounded-2xl p-6 space-y-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-white">
              {user
                ? `Posting as ${user.displayName || user.email}`
                : 'Sign in with Google to leave a review'}
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  type="button"
                  whileHover={{ scale: 1.25, rotate: 6 }}
                  whileTap={{ scale: 0.85 }}
                  aria-label={`Rate ${star} stars`}
                  onClick={() => setRating(star)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 transition-colors ${
                      star <= rating
                        ? 'fill-[#EF4444] text-[#EF4444]'
                        : 'text-[#B3A4A8]/30'
                    }`}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              maxLength={100}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Short headline (e.g. Zero bloat, blends fast)"
              className="sm:col-span-1 px-3.5 py-2.5 rounded-xl border border-[#EF4444]/25 bg-[#070709] text-sm text-white placeholder:text-[#B3A4A8]/60 focus:outline-none focus:border-[#EF4444]"
            />
            <input
              type="text"
              maxLength={500}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share taste, mixability, and recovery notes..."
              className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#EF4444]/25 bg-[#070709] text-sm text-white placeholder:text-[#B3A4A8]/60 focus:outline-none focus:border-[#EF4444]"
            />
          </div>

          {reviewError && (
            <p className="text-xs text-[#F87171]">{reviewError}</p>
          )}

          <div className="flex justify-end">
            {user ? (
              <motion.button
                type="submit"
                whileTap={{ scale: 0.94 }}
                disabled={submittingReview}
                className="btn-shine h-10 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
              >
                {submittingReview ? 'Publishing...' : 'Post Review'}
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onRequireAuth}
                className="btn-shine h-10 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold cursor-pointer"
              >
                Sign In with Google to Post
              </motion.button>
            )}
          </div>
        </form>

        {productReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {productReviews.map((rev, idx) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="red-black-card border border-[#EF4444]/22 rounded-2xl p-5 space-y-2 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-3.5 h-3.5 fill-[#EF4444] text-[#EF4444]"
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#B3A4A8]">
                      {rev.createdAtLabel}
                    </span>
                    {user && rev.userId === user.uid && (
                      <button
                        type="button"
                        onClick={() => void onDeleteReview(rev.id)}
                        aria-label="Delete your review"
                        className="text-[#B3A4A8] hover:text-[#EF4444] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="font-semibold text-sm text-white">
                  {rev.headline}
                </p>
                <p className="text-xs text-[#B3A4A8] leading-relaxed">
                  {rev.comment}
                </p>
                <p className="text-xs font-semibold text-[#F87171] pt-1">
                  {rev.authorName} · {rev.flavor}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#B3A4A8]">
            No reviews on this formula yet. Be the first to review it!
          </p>
        )}
      </section>
    </div>
  );
}
