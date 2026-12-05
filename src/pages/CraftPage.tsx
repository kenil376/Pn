import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ShineButton } from '../components/AbstractMotionBackdrop';
import { COMPANY_INFO } from '../data/company';

interface CraftPageProps {
  onGoToProducts: () => void;
}

export function CraftPage({ onGoToProducts }: CraftPageProps) {
  const [activeStage, setActiveStage] = useState(0);

  const pillars = [
    {
      num: '01',
      title: '4°C Cross-Flow Ceramic Filtration',
      body: 'Most commercial whey is heat-denatured during processing. Cold ceramic filtration keeps bioactive peptides intact so your gut absorbs amino acids cleanly without bloat.',
    },
    {
      num: '02',
      title: 'Zero Xanthan, Zero Carrageenan',
      body: 'We refuse thickeners and synthetic gums that fake creaminess at the cost of digestion. Real Dutch cacao, Uji matcha, and yuzu extract do all the flavor work.',
    },
    {
      num: '03',
      title: '150-Micron Silk Milling',
      body: 'Every plant and whey batch is micro-milled so it disperses in ice-cold water in under 8 seconds—no chalky residue clinging to your shaker bottom.',
    },
  ];

  return (
    <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="lg:col-span-7 space-y-5"
        >
          <p className="text-xs font-mono-tabular font-bold text-[#EF4444]">
            Formulation Architecture · {COMPANY_INFO.name}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            <span className="shimmer-text-dark">
              Why NutraPol never sits heavy in your stomach
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#B3A4A8] leading-relaxed max-w-xl">
            Manufactured by {COMPANY_INFO.name}, we stripped commercial protein
            back to cold-filtered isolate, whole botanical extracts, and
            GMP-certified purity.
          </p>
          <ShineButton
            onClick={onGoToProducts}
            className="cta-glow h-12 px-6 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-extrabold border border-[#EF4444]/40"
          >
            <span>Explore Clean Formulas</span>
            <ArrowRight className="w-4 h-4" />
          </ShineButton>
        </motion.div>

        {/* Abstract Kinetic Filtration Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="lg:col-span-5 bg-gradient-to-br from-[#1A0509] via-[#7F1D1D] to-[#070709] border border-[#EF4444]/35 rounded-3xl p-8 flex items-center justify-center relative overflow-hidden aspect-square max-h-[380px] w-full mx-auto shadow-[0_24px_60px_rgba(220,38,38,0.22)]"
        >
          <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
            <motion.circle
              cx="150"
              cy="150"
              r="122"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.8"
              strokeDasharray="6 8"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '150px 150px' }}
            />
            <motion.circle
              cx="150"
              cy="150"
              r="88"
              stroke="#EF4444"
              strokeWidth="3.2"
              strokeDasharray="110 400"
              animate={{ rotate: -360 }}
              transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '150px 150px' }}
            />
            <motion.circle
              cx="150"
              cy="150"
              r="46"
              fill="#FFFFFF"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '150px 150px' }}
            />
          </svg>
          <span className="absolute font-mono-tabular text-xs font-extrabold text-[#991B1B]">
            {activeStage === 0
              ? '4°C PURE'
              : activeStage === 1
                ? '0% GUMS'
                : '150μm SILK'}
          </span>
        </motion.div>
      </div>

      {/* 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {pillars.map((item, idx) => {
          const isSelected = activeStage === idx;
          return (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 230,
                damping: 22,
                delay: idx * 0.08,
              }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveStage(idx)}
              className={`group rounded-2xl p-6 space-y-3 cursor-pointer border transition-all ${
                isSelected
                  ? 'bg-gradient-to-br from-[#DC2626] via-[#991B1B] to-[#1A0509] border-[#EF4444] text-white shadow-[0_18px_40px_rgba(220,38,38,0.28)]'
                  : 'red-black-card border-[#EF4444]/22 text-white hover:border-[#EF4444]/60'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-full font-mono-tabular text-xs font-extrabold flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700 ${
                  isSelected
                    ? 'bg-black/75 text-white border border-white/25'
                    : 'bg-[#070709] border border-[#EF4444]/35 text-[#F87171]'
                }`}
              >
                {item.num}
              </span>
              <h2 className="font-display text-xl font-bold">{item.title}</h2>
              <p
                className={`text-sm leading-relaxed ${
                  isSelected ? 'text-[#FFE4E6]' : 'text-[#B3A4A8]'
                }`}
              >
                {item.body}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Full Company Details & Founders Card */}
      <div className="red-black-card border border-[#EF4444]/30 rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        <div className="bg-gradient-to-r from-[#1A0509] via-[#7F1D1D] to-[#DC2626] px-6 sm:px-10 py-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EF4444]/25">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#FCA5A5]">
              <Building2 className="w-4 h-4" />
              <span>GMP-Certified Manufacturer</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {COMPANY_INFO.name}
            </h2>
            <p className="text-sm text-[#FFD6D6]">{COMPANY_INFO.tagline}</p>
          </div>

          <a
            href={COMPANY_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine h-11 px-5 rounded-xl bg-black/75 border border-white/25 text-white text-xs font-bold inline-flex items-center gap-2 self-start sm:self-auto hover:bg-black transition-colors"
          >
            <span>Visit {COMPANY_INFO.brandLinkLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#EF4444]" />
          </a>
        </div>

        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                  <p className="text-xs text-[#B3A4A8] mt-1">{founder.note}</p>
                </div>
              </motion.div>
            ))}
          </div>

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
                <p className="text-xs font-semibold text-[#B3A4A8]">Address</p>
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
      </div>
    </section>
  );
}
