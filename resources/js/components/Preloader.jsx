import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '../data/posterContent';

/**
 * 3-second (3000ms) Cinematic Preloader on page load/reload.
 * Styled in White, Crimson Red, and Royal Gold.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 400 : 3000;
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-[#FFF8E6] to-[#FFEFEF] px-6 text-center"
          role="status"
          aria-label="Loading TVK Digital Poster"
        >
          {/* Animated TVK Emblem */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-[#FFD600] bg-tvk-red-gradient shadow-[0_20px_50px_rgba(215,25,32,0.35)]"
          >
            <span className="font-display text-3xl font-black tracking-widest text-[#FFD600]">
              {BRAND.shortName}
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-display text-xl font-black uppercase tracking-[0.22em] text-[#8B0000] sm:text-2xl"
          >
            {BRAND.fullName}
          </motion.h1>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="font-tamil mt-2 text-base font-bold text-[#D71920] sm:text-lg"
          >
            {BRAND.tamilName}
          </motion.p>

          {/* 3-Second Gold & Red Progress Bar */}
          <div className="mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-[#D71920]/15 sm:w-80">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3, ease: 'linear' }}
              className="h-full rounded-full bg-gradient-to-r from-[#D71920] via-[#FFD600] to-[#8B0000]"
            />
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-6 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B0000]/70 transition-colors hover:text-[#D71920]"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
