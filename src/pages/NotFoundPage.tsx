import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';
import { ROUTES } from '../routes';
import { NotFoundSculpture3D } from '../components/NotFound/NotFoundSculpture3D';
import { SiteFooter } from '../components/Footer/SiteFooter';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function NotFoundPage() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = '404 — Page Not Found | Mariyam Babbar';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleGoBack = () => {
    const historyIdx =
      typeof window.history.state?.idx === 'number' ? window.history.state.idx : 0;

    if (historyIdx > 0) {
      navigate(-1);
    } else {
      navigate(ROUTES.HOME);
    }
  };

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <div className="min-h-[100svh] bg-[#060608] text-[#f3f4f7] flex flex-col">
      <main id="main-content" tabIndex={-1} className="relative flex-1 overflow-x-clip bg-[#07080b] flex items-center justify-center focus:outline-none">
        {/* Dark graphite-black studio radial lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_54%_at_50%_46%,rgba(44,49,62,0.34)_0%,rgba(14,16,22,0.48)_44%,#07080b_80%)]"
        />
        {/* Subtle brushed-metal directional streaks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-90 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.015)_0px,rgba(255,255,255,0.015)_1px,transparent_1px,transparent_3px),repeating-linear-gradient(180deg,rgba(201,206,216,0.018)_0px,transparent_22px,rgba(0,0,0,0.09)_46px,transparent_82px)]"
        />
        {/* Brushed-graphite micro grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <svg className="h-full w-full opacity-[0.045]">
            <filter id="not-found-brushed-graphite-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.65"
                numOctaves="2"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#not-found-brushed-graphite-grain)" />
          </svg>
        </div>

        <section
          aria-labelledby="not-found-heading"
          className="relative z-10 mx-auto w-full max-w-[1120px] px-6 sm:px-10 pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24 flex flex-col items-center text-center"
        >
          {/* Official MB Brand Mark */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.16 : 0.6, ease: EASE_OUT_EXPO }}
            className="mb-4 sm:mb-5"
          >
            <Link
              to={ROUTES.HOME}
              aria-label="Mariyam Babbar Home"
              className="inline-flex items-center justify-center rounded opacity-90 hover:opacity-100 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
            >
              <img
                src="/assets/mb-logo-transparent.png"
                alt="MB"
                width={512}
                height={439}
                className="block h-9 sm:h-11 w-auto object-contain drop-shadow-[0_4px_20px_rgba(255,255,255,0.12)]"
              />
            </Link>
          </motion.div>

          {/* Subtle Error Kicker */}
          <motion.p
            initial={revealInitial}
            animate={revealVisible}
            transition={{
              duration: prefersReducedMotion ? 0.16 : 0.62,
              delay: prefersReducedMotion ? 0 : 0.05,
              ease: EASE_OUT_EXPO
            }}
            className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.28em] text-[#8b92a1]"
          >
            Error · Page Not Found
          </motion.p>

          {/* Central Stage: Giant Metallic 404 framed over Floating 3D Chrome Sculpture */}
          <div className="relative my-3 sm:my-4 flex w-full max-w-[760px] items-center justify-center min-h-[210px] sm:min-h-[300px] lg:min-h-[350px]">
            {/* 3D Floating Chrome Sculpture behind Typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-[240px] w-[240px] sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px] opacity-85">
                <NotFoundSculpture3D className="h-full w-full" />
              </div>
            </div>

            {/* Soft dark radial scrim behind numerals to guarantee crisp contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_42%_at_50%_50%,rgba(7,8,11,0.58)_0%,rgba(7,8,11,0.18)_58%,transparent_82%)]"
            />

            {/* Giant Metallic Silver 404 */}
            <motion.p
              aria-hidden="true"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.18 : 0.9,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: EASE_OUT_EXPO
              }}
              className="relative z-10 select-none font-editorial font-bold leading-[0.84] tracking-[-0.04em] text-[clamp(5.4rem,25vw,13.75rem)] sm:text-[clamp(8.5rem,21vw,14.5rem)] editorial-silver-text drop-shadow-[0_18px_48px_rgba(0,0,0,0.85)]"
            >
              404
            </motion.p>
          </div>

          {/* Main Heading */}
          <motion.h1
            id="not-found-heading"
            initial={revealInitial}
            animate={revealVisible}
            transition={{
              duration: prefersReducedMotion ? 0.16 : 0.72,
              delay: prefersReducedMotion ? 0 : 0.16,
              ease: EASE_OUT_EXPO
            }}
            className="mt-2 sm:mt-4 font-editorial font-bold uppercase tracking-[-0.02em] leading-[1.02] text-[clamp(1.7rem,4.6vw,2.9rem)] text-[#f5f6f9] text-balance"
          >
            OOPS! YOU&rsquo;RE LOST<span className="text-[#7ec4b2]">.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={revealInitial}
            animate={revealVisible}
            transition={{
              duration: prefersReducedMotion ? 0.16 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.22,
              ease: EASE_OUT_EXPO
            }}
            className="mt-4 max-w-[44ch] text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#a9b0bf]"
          >
            The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
          </motion.p>

          {/* Navigation Actions */}
          <motion.div
            initial={revealInitial}
            animate={revealVisible}
            transition={{
              duration: prefersReducedMotion ? 0.16 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.28,
              ease: EASE_OUT_EXPO
            }}
            className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7"
          >
            <Link
              to={ROUTES.HOME}
              className="group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#c9ced8]/28 bg-[#151821] px-7 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f5f8] shadow-[0_14px_38px_rgba(0,0,0,0.58)] transition-[border-color,background-color,box-shadow,color] duration-300 hover:border-[#e6eaf2]/60 hover:bg-[#1c212e] hover:text-white hover:shadow-[0_16px_46px_rgba(0,0,0,0.72),0_0_24px_rgba(201,206,216,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#07080b] whitespace-nowrap"
            >
              {/* Subtle metallic silver sheen sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(105deg,transparent_25%,rgba(235,240,248,0.18)_50%,transparent_75%)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
              />
              <Home className="relative z-10 h-3.5 w-3.5 text-[#c9ced8] transition-colors duration-200 group-hover:text-white" />
              <span className="relative z-10">BACK TO HOME</span>
            </Link>

            <button
              type="button"
              onClick={handleGoBack}
              className="group inline-flex min-h-[44px] items-center gap-2 px-2 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#9aa1b2] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2] rounded cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#7ec4b2] transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Go Back</span>
            </button>
          </motion.div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
