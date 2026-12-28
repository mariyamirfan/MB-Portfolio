import { type PointerEvent as ReactPointerEvent, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring
} from 'motion/react';
import { TECH_STACK_CATEGORIES, type TechCategoryGroup } from './techIcons';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type FilterTab = 'all' | 'tech' | 'graphic';

interface TechCategoryPanelProps {
  category: TechCategoryGroup;
  className?: string;
  skillGridClassName?: string;
  delay?: number;
}

function TechCategoryPanel({
  category,
  className = '',
  skillGridClassName = 'grid-cols-1',
  delay = 0
}: TechCategoryPanelProps) {
  const panelRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(20);
  const glowX = useSpring(rawGlowX, { stiffness: 240, damping: 28 });
  const glowY = useSpring(rawGlowY, { stiffness: 240, damping: 28 });

  const specularSheen = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, rgba(201, 206, 216, 0.085), rgba(126, 196, 178, 0.035) 45%, transparent 72%)`;

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rawGlowX.set(((event.clientX - rect.left) / rect.width) * 100);
    rawGlowY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const handlePointerLeave = () => {
    rawGlowX.set(50);
    rawGlowY.set(20);
  };

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <motion.article
      ref={panelRef}
      initial={revealInitial}
      whileInView={revealVisible}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: EASE_OUT_EXPO }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[linear-gradient(165deg,rgba(22,25,33,0.9)_0%,rgba(11,12,17,0.96)_62%,rgba(7,8,11,0.99)_100%)] p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.48)] transition-[border-color,box-shadow] duration-300 hover:border-[#c9ced8]/25 hover:shadow-[0_26px_64px_rgba(0,0,0,0.65)] ${className}`}
    >
      {/* Dynamic cursor-tracked specular surface sheen */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: specularSheen }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {/* Subtle top metallic edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/22 to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Category Header */}
      <div className="relative z-10 mb-4 flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-3">
        <div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-[10px] tabular-nums text-[#7ec4b2]">
              {category.index}
            </span>
            <h3 className="font-editorial text-[15px] sm:text-base font-bold uppercase tracking-[-0.01em] text-[#f5f6f9]">
              {category.title}
            </h3>
          </div>
          <p className="mt-1 text-[11px] text-[#8b92a1]">{category.subtitle}</p>
        </div>

        <span className="font-mono text-[10px] tabular-nums uppercase tracking-[0.18em] text-[#8b92a1] whitespace-nowrap shrink-0">
          {String(category.skills.length).padStart(2, '0')}
        </span>
      </div>

      {/* Interactive Technology Items */}
      <ul className={`relative z-10 grid gap-2 ${skillGridClassName}`}>
        {category.skills.map((skill) => (
          <li
            key={skill.name}
            className={`group/item flex rounded-xl bg-white/[0.025] px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.06] ${
              skill.detail ? 'items-start gap-3 py-3' : 'items-center gap-3'
            }`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#141720] text-[#c9ced8] transition-colors duration-200 group-hover/item:text-[#7ec4b2] [&>svg]:h-4 [&>svg]:w-4">
              {skill.icon}
            </span>
            <div className="min-w-0">
              <span className="block text-[12px] sm:text-[13px] font-medium tracking-[0.01em] text-[#e4e7ef] transition-colors duration-200 group-hover/item:text-white">
                {skill.name}
              </span>
              {skill.detail && (
                <p className="mt-1 text-[11px] leading-[1.55] text-[#9aa1b2]">
                  {skill.detail}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  const languages = TECH_STACK_CATEGORIES.find((c) => c.id === 'languages');
  const frontend = TECH_STACK_CATEGORIES.find((c) => c.id === 'frontend');
  const aiUx = TECH_STACK_CATEGORIES.find((c) => c.id === 'ai-ux');
  const graphicDesign = TECH_STACK_CATEGORIES.find((c) => c.id === 'graphic-design');

  const showTech = activeFilter === 'all' || activeFilter === 'tech';
  const showGraphic = activeFilter === 'all' || activeFilter === 'graphic';

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="relative w-full bg-[#060608] border-t border-white/[0.07] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Subtle obsidian stage illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_15%,rgba(24,28,38,0.34)_0%,rgba(6,6,8,0.93)_70%,#060608_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6 sm:px-10">
        {/* Editorial Header + Discipline Filter */}
        <div className="mb-10 sm:mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <motion.p
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8b92a1] mb-3 sm:mb-4"
            >
              05. Tech Stack
            </motion.p>

            <motion.h2
              id="tech-stack-heading"
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="font-editorial font-bold uppercase tracking-[-0.02em] leading-[1.04] text-[clamp(1.38rem,2.65vw,2.15rem)] text-balance"
            >
              <span className="editorial-silver-text">
                THE TOOLS BEHIND THE WORK<span className="text-[#7ec4b2]">.</span>
              </span>
            </motion.h2>
          </div>

          {/* Interactive Discipline Filter Control */}
          <motion.div
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_OUT_EXPO }}
            role="tablist"
            aria-label="Filter tech stack categories"
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0e1016] p-1 self-start lg:self-end"
          >
            {(
              [
                { id: 'all', label: 'All Stack' },
                { id: 'tech', label: 'Tech Stack' },
                { id: 'graphic', label: 'Graphic Design' }
              ] as const
            ).map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] sm:min-h-[34px] rounded-lg px-2.5 sm:px-3.5 py-1.5 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.11em] sm:tracking-[0.16em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2] ${
                    isActive
                      ? 'bg-[#1b1f2a] text-white shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
                      : 'text-[#8b92a1] hover:text-[#e4e7ef]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Asymmetrical 12-Column Editorial Matrix */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5 items-stretch">
          {showTech && languages && (
            <TechCategoryPanel
              category={languages}
              className="lg:col-span-7"
              skillGridClassName="grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
              delay={0.04}
            />
          )}

          {showTech && frontend && (
            <TechCategoryPanel
              category={frontend}
              className="lg:col-span-5"
              skillGridClassName="grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
              delay={0.1}
            />
          )}

          {showTech && aiUx && (
            <TechCategoryPanel
              category={aiUx}
              className={activeFilter === 'tech' ? 'lg:col-span-12' : 'lg:col-span-5'}
              skillGridClassName={
                activeFilter === 'tech'
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1'
              }
              delay={0.15}
            />
          )}

          {showGraphic && graphicDesign && (
            <TechCategoryPanel
              category={graphicDesign}
              className={activeFilter === 'graphic' ? 'lg:col-span-12' : 'lg:col-span-7'}
              skillGridClassName="grid-cols-1"
              delay={0.2}
            />
          )}
        </div>
      </div>
    </section>
  );
}
