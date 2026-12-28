import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BackToTopButton() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const threshold = Math.max(320, window.innerHeight * 0.9);
      setIsVisible(window.scrollY >= threshold);
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [location.pathname]);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.88 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          transition={{ duration: prefersReducedMotion ? 0.14 : 0.34, ease: EASE_OUT_EXPO }}
          className="group fixed z-30 right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] lg:right-[max(2rem,env(safe-area-inset-right))] lg:bottom-[max(2rem,env(safe-area-inset-bottom))] flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center overflow-hidden rounded-full border border-[#d4dae6]/30 bg-[linear-gradient(145deg,rgba(48,54,66,0.88)_0%,rgba(20,23,30,0.92)_52%,rgba(11,13,17,0.96)_100%)] text-[#e5e9f2] backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.22)] transition-[border-color,box-shadow,color] duration-300 hover:border-[#eef2f8]/65 hover:text-white hover:shadow-[0_16px_40px_rgba(0,0,0,0.78),0_0_22px_rgba(201,206,216,0.16),inset_0_1px_0_rgba(255,255,255,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2] focus-visible:ring-offset-3 focus-visible:ring-offset-[#060608] cursor-pointer touch-manipulation"
        >
          {/* Rotating metallic chrome highlight ring on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full bg-[conic-gradient(from_210deg,rgba(255,255,255,0)_0deg,rgba(235,240,248,0.22)_58deg,rgba(255,255,255,0)_116deg,rgba(190,198,214,0.16)_230deg,rgba(255,255,255,0)_320deg)] opacity-70 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
          />

          {/* Inner brushed graphite disc keeping icon razor crisp */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[1.5px] rounded-full bg-[linear-gradient(155deg,rgba(36,41,51,0.92)_0%,rgba(16,18,24,0.95)_58%,rgba(10,12,16,0.98)_100%)] transition-colors duration-300 group-hover:bg-[linear-gradient(155deg,rgba(54,60,74,0.92)_0%,rgba(24,28,36,0.95)_58%,rgba(14,17,23,0.98)_100%)]"
          />

          {/* Minimal upward arrow */}
          <ArrowUp
            strokeWidth={1.75}
            aria-hidden="true"
            className="relative z-10 h-4 w-4 sm:h-[18px] sm:w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
