import { motion, useReducedMotion } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface PhilosophyPrinciple {
  index: string;
  title: string;
  description: string;
}

const PRINCIPLES: PhilosophyPrinciple[] = [
  {
    index: '01',
    title: 'CREATIVITY',
    description: 'Every idea has the potential to become something unique.'
  },
  {
    index: '02',
    title: 'SIMPLICITY',
    description: 'Clean design and thoughtful details matter.'
  },
  {
    index: '03',
    title: 'GROWTH',
    description: 'Always learning, experimenting and improving.'
  }
];

export function PhilosophySection() {
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <section
      id="my-philosophy"
      aria-labelledby="my-philosophy-heading"
      className="relative w-full bg-[#060608] border-t border-white/[0.07] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Subtle obsidian stage illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_48%_at_50%_22%,rgba(24,28,38,0.34)_0%,rgba(6,6,8,0.93)_70%,#060608_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6 sm:px-10">
        {/* Editorial Heading & Offset Introduction */}
        <div className="mb-12 sm:mb-14 lg:mb-16">
          <motion.p
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8b92a1] mb-3.5"
          >
            06. My Philosophy
          </motion.p>

          <motion.h2
            id="my-philosophy-heading"
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.82, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-editorial font-bold uppercase tracking-[-0.02em] leading-[1.04] text-[clamp(1.38rem,2.65vw,2.15rem)] text-balance"
          >
            <span className="block editorial-silver-text">
              DESIGN WITH PURPOSE<span className="text-[#7ec4b2]">.</span>
            </span>
            <span className="block mt-1 editorial-silver-text">
              BUILD WITH PASSION<span className="text-[#7ec4b2]">.</span>
            </span>
          </motion.h2>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12">
            <motion.p
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.78, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 lg:col-start-7 text-[13px] sm:text-[13.5px] lg:text-[14px] leading-[1.68] font-normal text-[#cfd5e2] max-w-[46ch]"
            >
              I&apos;m passionate about turning ideas into meaningful digital experiences. I believe
              great design and thoughtful development should work together to create something
              memorable.
            </motion.p>
          </div>
        </div>

        {/* Three Editorial Typographic Principles (No cards, no icons, hairline-ruled rows) */}
        <div className="border-b border-white/[0.08]">
          {PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.title}
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.08 * (idx + 1), ease: EASE_OUT_EXPO }}
              className="group relative border-t border-white/[0.08] py-6 sm:py-7 lg:py-8"
            >
              {/* Subtle silver hairline highlight on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#7ec4b2]/70 via-[#c9ced8]/60 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12 md:gap-8 md:items-baseline">
                <div className="md:col-span-2">
                  <span className="font-mono text-[10px] tabular-nums tracking-[0.22em] text-[#7ec4b2]/80 transition-colors duration-300 group-hover:text-[#7ec4b2]">
                    {principle.index}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-editorial text-base sm:text-lg lg:text-[19px] font-bold uppercase tracking-[-0.01em] text-[#e4e7ef] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-white">
                    {principle.title}
                  </h3>
                </div>

                <div className="md:col-span-6">
                  <p className="text-[12.5px] sm:text-[13.5px] leading-[1.62] text-[#9aa1b2] transition-colors duration-300 group-hover:text-[#dce1ec] max-w-[46ch]">
                    {principle.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
