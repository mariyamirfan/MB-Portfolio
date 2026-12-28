import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../routes';
import { SiteFooter } from '../components/Footer/SiteFooter';
import { CreativeDeskSection } from '../components/About/CreativeDeskSection';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface AboutChapter {
  index: string;
  heading: string;
  body: string;
}

const ABOUT_CHAPTERS: AboutChapter[] = [
  {
    index: '01',
    heading: 'How I Create',
    body: 'I work on websites and create graphic designs in Canva, from posters and thumbnails to banners and social media visuals.'
  },
  {
    index: '02',
    heading: "Where I'm Headed",
    body: "I'm working toward becoming a full-stack developer while continuing to grow as a designer and share my creative journey."
  }
];

export function AboutPage() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <div className="min-h-[100svh] bg-[#060608] text-[#f3f4f7] flex flex-col">
      <main id="main-content" tabIndex={-1} className="relative flex-1 overflow-x-clip focus:outline-none">
        {/* Subtle obsidian radial stage illumination behind typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_62%_54%_at_50%_12%,rgba(24,28,38,0.42)_0%,rgba(6,6,8,0.94)_72%,#060608_100%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6 sm:px-10 pt-28 sm:pt-36 lg:pt-44 pb-24 sm:pb-28 lg:pb-32">
          {/* Typography-Led Editorial Hero */}
          <header className="pb-16 sm:pb-20 lg:pb-24">
            <motion.p
              initial={revealInitial}
              animate={revealVisible}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b92a1] mb-5 sm:mb-6"
            >
              04. About Me
            </motion.p>

            <motion.h1
              initial={revealInitial}
              animate={revealVisible}
              transition={{ duration: 0.82, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-editorial font-bold uppercase tracking-[-0.025em] leading-[0.94] text-[clamp(2.45rem,6.5vw,5.1rem)] text-balance"
            >
              <span className="editorial-silver-text">
                MARIYAM BABBAR<span className="text-[#7ec4b2]">.</span>
              </span>
            </motion.h1>

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scaleX: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="origin-left h-px w-16 bg-gradient-to-r from-[#7ec4b2]/75 via-[#c9ced8]/40 to-transparent my-5 sm:my-6"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <motion.p
                initial={revealInitial}
                animate={revealVisible}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="lg:col-span-9 text-[clamp(1.15rem,2.1vw,1.55rem)] leading-[1.6] font-normal tracking-[-0.01em] text-[#e6eaf2] max-w-[46ch]"
              >
                I&apos;m a front-end developer and graphic designer from Pakistan. I enjoy bringing
                code and creativity together to build responsive websites and distinctive visual
                designs.
              </motion.p>
            </div>
          </header>

          {/* Interactive Workspace — My Creative Desk */}
          <CreativeDeskSection />

          {/* Editorial Chapters — How I Create & Where I'm Headed */}
          <section aria-label="Creative approach and direction" className="border-b border-white/[0.08]">
            {ABOUT_CHAPTERS.map((chapter, idx) => (
              <motion.article
                key={chapter.heading}
                initial={revealInitial}
                whileInView={revealVisible}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.76, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className="group relative border-t border-white/[0.08] py-10 sm:py-12 lg:py-14"
              >
                {/* Subtle silver hairline highlight on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#7ec4b2]/65 via-[#c9ced8]/50 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8 md:items-baseline">
                  <div className="md:col-span-2">
                    <span className="font-mono text-[11px] tabular-nums tracking-[0.24em] text-[#7ec4b2]/85 transition-colors duration-300 group-hover:text-[#7ec4b2]">
                      {chapter.index}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h2 className="font-editorial text-[clamp(1.35rem,2.3vw,1.9rem)] font-bold uppercase tracking-[-0.015em] leading-[1.1] text-[#f3f4f7] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-white">
                      {chapter.heading}
                    </h2>
                  </div>

                  <div className="md:col-span-6">
                    <p className="text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#b4bac7] transition-colors duration-300 group-hover:text-[#dce1ec] max-w-[48ch]">
                      {chapter.body}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </section>

          {/* Closing Navigation Links */}
          <motion.div
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="mt-14 sm:mt-16 lg:mt-20 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8"
          >
            <Link
              to={ROUTES.WEB_PROJECTS}
              className="group inline-flex items-center justify-center gap-3 min-h-[46px] px-7 py-3 rounded-full bg-[#151821] hover:bg-[#1d2230] border border-[#c9ced8]/28 hover:border-[#7ec4b2]/70 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f5f8] hover:text-white transition-all duration-200 shadow-[0_14px_36px_rgba(0,0,0,0.55)] whitespace-nowrap shrink-0"
            >
              <span>VIEW WEB PROJECTS</span>
              <ArrowRight className="h-4 w-4 text-[#7ec4b2] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              to={ROUTES.CONTACT}
              className="group inline-flex items-center gap-2.5 min-h-[46px] px-2 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#c9ced8] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>CONTACT ME</span>
              <ArrowRight className="h-4 w-4 text-[#7ec4b2] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
