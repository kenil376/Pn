import { useState } from 'react';
import { ArrowUpRight, Check, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'motion/react';
import type { NutraProduct, PackSize } from '../data/products';
import { SachetVaultArtwork, TiltFrame } from './AbstractMotionBackdrop';

interface ProductCardProps {
  product: NutraProduct;
  index: number;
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
  onOpenPage: (product: NutraProduct, selectedFlavor: string) => void;
}

export function ProductCard({
  product,
  index,
  onAddToCart,
  onBuyNow,
  onOpenPage,
}: ProductCardProps) {
  const [selectedFlavor, setSelectedFlavor] = useState(
    product.flavors[0]?.name || 'Default'
  );
  const [justAdded, setJustAdded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const defaultSize = product.availableSizes[0];
  const basePrice = product.priceBySize[defaultSize] ?? 0;
  const mrpPrice = product.mrpBySize[defaultSize] ?? basePrice;
  const discountPct =
    mrpPrice > basePrice
      ? Math.round(((mrpPrice - basePrice) / mrpPrice) * 100)
      : 0;

  const handleAddClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onAddToCart(product, selectedFlavor, defaultSize, 1, rect);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleBuyClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onBuyNow(product, selectedFlavor, defaultSize, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 34, scale: 0.93 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 20,
        delay: Math.min(index * 0.07, 0.38),
      }}
    >
      <TiltFrame>
        <article
          onClick={() => onOpenPage(product, selectedFlavor)}
          className="red-black-card group relative border border-[#EF4444]/22 rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:border-[#EF4444]/80 hover:shadow-[0_24px_48px_rgba(220,38,38,0.25)] transition-all duration-300"
        >
          {/* 4:3 Studio Media Container */}
          <div className="relative aspect-[4/3] w-full bg-[#090608] overflow-hidden">
            {product.isVaultVisual ? (
              <SachetVaultArtwork />
            ) : product.image && !imgFailed ? (
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover group-hover:scale-[1.09] transition-transform duration-500 ease-out will-change-transform"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#12090C] p-6 text-center">
                <span className="font-display text-lg font-bold text-white">
                  NutraPol
                </span>
                <span className="text-xs text-[#B3A4A8] mt-1">
                  {product.name}
                </span>
              </div>
            )}

            <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-[#070709]/85 backdrop-blur-md border border-[#EF4444]/40 text-[#EF4444] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-[#B3A4A8]">
                <span className="truncate font-medium">
                  {product.categoryLabel} · {product.proteinGrams}g Protein ·{' '}
                  {product.servings900g} Servings
                </span>
                <span className="inline-flex items-center gap-1 text-[#FCA5A5] font-mono-tabular font-bold shrink-0">
                  <Star className="w-3.5 h-3.5 fill-[#EF4444] text-[#EF4444]" />
                  {product.rating}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold tracking-tight text-white leading-snug group-hover:text-[#FCA5A5] transition-colors">
                {product.name}
              </h3>

              <p className="text-sm text-[#B3A4A8] line-clamp-2 leading-relaxed">
                {product.subtitle}
              </p>
            </div>

            {/* Flavor swatches + Pricing + Dual Add/Buy CTA */}
            <div className="space-y-4 pt-3 border-t border-white/10">
              <div
                className="flex items-center justify-between gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2.5">
                  {product.flavors.map((flav) => {
                    const active = flav.name === selectedFlavor;
                    return (
                      <motion.button
                        key={flav.name}
                        type="button"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.85 }}
                        aria-label={`Select ${flav.name} flavor`}
                        title={flav.name}
                        onClick={() => setSelectedFlavor(flav.name)}
                        className="relative w-5 h-5 rounded-full cursor-pointer flex items-center justify-center border border-white/20"
                        style={{ backgroundColor: flav.swatchHex }}
                      >
                        {active && (
                          <motion.span
                            layoutId={`swatch-ring-${product.id}`}
                            transition={{
                              type: 'spring',
                              stiffness: 450,
                              damping: 26,
                            }}
                            className="absolute -inset-1 rounded-full border-2 border-[#EF4444]"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
                <span className="text-xs font-medium text-[#B3A4A8] truncate">
                  {selectedFlavor}
                </span>
              </div>

              {/* Price row with MRP strikethrough & savings */}
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono-tabular text-lg font-bold text-white">
                    ₹{basePrice.toLocaleString('en-IN')}
                  </span>
                  {mrpPrice > basePrice && (
                    <span className="font-mono-tabular text-xs text-[#B3A4A8]/65 line-through">
                      ₹{mrpPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {discountPct > 0 && (
                  <span className="font-mono-tabular text-xs font-bold text-[#34D399]">
                    {discountPct}% OFF
                  </span>
                )}
              </div>

              {/* Dual E-Commerce Buttons: Add to Cart + Buy Now */}
              <div className="grid grid-cols-2 gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={handleAddClick}
                  className={`h-10 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                    justAdded
                      ? 'bg-[#10B981] text-[#042119]'
                      : 'border border-[#EF4444]/40 text-white bg-white/6 hover:bg-[#EF4444]/20'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-3.5 h-3.5 text-[#EF4444]" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={handleBuyClick}
                  className="btn-shine h-10 px-3 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold flex items-center justify-center whitespace-nowrap cursor-pointer shadow-sm"
                >
                  <span>Buy Now</span>
                </motion.button>
              </div>
            </div>
          </div>
        </article>
      </TiltFrame>
    </motion.div>
  );
}
