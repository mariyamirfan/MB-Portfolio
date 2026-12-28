import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import type { GraphicDesignProject } from '../../data/selectedWork';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface GraphicLightboxProps {
  project: GraphicDesignProject | null;
  onClose: () => void;
}

export function GraphicLightbox({ project, onClose }: GraphicLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="graphic-lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.25, ease: EASE_OUT_EXPO }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 pt-18 pb-6 sm:px-8 sm:pt-20 sm:pb-8"
        >
          {/* Close Button (Top Right) */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            aria-label="Close preview"
            className="fixed right-5 top-5 z-50 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#c9ced8]/25 bg-[rgba(18,20,27,0.92)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f3f4f7] transition-colors duration-200 hover:border-[#7ec4b2]/65 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
          >
            <X className="h-4 w-4 text-[#7ec4b2]" />
            <span>Close</span>
          </button>

          {/* Preview Container — clicks inside do not close */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.32, ease: EASE_OUT_EXPO }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[calc(100svh-6rem)] max-w-[94vw] sm:max-w-[92vw] flex-col items-center"
          >
            {project.imageUrl ? (
              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0c0e13] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="block max-h-[calc(100svh-11rem)] max-w-[90vw] sm:max-w-[88vw] w-auto h-auto object-contain"
                />
              </div>
            ) : (
              <div className="flex h-[56svh] w-[min(680px,88vw)] flex-col items-center justify-center rounded-xl border border-white/15 bg-[linear-gradient(160deg,#151822_0%,#090a0e_100%)] p-8 text-center shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
                <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#7ec4b2]">
                  {project.index} · Image Placeholder
                </span>
                <p className="mt-4 font-editorial text-2xl sm:text-3xl font-bold uppercase text-[#f3f4f7]">
                  {project.title}
                </p>
                <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#9aa1b2]">
                  {project.subtitle}
                </p>
              </div>
            )}

            {/* Caption Row */}
            <div className="mt-4 sm:mt-5 flex w-full flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 px-1 text-left">
              <div className="flex min-w-0 items-baseline gap-2.5 sm:gap-3">
                <span className="font-mono text-xs tabular-nums text-[#7ec4b2] shrink-0">
                  {project.index}
                </span>
                <h3
                  id="graphic-lightbox-title"
                  className="font-editorial text-base sm:text-xl font-semibold uppercase tracking-wide text-[#f3f4f7]"
                >
                  {project.title}
                </h3>
              </div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#8b92a1]">
                Press Esc or click outside to close
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
