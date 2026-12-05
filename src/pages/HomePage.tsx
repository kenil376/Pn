import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  AnimatedNumber,
  KineticMarquee,
  ShineButton,
  TiltFrame,
} from '../components/AbstractMotionBackdrop';
import type { AppPage } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { COMPANY_INFO } from '../data/company';
import {
  HERO_IMAGE_URL,
  NUTRAPOL_PRODUCTS,
  type NutraProduct,
  type PackSize,
  type ProductCategory,
} from '../data/products';

interface HomePageProps {
  onNavigate: (page: AppPage, category?: ProductCategory) => void;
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

const CATEGORY_CARDS: {
  key: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
  accent: string;
}[] = [
  {
    key: 'whey',
    title: 'Whey Isolate',
    subtitle: '27g cold-filtered · 20m absorb',
    image: NUTRAPOL_PRODUCTS[0].image ?? HERO_IMAGE_URL,
    accent: '#EF4444',
  },
  {
    key: 'plant',
    title: 'Plant Protein',
    subtitle: '150μm silk-milled pea & oat',
    image: NUTRAPOL_PRODUCTS[1].image ?? HERO_IMAGE_URL,
    accent: '#F87171',
  },
  {
    key: 'clear',
    title: 'Clear Hydration',
    subtitle: 'Crisp citrus + electrolytes',
    image: NUTRAPOL_PRODUCTS[2].image ?? HERO_IMAGE_URL,
    accent: '#DC2626',
  },
  {
    key: 'recovery',
    title: 'Creatine + Stacks',
    subtitle: 'Micronized strength & vaults',
    image: NUTRAPOL_PRODUCTS[4].image ?? HERO_IMAGE_URL,
    accent: '#FCA5A5',
  },
];

const CRAFT_STEPS = [
  {
    num: '01',
    title: '4°C Ceramic Filtration',
    desc: 'Cold cross-flow filtration protects native whey micro-fractions so zero gums or foaming agents are needed.',
  },
  {
    num: '02',
    title: '150-Micron Silk Mill',
    desc: 'Ultra-fine botanical milling dissolves in chilled water in 8 seconds with zero chalky sediment.',
  },
  {
    num: '03',
    title: 'GMP Batch-Tested Purity',
    desc: 'Manufactured under Privilon Healthcare standards and lab verified for clean amino density.',
  },
];

export function HomePage({
  onNavigate,
  onAddToCart,
  onBuyNow,
  onOpenProduct,
}: HomePageProps) {
  const featuredTop3 = NUTRAPOL_PRODUCTS.slice(0, 3);
  const floatProducts = [
    NUTRAPOL_PRODUCTS[0],
    NUTRAPOL_PRODUCTS[1],
    NUTRAPOL_PRODUCTS[2],
  ];

  return (
    <div>
      {/* 1. Crimson Red & Obsidian Black Animated Hero */}
      <section className="hero-animated-bg relative overflow-hidden text-white border-b border-[#EF4444]/25">
        {/* Drifting radial crimson & scarlet blurs inside Hero */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 38, 0], y: [0, -28, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-16 -bottom-24 w-80 h-80 rounded-full bg-[#DC2626] opacity-40 blur-[70px] pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -34, 0], y: [0, 26, 0], scale: [1, 1.12, 1] }}
          transition={{
            duration: 11,
            delay: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute right-[24%] -top-28 w-80 h-80 rounded-full bg-[#991B1B] opacity-50 blur-[75px] pointer-events-none"
        />

        <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 pb-16 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/35 text-xs font-mono-tabular text-[#FCA5A5]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>Privilon Healthcare · Code GENZ15 for 15% Off</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-5xl lg:text-[3.8rem] font-extrabold tracking-tight leading-[1.05]"
              >
                <span className="shimmer-text-hero">
                  Clean athletic protein built for the Gen Z pace.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="text-base sm:text-lg text-[#D1C4C8] leading-relaxed max-w-xl"
              >
                27g cold-filtered whey isolate, ceremonial matcha plant blends,
                and clear citrus hydration that dissolves ice-cold in 8 seconds
                with zero bloating or gums.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.34 }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <ShineButton
                  onClick={() => onNavigate('products', 'all')}
                  className="cta-glow h-12 px-7 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-extrabold border border-[#EF4444]/40"
                >
                  <span>Browse Products</span>
                  <ArrowRight className="w-4 h-4" />
                </ShineButton>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => onNavigate('macro-lab')}
                  className="h-12 px-6 rounded-xl border border-[#EF4444]/35 bg-black/50 backdrop-blur-md text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#EF4444]/15 transition-colors cursor-pointer"
                >
                  <span>Open Macro Lab</span>
                  <ArrowDownRight className="w-4 h-4 text-[#FCA5A5]" />
                </motion.button>
              </motion.div>
            </div>

            {/* Right: Hero Campaign Visual + 3 Floating Bobbing Product Pills */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              >
                <TiltFrame>
                  <div className="relative rounded-3xl overflow-hidden bg-[#12070A] border-2 border-[#EF4444]/40 min-h-[320px] lg:min-h-[410px] shadow-[0_24px_60px_rgba(220,38,38,0.28)]">
                    <motion.img
                      src={HERO_IMAGE_URL}
                      alt="NutraPol cold-filtered whey and matcha protein tubs"
                      referrerPolicy="no-referrer"
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-full h-full object-cover will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/95 via-[#180509]/35 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono-tabular text-xs text-[#FCA5A5]">
                          Express Dispatch · GMP-Certified
                        </p>
                        <p className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                          Free shipping unlocked over ₹2,499
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => onNavigate('products', 'all')}
                        className="btn-shine h-9 px-4 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer border border-[#EF4444]/40"
                      >
                        Shop Drop
                      </motion.button>
                    </div>
                  </div>
                </TiltFrame>
              </motion.div>

              {/* Floating Bobbing Mini Formula Cards */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {floatProducts.map((fp, idx) => (
                  <motion.button
                    key={fp.id}
                    type="button"
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 3.4,
                      delay: idx * 0.45,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.04, y: -10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      onOpenProduct(fp, fp.flavors[0]?.name || 'Default')
                    }
                    className="red-black-card border border-[#EF4444]/30 hover:border-[#EF4444] rounded-2xl p-2.5 flex items-center gap-2.5 text-left shadow-[0_12px_28px_rgba(0,0,0,0.65)] cursor-pointer"
                  >
                    <img
                      src={fp.image ?? HERO_IMAGE_URL}
                      alt={fp.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-xl object-cover shrink-0 border border-[#EF4444]/25"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold text-white truncate">
                        {fp.name.replace('NutraPol ', '')}
                      </p>
                      <p className="font-mono-tabular text-[11px] font-bold text-[#F87171]">
                        ₹{(fp.priceBySize[fp.availableSizes[0]] ?? 0).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Column Animated Quantitative Strip */}
          <div className="mt-12 pt-8 border-t border-[#EF4444]/25 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { target: 27, suffix: 'g', label: 'Cold-filtered protein per scoop' },
              { target: 0, suffix: 'g', label: 'Added sugar or artificial gums' },
              { target: 8, suffix: ' sec', label: 'Instant cold-water dissolution' },
              { target: 100, suffix: '%', label: 'GMP-certified lab verified' },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: 0.25 + idx * 0.08,
                }}
                className="space-y-1.5 group"
              >
                <p className="text-2xl sm:text-3xl font-bold text-white">
                  <AnimatedNumber target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="text-xs sm:text-sm text-[#B3A4A8]">
                  {stat.label}
                </p>
                <div className="h-[2.5px] w-10 bg-[#EF4444]/40 group-hover:w-24 group-hover:bg-[#EF4444] transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Crimson Kinetic Marquee */}
      <KineticMarquee />

      {/* 2. Browse by Category Showcase */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono-tabular font-bold text-[#EF4444]">
              Shop by Category
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Dialed into your training style
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products', 'all')}
            className="text-xs font-bold text-[#F87171] hover:text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORY_CARDS.map((cat, idx) => (
            <motion.button
              key={cat.key}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, type: 'spring', stiffness: 240, damping: 22 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('products', cat.key)}
              className="group relative red-black-card border border-[#EF4444]/22 hover:border-[#EF4444] rounded-2xl overflow-hidden text-left shadow-[0_14px_30px_rgba(0,0,0,0.45)] hover:shadow-[0_18px_38px_rgba(220,38,38,0.22)] transition-all cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#12070A]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-white group-hover:text-[#F87171] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#B3A4A8] mt-0.5">{cat.subtitle}</p>
                </div>
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border border-[#EF4444]/30 bg-black/50 group-hover:translate-x-1 transition-transform"
                  style={{ color: cat.accent }}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Grid */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono-tabular font-bold text-[#EF4444]">
              Bestselling Formulas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Engineered signatures ready to ship
            </h2>
          </div>

          <ShineButton
            onClick={() => onNavigate('products', 'all')}
            className="h-11 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold self-start sm:self-auto border border-[#EF4444]/40"
          >
            <span>View All {NUTRAPOL_PRODUCTS.length} Products</span>
            <ArrowRight className="w-4 h-4 text-[#FCA5A5]" />
          </ShineButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredTop3.map((product, index) => (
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
      </section>

      {/* 4. 3-Step Craftsmanship Showcase */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pb-14 pt-4 space-y-8">
        <div className="space-y-1.5">
          <p className="text-xs font-mono-tabular font-bold text-[#F87171]">
            Clean Process
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            How NutraPol keeps every scoop effortless
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CRAFT_STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.1, type: 'spring', stiffness: 230, damping: 22 }}
              whileHover={{ y: -6 }}
              className="group red-black-card border border-[#EF4444]/22 hover:border-[#EF4444] rounded-2xl p-6 space-y-4 transition-all hover:shadow-[0_18px_38px_rgba(220,38,38,0.2)]"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#EF4444] to-[#991B1B] text-white font-mono-tabular text-sm font-black flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700 ease-out shadow-[0_6px_18px_rgba(220,38,38,0.45)]">
                {step.num}
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                {step.title}
              </h3>
              <p className="text-sm text-[#B3A4A8] leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Privilon Healthcare Pvt. Ltd. — Leadership & Company Details */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pb-20 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="red-black-card border border-[#EF4444]/30 rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        >
          {/* Top Crimson-Black Gradient Banner */}
          <div className="bg-gradient-to-r from-[#1A0509] via-[#7F1D1D] to-[#DC2626] px-6 sm:px-10 py-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EF4444]/25">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#FCA5A5]">
                <Building2 className="w-4 h-4" />
                <span>Parent Manufacturer & Direct Desk</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                {COMPANY_INFO.name}
              </h2>
              <p className="text-sm text-[#FFD6D6]">{COMPANY_INFO.tagline}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('craft')}
              className="btn-shine h-11 px-5 rounded-xl bg-black/75 border border-white/25 text-white text-xs font-bold inline-flex items-center gap-2 self-start md:self-auto hover:bg-black transition-colors cursor-pointer"
            >
              <span>Full Company Profile</span>
              <ArrowRight className="w-4 h-4 text-[#EF4444]" />
            </button>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Animated Founder Cards with Conic Spinning Halo & Orbiting Dot */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {COMPANY_INFO.founders.map((founder, fIdx) => (
                <motion.div
                  key={founder.name}
                  whileHover={{ y: -6 }}
                  className="bg-[#070709] border border-[#EF4444]/25 hover:border-[#EF4444]/60 rounded-2xl p-6 text-center space-y-3 transition-colors"
                >
                  <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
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
                    <motion.div
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2.5,
                        delay: fIdx * 0.6,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute inset-0 pointer-events-none"
                    >
                      <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#EF4444] shadow-[0_0_12px_#EF4444]" />
                    </motion.div>

                    <div className="relative z-10 w-[82px] h-[82px] rounded-full bg-gradient-to-br from-[#DC2626] via-[#991B1B] to-[#1A0509] text-white flex items-center justify-center font-display text-2xl font-extrabold shadow-lg border border-[#EF4444]/40">
                      {founder.initials}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {founder.name}
                    </h3>
                    <p className="text-xs font-mono-tabular font-bold text-[#F87171]">
                      {founder.role}
                    </p>
                    <p className="text-xs text-[#B3A4A8] mt-1">
                      {founder.note}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right: Direct Contact Rows & Action Links */}
            <div className="lg:col-span-6 space-y-3.5">
              <div className="flex items-center gap-3.5 bg-[#070709] border border-[#EF4444]/22 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#991B1B] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#B3A4A8]">Phone</p>
                  <a
                    href={COMPANY_INFO.telHref}
                    className="font-mono-tabular text-sm font-bold text-white hover:text-[#F87171]"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-[#070709] border border-[#EF4444]/22 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#EF4444] to-[#7F1D1D] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#B3A4A8]">Email</p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="text-sm font-bold text-white hover:text-[#F87171] break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-[#070709] border border-[#EF4444]/22 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-[#991B1B] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#B3A4A8]">
                    Manufacturing Facility Address
                  </p>
                  <p className="text-sm font-semibold text-white leading-snug">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <a
                  href={COMPANY_INFO.telHref}
                  className="btn-shine h-10 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-xs font-bold flex items-center justify-center gap-1.5 border border-[#EF4444]/35"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 rounded-xl bg-[#1A080C] border border-[#EF4444]/35 text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#EF4444]/20 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#F87171]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="h-10 rounded-xl border border-[#EF4444]/40 text-[#FCA5A5] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#DC2626] hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
                <a
                  href={COMPANY_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 rounded-xl border border-[#EF4444]/25 bg-[#070709] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:border-[#EF4444] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#EF4444]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
