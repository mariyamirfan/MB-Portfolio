import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ROUTES } from '../../routes';
import { AboutCornerSculptures3D } from './AboutCornerSculptures3D';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AboutPreviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center']
  });

  const textOpacity = useTransform(scrollYProgress, [0.05, 0.45], [0.72, 1]);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <section
      ref={sectionRef}
      id="about-preview"
      aria-labelledby="behind-digital-work-heading"
      className="relative min-h-[92svh] w-full bg-[#060608] border-t border-white/[0.07] py-24 sm:py-36 lg:py-44 flex items-center justify-center overflow-hidden"
    >
      {/* Subtle obsidian radial stage lighting behind centered typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_48%_at_50%_46%,rgba(24,28,38,0.42)_0%,rgba(6,6,8,0.88)_70%,#060608_100%)]"
      />

      {/* Four Subtle Floating 3D Sculptures in the Corners (Single WebGL Canvas) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-65 sm:opacity-90 lg:opacity-95"
      >
        <AboutCornerSculptures3D />
      </div>

      {/* Centered Editorial Content */}
      <div className="relative z-10 w-full max-w-[920px] mx-auto px-6 sm:px-10 text-center flex flex-col items-center">
        <motion.p
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b92a1] mb-4 sm:mb-5"
        >
          02. Introduction
        </motion.p>

        <motion.h2
          id="behind-digital-work-heading"
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="font-editorial font-bold uppercase tracking-[-0.02em] leading-[0.96] text-[clamp(2.1rem,5.4vw,4.1rem)] text-balance mb-8 sm:mb-10"
        >
          <span className="editorial-silver-text">
            BEHIND THE DIGITAL WORK<span className="text-[#7ec4b2]">.</span>
          </span>
        </motion.h2>

        <motion.p
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.16, ease: EASE_OUT_EXPO }}
          style={prefersReducedMotion ? undefined : { opacity: textOpacity }}
          className="text-[14.5px] sm:text-[16px] lg:text-[17px] leading-[1.74] font-medium text-[#e4e7ef] max-w-[52ch] mx-auto mb-9 sm:mb-11"
        >
          I&apos;m <span className="text-white font-semibold">Mariyam Babbar</span>, a developer and
          graphic designer passionate about building digital experiences and turning creative ideas
          into reality. I enjoy combining technology, design and creativity to create meaningful
          work.
        </motion.p>

        {/* Quiet Two-Field Editorial Links */}
        <motion.div
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#9aa1b2] mb-9 sm:mb-11"
        >
          <Link
            to={ROUTES.WEB_PROJECTS}
            className="group inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors duration-200 whitespace-nowrap"
          >
            <span>Web Development</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#7ec4b2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <span aria-hidden="true" className="hidden min-[390px]:inline text-white/20">
            ·
          </span>
          <Link
            to={ROUTES.GRAPHIC_DESIGN}
            className="group inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors duration-200 whitespace-nowrap"
          >
            <span>Graphic Design</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#7ec4b2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Centered Oval Contact CTA */}
        <motion.div
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT_EXPO }}
        >
          <Link
            to={ROUTES.CONTACT}
            className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-7 py-2.5 rounded-full bg-[rgba(22,25,33,0.85)] hover:bg-[rgba(32,37,48,0.95)] border border-[#c9ced8]/25 hover:border-[#7ec4b2]/65 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#f4f5f8] hover:text-white transition-all duration-200 shadow-[0_10px_32px_rgba(0,0,0,0.55)] whitespace-nowrap"
          >
            <span>Contact Me</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
