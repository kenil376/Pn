import { useEffect, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export interface FlyingItem {
  id: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  image?: string;
  label: string;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF4D5A] via-[#DC2626] to-[#7F1D1D] z-50 pointer-events-none"
    />
  );
}

export function AmbientBlobs() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      <motion.div
        animate={{
          x: [0, 85, -25, 0],
          y: [0, 65, -20, 0],
          scale: [1, 1.22, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[18%] -left-[12%] w-[46vmax] h-[46vmax] rounded-full bg-[#DC2626] opacity-20 blur-[110px] will-change-transform"
      />
      <motion.div
        animate={{
          x: [0, -75, 30, 0],
          y: [0, -55, 25, 0],
          scale: [1, 1.18, 0.94, 1],
        }}
        transition={{
          duration: 20,
          delay: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-[22%] -right-[10%] w-[46vmax] h-[46vmax] rounded-full bg-[#991B1B] opacity-25 blur-[110px] will-change-transform"
      />
      <motion.div
        animate={{
          x: [0, 55, -45, 0],
          y: [0, -45, 35, 0],
          scale: [1, 1.15, 0.92, 1],
        }}
        transition={{
          duration: 22,
          delay: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[38%] left-[38%] w-[36vmax] h-[36vmax] rounded-full bg-[#FF4D5A] opacity-12 blur-[115px] will-change-transform"
      />
    </div>
  );
}

export function FlyToCartLayer({ items }: { items: FlyingItem[] }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[95] overflow-hidden"
    >
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{
              x: item.startX - 28,
              y: item.startY - 28,
              scale: 1,
              opacity: 1,
              rotate: 0,
            }}
            animate={{
              x: item.targetX - 18,
              y: item.targetY - 18,
              scale: 0.35,
              opacity: 0.28,
              rotate: 22,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#EF4444] shadow-[0_12px_28px_rgba(239,68,68,0.55)] bg-[#14090C] flex items-center justify-center"
          >
            {item.image ? (
              <img
                src={item.image}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-display text-xs font-extrabold text-[#EF4444]">
                NP
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function ToastBanner({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[99] px-5 py-2.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white border border-white/20 text-xs sm:text-sm font-bold shadow-[0_12px_32px_rgba(220,38,38,0.45)] whitespace-nowrap"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function KineticMarquee() {
  const items = [
    '27G COLD-FILTERED ISOLATE',
    'GMP-CERTIFIED FORMULATIONS',
    'ZERO XANTHAN OR GUMS',
    '8-SECOND COLD DISSOLVE',
    '150-MICRON BOTANICAL MILL',
    'PRIVILON HEALTHCARE PVT. LTD.',
  ];

  return (
    <div className="bg-gradient-to-r from-[#7F1D1D] via-[#DC2626] to-[#7F1D1D] border-y border-[#EF4444]/40 overflow-hidden py-2.5 select-none">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-9 whitespace-nowrap w-max will-change-transform"
      >
        {[...items, ...items].map((label, idx) => (
          <div key={idx} className="flex items-center gap-9">
            <span className="font-mono-tabular text-xs font-bold tracking-[0.14em] text-white">
              {label}
            </span>
            <span aria-hidden="true" className="text-[#FCA5A5] font-bold">
              ✦
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function AnimatedNumber({
  target,
  suffix = '',
  duration = 1.2,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [target, duration]);

  return (
    <span className="font-mono-tabular">
      {val}
      {suffix}
    </span>
  );
}

export function TiltFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ShineButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}: {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`btn-shine cursor-pointer ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

export function SachetVaultArtwork() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0A0A0D] via-[#2A070E] to-[#7F1D1D] flex items-center justify-center overflow-hidden p-6">
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        fill="none"
        animate={{ rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full opacity-45"
      >
        <circle
          cx="320"
          cy="60"
          r="92"
          stroke="#EF4444"
          strokeWidth="1.4"
          strokeDasharray="4 6"
        />
        <path
          d="M0 240 Q 140 160 400 220"
          stroke="#FF4D5A"
          strokeOpacity="0.6"
          strokeWidth="1.8"
        />
      </motion.svg>

      <div className="relative flex items-center justify-center gap-3">
        {[
          {
            label: 'CACAO',
            bg: '#160B0E',
            accent: '#FCA5A5',
            baseClass: '-rotate-6 translate-y-2',
            delay: 0,
          },
          {
            label: 'MATCHA',
            bg: '#230A0F',
            accent: '#FF4D5A',
            baseClass: 'z-10 -translate-y-1 scale-105',
            delay: 0.35,
          },
          {
            label: 'YUZU',
            bg: '#180B0D',
            accent: '#F87171',
            baseClass: 'rotate-6 translate-y-2',
            delay: 0.7,
          },
        ].map((sachet) => (
          <motion.div
            key={sachet.label}
            animate={{ y: [0, -10, 0], rotateZ: [0, 2, 0] }}
            transition={{
              duration: 3.2,
              delay: sachet.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{ y: -14, scale: 1.08 }}
            className={`w-24 h-36 rounded-xl border border-[#EF4444]/35 p-3 flex flex-col justify-between shadow-2xl ${sachet.baseClass}`}
            style={{ backgroundColor: sachet.bg }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono-tabular tracking-widest text-white/75">
                NP-06
              </span>
              <span
                className="w-2.5 h-2.5 rounded-sm"
                style={{ backgroundColor: sachet.accent }}
              />
            </div>
            <div>
              <p className="font-display text-xs font-bold tracking-tight text-white">
                NutraPol
              </p>
              <p
                className="text-[10px] font-mono-tabular mt-0.5"
                style={{ color: sachet.accent }}
              >
                {sachet.label}
              </p>
            </div>
            <p className="text-[9px] font-mono-tabular text-white/65 border-t border-white/15 pt-1.5">
              33g · 25g PRO
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
