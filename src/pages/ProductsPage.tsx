import { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import {
  NUTRAPOL_PRODUCTS,
  type NutraProduct,
  type PackSize,
  type ProductCategory,
} from '../data/products';

interface ProductsPageProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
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
  onOpenProduct: (product: NutraProduct, flavor: string) => void;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'protein-desc';

const CATEGORIES: { key: ProductCategory; label: string }[] = [
  { key: 'all', label: 'All Formulas' },
  { key: 'whey', label: 'Whey Isolate' },
  { key: 'plant', label: 'Plant Protein' },
  { key: 'clear', label: 'Clear Hydration' },
  { key: 'recovery', label: 'Creatine + Fuel' },
];

export function ProductsPage({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onAddToCart,
  onBuyNow,
  onOpenProduct,
}: ProductsPageProps) {
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = NUTRAPOL_PRODUCTS.filter((p) => {
      const catMatch =
        selectedCategory === 'all' || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.flavors.some((f) => f.name.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) =>
          (a.priceBySize[a.availableSizes[0]] ?? 0) -
          (b.priceBySize[b.availableSizes[0]] ?? 0)
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort(
        (a, b) =>
          (b.priceBySize[b.availableSizes[0]] ?? 0) -
          (a.priceBySize[a.availableSizes[0]] ?? 0)
      );
    }
    if (sortBy === 'protein-desc') {
      return [...list].sort((a, b) => b.proteinGrams - a.proteinGrams);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="space-y-3"
      >
        <p className="text-xs font-mono-tabular font-bold text-[#EF4444]">
          Privilon Healthcare Storefront · {filteredProducts.length} Formulas
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
          <span className="shimmer-text-dark">All Protein & Fuel Drops</span>
        </h1>
        <p className="text-sm sm:text-base text-[#B3A4A8] max-w-2xl">
          Filter by formula type, sort by price or protein density, and add or
          buy straight from any card—or tap a product to open its full lab page.
        </p>
      </motion.div>

      {/* Sticky Filter + Search + Sort Bar */}
      <div className="sticky top-16 z-30 bg-[#070709]/92 backdrop-blur-xl py-3 border-y border-[#EF4444]/25 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl red-black-card border border-[#EF4444]/25 overflow-x-auto shadow-sm">
          {CATEGORIES.map((cat) => {
            const active = cat.key === selectedCategory;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => onCategoryChange(cat.key)}
                className={`relative h-9 px-4 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-[#B3A4A8] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="category-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#991B1B] rounded-lg shadow-[0_4px_14px_rgba(220,38,38,0.45)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-4 h-4 text-[#B3A4A8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search flavor or formula..."
              aria-label="Search formulas"
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#EF4444]/25 bg-[#12090C] text-xs text-white placeholder:text-[#B3A4A8]/70 focus:outline-none focus:border-[#EF4444] transition-colors"
            />
          </div>

          <div className="relative">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#EF4444] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-10 pl-9 pr-4 rounded-xl border border-[#EF4444]/25 bg-[#12090C] text-xs font-semibold text-white focus:outline-none focus:border-[#EF4444] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="protein-desc">Protein: Highest First</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
              onOpenPage={onOpenProduct}
            />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="red-black-card border border-[#EF4444]/25 rounded-2xl p-12 text-center space-y-3"
        >
          <p className="font-display text-lg font-bold text-white">
            No matching formulas found
          </p>
          <p className="text-sm text-[#B3A4A8]">
            Try clearing your flavor search or switching back to all formulas.
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              onCategoryChange('all');
              onSearchChange('');
            }}
            className="btn-shine h-10 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </motion.button>
        </motion.div>
      )}
    </section>
  );
}
