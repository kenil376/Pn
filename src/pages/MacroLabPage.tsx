import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ShineButton } from '../components/AbstractMotionBackdrop';
import {
  NUTRAPOL_PRODUCTS,
  type NutraProduct,
  type PackSize,
} from '../data/products';

export type FitnessGoal = 'lean_muscle' | 'daily_recovery' | 'plant_power';
type MixBase = 'water' | 'oat_milk' | 'almond_milk';

interface MacroLabPageProps {
  goal: FitnessGoal;
  onGoalChange: (goal: FitnessGoal) => void;
  onAddToCart: (
    product: NutraProduct,
    flavor: string,
    size: PackSize,
    quantity: number,
    sourceRect?: DOMRect
  ) => void;
  onOpenProduct: (product: NutraProduct, flavor: string) => void;
}

const GOAL_CONFIG: Record<
  FitnessGoal,
  {
    label: string;
    productId: string;
    summary: string;
    liquidColor: string;
    highlightColor: string;
  }
> = {
  lean_muscle: {
    label: 'Lean Muscle',
    productId: 'whey-obsidian-cacao',
    summary: 'Rapid 20-minute cold-filtered whey isolate absorption post-lift.',
    liquidColor: '#7F1D1D',
    highlightColor: '#EF4444',
  },
  daily_recovery: {
    label: 'Daily Recovery',
    productId: 'clear-yuzu-hydrate',
    summary: 'Light citrus hydrolyzed protein with 400mg sea electrolytes.',
    liquidColor: '#B91C1C',
    highlightColor: '#FCA5A5',
  },
  plant_power: {
    label: 'Plant Power',
    productId: 'plant-ceremonial-matcha',
    summary: '150-micron fermented pea & pumpkin seed with Kyoto matcha.',
    liquidColor: '#991B1B',
    highlightColor: '#F87171',
  },
};

const BASE_ADDONS: Record<
  MixBase,
  { label: string; extraProtein: number; extraCalories: number }
> = {
  water: { label: 'Chilled Water', extraProtein: 0, extraCalories: 0 },
  oat_milk: { label: 'Barista Oat Milk', extraProtein: 3, extraCalories: 95 },
  almond_milk: { label: 'Roasted Almond', extraProtein: 2, extraCalories: 45 },
};

