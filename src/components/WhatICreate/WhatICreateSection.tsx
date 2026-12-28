import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ROUTES } from '../../routes';
import { FeatureCreationCard } from './FeatureCreationCard';
import { getGraphicDesignPrintSrc, getWebDevelopmentPrintSrc } from './printTextures';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WhatICreateSection() {
  const prefersReducedMotion = useReducedMotion();

  const webPrintSrc = useMemo(() => getWebDevelopmentPrintSrc(), []);
  const graphicPrintSrc = useMemo(() => getGraphicDesignPrintSrc(), []);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <section
      id="what-i-create"
      aria-labelledby="design-meets-development-heading"
      className="relative w-full bg-[#060608] border-t border-white/[0.07] py-20 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle architectural stage illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_18%,rgba(24,28,38,0.38)_0%,rgba(6,6,8,0.92)_72%,#060608_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        {/* Section Editorial Header */}
        <div className="mx-auto max-w-[820px] text-center mb-16 sm:mb-20 lg:mb-24">
          <motion.p
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b92a1] mb-4 sm:mb-5"
          >
            03. What I Create
          </motion.p>

          <motion.h2
            id="design-meets-development-heading"
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-editorial font-bold uppercase tracking-[-0.02em] leading-[0.96] text-[clamp(1.95rem,4.9vw,3.75rem)] text-balance"
          >
            <span className="editorial-silver-text">
              DESIGN MEETS DEVELOPMENT<span className="text-[#7ec4b2]">.</span>
            </span>
          </motion.h2>
        </div>

        {/* Two Large Interactive Feature Cards with PaperCrumple Style */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10 items-stretch">
          <FeatureCreationCard
            indexLabel="01"
            disciplineLabel="Engineering & Digital Craft"
            title="WEB DEVELOPMENT"
            description="Building modern, responsive websites and meaningful digital experiences."
            linkText="Explore"
            destinationLabel="Web Projects"
            to={ROUTES.WEB_PROJECTS}
            printSrc={webPrintSrc}
            printAlt="Web Development architectural print sheet"
            seed={7}
            rotation={-1.5}
            delay={0.08}
          />

          <FeatureCreationCard
            indexLabel="02"
            disciplineLabel="Visual Systems & Direction"
            title="GRAPHIC DESIGN"
            description="Creating distinctive visual designs, branding and digital graphics."
            linkText="Explore"
            destinationLabel="Graphic Design"
            to={ROUTES.GRAPHIC_DESIGN}
            printSrc={graphicPrintSrc}
            printAlt="Graphic Design geometric print sheet"
            seed={19}
            rotation={1.5}
            delay={0.18}
          />
        </div>
      </div>
    </section>
  );
}
