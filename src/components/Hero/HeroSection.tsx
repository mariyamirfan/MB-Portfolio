import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import LetterGlitch from '../LetterGlitch/LetterGlitch';
import Lanyard from '../Lanyard/Lanyard';
import { ROUTES } from '../../routes';

const ROLES = ['Full-Stack Developer', 'Graphic Designer'] as const;
const PORTRAIT_IMAGE = '/assets/portrait-card.png';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex(prev => (prev + 1) % ROLES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#060608] flex flex-col"
    >
      {/* Hero-only LetterGlitch WebGL background */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <LetterGlitch
          baseColor="#9aa1b2"
          glitchColors={['#ffffff', '#c8cedc', '#7ec4b2']}
          fontSize={14}
          spacing={0.65}
          density={0.86}
          baseOpacity={0.085}
          glitchAmount={0.28}
          speed={0.65}
          flow={0.45}
          edgeFade={0.22}
          centerFade={0.48}
          clickEffect="tear"
          backgroundColor="#060608"
        />
      </div>

      {/* Controlled Obsidian Lighting Vignette for High Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_75%_65%_at_72%_48%,rgba(6,6,8,0.68)_0%,rgba(6,6,8,0.35)_55%,rgba(6,6,8,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-[1] bg-gradient-to-t from-[#060608] via-[#060608]/70 to-transparent"
      />

      {/* Main Hero Split Layout */}
      <div className="relative z-10 flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pb-6 flex flex-col justify-between">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-8 lg:gap-8">
          {/* LEFT COLUMN — Interactive 3D Hanging ID Card (Portrait Only) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative z-20 flex flex-col items-center justify-start self-stretch"
          >
            <div className="relative w-full h-[300px] min-[390px]:h-[340px] sm:h-[440px] lg:h-[620px] xl:h-[720px] [@media(max-height:540px)_and_(orientation:landscape)]:h-[240px]">
              <Lanyard
                frontImage={PORTRAIT_IMAGE}
                backImage={PORTRAIT_IMAGE}
                imageFit="cover"
                cardColor="#eef0f4"
                orientation="portrait"
                finish="glossy"
                cornerRadius={0.34}
                size={0.54}
                anchor="center"
                strapLength={0.52}
                strapColor="#0e1015"
                strapWidth={0.62}
                metal="silver"
                gravity={1}
                damping={0.54}
                elasticity={0.55}
                breeze={0.42}
                interactive={true}
                intro={true}
              />
            </div>
            <p className="-mt-1 text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#8b92a1] select-none text-center">
              Drag to swing · Click or Enter to flip
            </p>
          </motion.div>

          {/* RIGHT COLUMN — Editorial Name & Animated Professional Identity */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left lg:pt-14 xl:pt-20 pb-3 lg:pb-0"
          >
            {/* Refined Discipline Label */}
            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#8d94a3] mb-3.5 sm:mb-4">
              Design · Development · Creativity
            </p>

            {/* Large Editorial Display Name */}
            <h1 className="font-editorial font-semibold tracking-[-0.028em] leading-[0.9] text-[clamp(2.65rem,9vw,4.75rem)] sm:text-[clamp(3.25rem,7vw,4.85rem)] lg:text-[clamp(3.4rem,5vw,4.85rem)] select-none text-balance">
              <span className="block editorial-silver-text">MARIYAM</span>
              <span className="block editorial-silver-text">
                BABBAR<span className="text-[#7ec4b2]">.</span>
              </span>
            </h1>

            {/* Hairline Separator */}
            <div
              aria-hidden="true"
              className="w-16 h-px bg-gradient-to-r from-white/30 via-white/15 to-transparent my-5 sm:my-6"
            />

            {/* Animated Professional Identity */}
            <div className="flex flex-col items-center lg:items-start w-full">
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#8f96a6] mb-1.5 sm:mb-2">
                I AM A
              </span>

              <div
                aria-live="polite"
                className="relative h-[2.25rem] sm:h-[2.75rem] lg:h-[3.1rem] w-full flex items-center justify-center lg:justify-start overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLES[roleIndex]}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 18, filter: 'blur(6px)' }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, filter: 'blur(0px)' }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -18, filter: 'blur(6px)' }
                    }
                    transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute text-[clamp(1.08rem,5vw,1.35rem)] sm:text-[1.75rem] xl:text-[2.05rem] font-medium tracking-[-0.02em] leading-tight text-[#f4f5f8] whitespace-nowrap"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="mt-6 sm:mt-8">
              <Link
                to={ROUTES.WEB_PROJECTS}
                className="group inline-flex items-center gap-3 min-h-[44px] px-6 py-2.5 rounded-full bg-[#12141a] hover:bg-[#191c25] border border-white/[0.14] hover:border-[#7ec4b2]/60 text-[13px] font-medium tracking-[0.02em] text-[#f3f4f7] transition-all duration-200 shadow-[0_10px_30px_rgba(0,0,0,0.45)] whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 text-[#7ec4b2] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Subtle Bottom Scroll Indicator */}
        <div
          aria-hidden="true"
          className="mt-2 sm:mt-0 flex flex-col items-center gap-2 self-center select-none"
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#8b92a1]">Scroll</span>
          <div className="w-px h-7 bg-white/[0.12] overflow-hidden relative">
            <div className="w-full h-3.5 bg-gradient-to-b from-transparent via-[#c9ced8] to-transparent animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