export function MacroLabPage({
  goal,
  onGoalChange,
  onAddToCart,
  onOpenProduct,
}: MacroLabPageProps) {
  const [scoops, setScoops] = useState<1 | 2 | 3>(2);
  const [base, setBase] = useState<MixBase>('water');
  const [added, setAdded] = useState(false);
  const [scoopDropKey, setScoopDropKey] = useState(0);

  const cfg = GOAL_CONFIG[goal];
  const recommended =
    NUTRAPOL_PRODUCTS.find((p) => p.id === cfg.productId) ||
    NUTRAPOL_PRODUCTS[0];
  const baseInfo = BASE_ADDONS[base];

  const totalProtein = recommended.proteinGrams * scoops + baseInfo.extraProtein;
  const totalCalories = recommended.calories * scoops + baseInfo.extraCalories;
  const totalBcaa = Number((recommended.bcaaGrams * scoops).toFixed(1));
  const targetRatio = Math.min(100, Math.round((totalProtein / 75) * 100));
  const fillScale = scoops === 1 ? 0.42 : scoops === 2 ? 0.68 : 0.9;

  const handleScoopChange = (n: 1 | 2 | 3) => {
    setScoops(n);
    setScoopDropKey((k) => k + 1);
  };

  const handleAddRecommended = (e: React.MouseEvent<HTMLButtonElement>) => {
    const defaultFlavor = recommended.flavors[0]?.name || 'Default';
    const defaultSize = recommended.availableSizes[0];
    const rect = e.currentTarget.getBoundingClientRect();
    onAddToCart(recommended, defaultFlavor, defaultSize, 1, rect);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] py-14 sm:py-20 px-5 sm:px-8 relative overflow-hidden">
      {/* Subtle floating abstract crimson rings */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -top-32 -right-32 w-[520px] h-[520px] opacity-30"
      >
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <circle
            cx="200"
            cy="200"
            r="175"
            stroke="#EF4444"
            strokeWidth="1.4"
            strokeDasharray="6 10"
          />
          <circle
            cx="200"
            cy="200"
            r="125"
            stroke="#991B1B"
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />
        </svg>
      </motion.div>

      <div className="relative max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Controls */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 230, damping: 24 }}
          className="lg:col-span-6 space-y-8"
        >
          <div className="space-y-3">
            <p className="text-xs font-mono-tabular font-bold text-[#EF4444]">
              Interactive Macro Lab
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              <span className="shimmer-text-dark">
                Dial in your daily shake before you scoop
              </span>
            </h1>
            <p className="text-[#B3A4A8] text-sm sm:text-base leading-relaxed max-w-xl">
              {cfg.summary}
            </p>
          </div>

          {/* Goal Switcher */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-[#B3A4A8] block">
              01. Training Objective
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl red-black-card border border-[#EF4444]/25 shadow-sm">
              {(Object.keys(GOAL_CONFIG) as FitnessGoal[]).map((key) => {
                const active = key === goal;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onGoalChange(key)}
                    className={`relative py-2.5 px-3 rounded-xl text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-[#B3A4A8] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="macrolab-goal-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 28,
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#991B1B] rounded-xl"
                      />
                    )}
                    <span className="relative z-10">
                      {GOAL_CONFIG[key].label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scoops & Base */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <span className="text-xs font-semibold text-[#B3A4A8] block">
                02. Daily Scoops
              </span>
              <div className="grid grid-cols-3 gap-2">
                {([1, 2, 3] as const).map((n) => (
                  <motion.button
                    key={n}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleScoopChange(n)}
                    className={`h-11 rounded-xl border text-xs font-mono-tabular font-bold transition-colors cursor-pointer ${
                      scoops === n
                        ? 'border-[#EF4444] bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white'
                        : 'border-[#EF4444]/25 red-black-card text-[#B3A4A8] hover:border-[#EF4444]'
                    }`}
                  >
                    {n}x Scoop
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs font-semibold text-[#B3A4A8] block">
                03. Liquid Base
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(BASE_ADDONS) as MixBase[]).map((b) => (
                  <motion.button
                    key={b}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setBase(b)}
                    className={`h-11 px-2 rounded-xl border text-xs font-medium transition-colors truncate cursor-pointer ${
                      base === b
                        ? 'border-[#EF4444] bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white font-bold'
                        : 'border-[#EF4444]/25 red-black-card text-[#B3A4A8] hover:border-[#EF4444]'
                    }`}
                  >
                    {BASE_ADDONS[b].label.split(' ')[0]}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Animated Shaker Cup + Telemetry Card */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 230, damping: 24, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <div className="red-black-card border border-[#EF4444]/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="flex items-center justify-between gap-6">
              {/* Animated Shaker Visualizer with Scoop Drop & Rising Bubbles */}
              <div className="relative w-28 h-44 shrink-0 rounded-2xl bg-[#070709] border-2 border-[#EF4444]/35 overflow-hidden flex items-end">
                {/* Scoop drop animation */}
                <AnimatePresence>
                  <motion.div
                    key={scoopDropKey}
                    initial={{ y: -36, opacity: 1, scale: 1 }}
                    animate={{ y: 55, opacity: 0, scale: 0.4 }}
                    transition={{ duration: 0.65, ease: 'easeIn' }}
                    className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full z-20"
                    style={{ backgroundColor: cfg.highlightColor }}
                  />
                </AnimatePresence>

                {/* Liquid fill */}
                <motion.div
                  animate={{ scaleY: fillScale }}
                  transition={{ type: 'spring', stiffness: 170, damping: 18 }}
                  style={{
                    originY: 1,
                    backgroundColor: cfg.liquidColor,
                  }}
                  className="w-full h-full relative"
                >
                  <motion.div
                    animate={{ x: [-10, 10, -10] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ backgroundColor: cfg.highlightColor }}
                    className="absolute -top-1.5 -left-4 -right-4 h-3 rounded-full opacity-85"
                  />

                  {/* Rising effervescent bubbles */}
                  {[18, 46, 72].map((leftPct, bIdx) => (
                    <motion.span
                      key={leftPct}
                      animate={{
                        y: [40, -70],
                        opacity: [0, 0.75, 0],
                      }}
                      transition={{
                        duration: 2.2 + bIdx * 0.4,
                        repeat: Infinity,
                        delay: bIdx * 0.5,
                        ease: 'easeOut',
                      }}
                      style={{ left: `${leftPct}%` }}
                      className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-white/80"
                    />
                  ))}
                </motion.div>

                <span className="absolute inset-x-0 bottom-2 text-center font-mono-tabular text-[11px] font-bold text-white drop-shadow z-10">
                  {scoops}x SCOOP
                </span>
              </div>

              <div className="flex-1 space-y-3">
                <div>
                  <p className="text-xs font-mono-tabular font-bold text-[#F87171]">
                    Recommended Formula
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenProduct(
                        recommended,
                        recommended.flavors[0]?.name || 'Default'
                      )
                    }
                    className="font-display text-2xl font-bold text-white mt-0.5 text-left hover:text-[#F87171] transition-colors cursor-pointer"
                  >
                    {recommended.name}
                  </button>
                </div>

                {/* Animated Circular Macro Ring */}
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        stroke="#261116"
                        strokeWidth="6"
                        fill="none"
                      />
                      <motion.circle
                        cx="40"
                        cy="40"
                        r="32"
                        stroke="#EF4444"
                        strokeWidth="6"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={201}
                        animate={{
                          strokeDashoffset: 201 - (201 * targetRatio) / 100,
                        }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                    <span className="absolute font-mono-tabular text-xs font-bold text-white">
                      {totalProtein}g
                    </span>
                  </div>
                  <p className="text-xs text-[#B3A4A8] leading-relaxed">
                    {targetRatio}% of a high-output 75g daily athletic target.
                  </p>
                </div>
              </div>
            </div>

            {/* Macro Readout Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#070709] p-4 border border-[#EF4444]/22">
                <p className="text-xs text-[#B3A4A8]">Total Protein</p>
                <motion.p
                  key={totalProtein}
                  initial={{ y: 8, scale: 1.15, opacity: 0.4 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  className="font-mono-tabular text-2xl font-bold text-[#EF4444] mt-1"
                >
                  {totalProtein}g
                </motion.p>
              </div>
              <div className="rounded-2xl bg-[#070709] p-4 border border-[#EF4444]/22">
                <p className="text-xs text-[#B3A4A8]">BCAAs</p>
                <motion.p
                  key={totalBcaa}
                  initial={{ y: 8, scale: 1.15, opacity: 0.4 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  className="font-mono-tabular text-2xl font-bold text-white mt-1"
                >
                  {totalBcaa}g
                </motion.p>
              </div>
              <div className="rounded-2xl bg-[#070709] p-4 border border-[#EF4444]/22">
                <p className="text-xs text-[#B3A4A8]">Calories</p>
                <motion.p
                  key={totalCalories}
                  initial={{ y: 8, scale: 1.15, opacity: 0.4 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  className="font-mono-tabular text-2xl font-bold text-white mt-1"
                >
                  {totalCalories}
                </motion.p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#EF4444]/22">
              <div>
                <p className="text-xs text-[#B3A4A8]">
                  {recommended.flavors[0]?.name} · {recommended.availableSizes[0]}
                </p>
                <p className="font-mono-tabular text-lg font-bold text-white">
                  ₹
                  {(
                    recommended.priceBySize[recommended.availableSizes[0]] ?? 0
                  ).toLocaleString('en-IN')}
                </p>
              </div>

              <ShineButton
                onClick={handleAddRecommended}
                className="cta-glow h-12 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-extrabold whitespace-nowrap shrink-0 border border-[#EF4444]/40"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <span>Add Stack</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </ShineButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
