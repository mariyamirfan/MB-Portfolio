import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FEATURED_WEB_PROJECTS, MORE_WEB_PROJECTS } from '../data/webProjects';
import { SiteFooter } from '../components/Footer/SiteFooter';
import { BrowserShowcaseCard } from '../components/WebProjects/BrowserShowcaseCard';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WebProjectsPage() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <div className="min-h-[100svh] bg-[#060608] text-[#f3f4f7] flex flex-col">
      <main id="main-content" tabIndex={-1} className="relative flex-1 overflow-x-clip bg-[#07080b] focus:outline-none">
        {/* Faint brushed-graphite texture & calm studio lighting backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_42%_at_50%_0%,rgba(44,49,62,0.34)_0%,rgba(14,16,22,0.5)_42%,#07080b_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-90 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.015)_0px,rgba(255,255,255,0.015)_1px,transparent_1px,transparent_3px),repeating-linear-gradient(180deg,rgba(201,206,216,0.018)_0px,transparent_22px,rgba(0,0,0,0.09)_46px,transparent_82px)]"
        />
        <div aria-hidden="true" className="pointer-events-none sticky top-0 z-0 h-[100svh] -mb-[100svh] w-full overflow-hidden">
          <svg className="h-full w-full opacity-[0.045]">
            <filter id="brushed-graphite-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.65"
                numOctaves="2"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#brushed-graphite-grain)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 md:px-12 lg:px-14 pt-28 sm:pt-36 lg:pt-40 pb-24 sm:pb-28 lg:pb-32">
          {/* Page Header */}
          <header className="mb-16 sm:mb-20 lg:mb-24">
            <motion.p
              initial={revealInitial}
              animate={revealVisible}
              transition={{ duration: prefersReducedMotion ? 0.16 : 0.6, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b92a1] mb-4"
            >
              02. Web Development Archive
            </motion.p>

            <motion.h1
              initial={revealInitial}
              animate={revealVisible}
              transition={{
                duration: prefersReducedMotion ? 0.16 : 0.78,
                delay: prefersReducedMotion ? 0 : 0.06,
                ease: EASE_OUT_EXPO
              }}
              className="font-editorial font-bold uppercase tracking-[-0.025em] leading-[0.94] text-[clamp(2.4rem,6vw,4.75rem)] text-balance"
            >
              <span className="editorial-silver-text">
                WEB PROJECTS<span className="text-[#7ec4b2]">.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={revealInitial}
              animate={revealVisible}
              transition={{
                duration: prefersReducedMotion ? 0.16 : 0.72,
                delay: prefersReducedMotion ? 0 : 0.14,
                ease: EASE_OUT_EXPO
              }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#8b92a1]"
            >
              <span className="tabular-nums text-[#c9ced8]">10 Projects</span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className="tabular-nums">06 Featured</span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className="tabular-nums">04 More Projects</span>
            </motion.div>
          </header>

          {/* Six Featured Projects — Large Cinematic Browser Previews */}
          <section
            aria-label="Featured Web Projects"
            className="flex flex-col gap-20 sm:gap-24 lg:gap-32"
          >
            {FEATURED_WEB_PROJECTS.map((project, idx) => (
              <BrowserShowcaseCard
                key={project.id}
                project={project}
                variant="featured"
                priority={idx === 0}
              />
            ))}
          </section>

          {/* More Projects — Enlarged Two-Column Gallery Grid */}
          <section
            aria-labelledby="more-projects-heading"
            className="mt-24 sm:mt-28 lg:mt-36"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.1] pb-4 mb-10 sm:mb-14">
              <h2
                id="more-projects-heading"
                className="font-editorial text-[clamp(1.45rem,2.6vw,2.2rem)] font-bold uppercase tracking-[-0.015em] text-[#f5f6f9]"
              >
                MORE PROJECTS<span className="text-[#7ec4b2]">.</span>
              </h2>
              <span className="font-mono text-[11px] tabular-nums uppercase tracking-[0.22em] text-[#8b92a1]">
                04 Projects
              </span>
            </div>

            <div className="grid grid-cols-1 gap-12 sm:gap-14 md:grid-cols-2 md:gap-x-8 lg:gap-x-10 lg:gap-y-16 items-start">
              {MORE_WEB_PROJECTS.map((project, idx) => (
                <BrowserShowcaseCard
                  key={project.id}
                  project={project}
                  variant="grid"
                  delay={(idx % 2) * 0.08}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
