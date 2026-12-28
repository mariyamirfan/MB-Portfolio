import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Expand, Github } from 'lucide-react';
import {
  GRAPHIC_DESIGN_PROJECTS,
  WEB_DEVELOPMENT_PROJECTS,
  type GraphicDesignProject,
  type WebDevelopmentProject
} from '../../data/selectedWork';
import { GraphicLightbox } from './GraphicLightbox';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface WebProjectCardProps {
  project: WebDevelopmentProject;
  featured?: boolean;
  delay?: number;
}

function WebProjectCard({ project, featured = false, delay = 0 }: WebProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 };
  const revealVisible = { opacity: 1, y: 0 };

  const mediaBlock = (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0d12]">
      {project.imageUrl && !imgFailed ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`block w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${
            featured ? 'h-auto' : 'aspect-[16/9] object-cover object-top'
          }`}
        />
      ) : (
        <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-[linear-gradient(155deg,#171a24_0%,#0a0b0f_100%)] p-8 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#7ec4b2]">
            {project.index} · Website Screenshot
          </span>
          <p className="mt-3 font-editorial text-xl uppercase text-[#e4e7ef]">{project.title}</p>
        </div>
      )}

      {/* Subtle silver top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-25"
      />
    </div>
  );

  const detailsBlock = (
    <div className={`flex flex-1 flex-col justify-between ${featured ? 'lg:py-2' : 'pt-7'}`}>
      <div>
        <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-[#8b92a1]">
          <span className="font-mono tabular-nums text-[#7ec4b2]">{project.index}</span>
          <span>Web Development</span>
        </div>

        <h4 className="mt-3.5 font-editorial text-[clamp(1.38rem,2.15vw,1.9rem)] font-bold uppercase tracking-[-0.015em] leading-[1.06] text-[#f5f6f9]">
          {project.title}
        </h4>

        <p className="mt-3.5 max-w-[44ch] text-[13px] sm:text-[14px] leading-[1.68] text-[#a9b0bf]">
          {project.description}
        </p>

        {/* Clean unboxed technology tags with typographic separators */}
        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8b92a1]">
          {project.techTags.map((tag, idx) => (
            <span key={tag} className="inline-flex items-center gap-2.5">
              {idx > 0 && (
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
              )}
              <span className="text-[#c9ced8]/85">{tag}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Subtle Action Links */}
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-white/[0.08] pt-4">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex min-h-[44px] items-center gap-2 py-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#c9ced8] transition-colors duration-200 hover:text-white whitespace-nowrap"
          >
            <Github className="h-3.5 w-3.5 text-[#8b92a1] transition-colors duration-200 group-hover/link:text-[#7ec4b2]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8b92a1] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#7ec4b2]" />
          </a>
        ) : (
          <span className="inline-flex min-h-[44px] items-center gap-2 py-1 text-[11px] uppercase tracking-[0.18em] text-[#8890a0] whitespace-nowrap">
            <Github className="h-3.5 w-3.5 opacity-60" />
            <span>GitHub · Repo Pending</span>
          </span>
        )}

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/demo inline-flex min-h-[44px] items-center gap-2 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#f3f4f7] transition-colors duration-200 hover:text-white whitespace-nowrap"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#7ec4b2] transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
          </a>
        )}
      </div>
    </div>
  );

  return (
    <motion.article
      initial={revealInitial}
      whileInView={revealVisible}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[linear-gradient(165deg,rgba(22,25,33,0.9)_0%,rgba(11,12,17,0.96)_62%,rgba(7,8,11,0.99)_100%)] p-5 sm:p-8 lg:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-[border-color,box-shadow] duration-300 hover:border-[#c9ced8]/25 hover:shadow-[0_32px_80px_rgba(0,0,0,0.7)] ${
        featured ? 'grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center' : 'flex h-full flex-col'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {featured ? (
        <>
          <div className="lg:col-span-7">{mediaBlock}</div>
          <div className="lg:col-span-5">{detailsBlock}</div>
        </>
      ) : (
        <>
          {mediaBlock}
          {detailsBlock}
        </>
      )}
    </motion.article>
  );
}

interface GraphicWorkTileProps {
  project: GraphicDesignProject;
  onSelect: (project: GraphicDesignProject) => void;
  delay?: number;
  className?: string;
}

function GraphicWorkTile({ project, onSelect, delay = 0, className = '' }: GraphicWorkTileProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  const placeholderRatioClass =
    project.placeholderAspect === 'portrait'
      ? 'aspect-[4/5]'
      : project.placeholderAspect === 'landscape'
        ? 'aspect-[16/11]'
        : 'aspect-[4/3]';

  return (
    <motion.figure
      initial={revealInitial}
      whileInView={revealVisible}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group relative block w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0d12] text-left shadow-[0_22px_55px_rgba(0,0,0,0.52)] transition-[border-color,box-shadow] duration-300 hover:border-[#c9ced8]/30 hover:shadow-[0_30px_76px_rgba(0,0,0,0.72)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
      >
        {project.imageUrl && !imgFailed ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="block w-full h-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        ) : (
          <div
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-[linear-gradient(160deg,rgba(23,26,36,0.92)_0%,rgba(11,13,18,0.96)_60%,rgba(7,8,11,0.99)_100%)] p-8 text-center ${placeholderRatioClass}`}
          >
            {/* Architectural corner crosshair framing */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-5 border border-white/[0.06]"
            />
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#7ec4b2]">
              {project.index} · Graphic Design Slot
            </span>
            <span className="mt-4 font-editorial text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#f3f4f7]">
              {project.title}
            </span>
            <span className="mt-2.5 max-w-[30ch] text-xs sm:text-sm leading-relaxed text-[#8b92a1]">
              {project.subtitle}
            </span>
          </div>
        )}

        {/* Quiet Hover Inspection Affordance */}
        <div className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-[#f3f4f7] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="h-4 w-4 text-[#7ec4b2]" />
        </div>
      </button>

      <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="font-mono text-[11px] tabular-nums text-[#7ec4b2] shrink-0">{project.index}</span>
          <span className="font-editorial text-[14px] sm:text-[15px] font-semibold uppercase tracking-wide text-[#eceef4]">
            {project.title}
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.18em] text-[#8b92a1] whitespace-nowrap">
          Click to inspect
        </span>
      </figcaption>
    </motion.figure>
  );
}

export function SelectedWorkSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeGraphic, setActiveGraphic] = useState<GraphicDesignProject | null>(null);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  const [firstWeb, secondWeb, thirdWeb] = WEB_DEVELOPMENT_PROJECTS;
  const [firstGraphic, secondGraphic, thirdGraphic] = GRAPHIC_DESIGN_PROJECTS;

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="relative w-full bg-[#060608] border-t border-white/[0.07] py-20 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle obsidian stage illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_42%_at_50%_10%,rgba(24,28,38,0.34)_0%,rgba(6,6,8,0.94)_68%,#060608_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        {/* Section Header */}
        <div className="max-w-[780px] mb-16 sm:mb-20 lg:mb-24">
          <motion.p
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b92a1] mb-4 sm:mb-5"
          >
            04. Selected Work
          </motion.p>

          <motion.h2
            id="selected-work-heading"
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-editorial font-bold uppercase tracking-[-0.02em] leading-[0.96] text-[clamp(2rem,5vw,3.75rem)] text-balance"
          >
            <span className="editorial-silver-text">
              SELECTED WORK<span className="text-[#7ec4b2]">.</span>
            </span>
          </motion.h2>

          <motion.p
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mt-5 max-w-[52ch] text-[13.5px] sm:text-[14.5px] lg:text-[15.5px] leading-[1.68] text-[#9aa1b2]"
          >
            Curated web development builds and visual design studies crafted across digital
            products and brand systems.
          </motion.p>
        </div>

        {/* GROUP 01 — WEB DEVELOPMENT (Asymmetrical Editorial Layout) */}
        <div className="mb-24 sm:mb-32 lg:mb-36">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4 mb-10 sm:mb-12">
            <h3 className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#e4e7ef]">
              01 — WEB DEVELOPMENT
            </h3>
            <span className="font-mono text-[11px] tabular-nums uppercase tracking-[0.2em] text-[#8b92a1]">
              03 Projects
            </span>
          </div>

          <div className="flex flex-col gap-8 lg:gap-12">
            {firstWeb && <WebProjectCard project={firstWeb} featured delay={0.05} />}

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10 items-stretch">
              {secondWeb && <WebProjectCard project={secondWeb} delay={0.12} />}
              {thirdWeb && <WebProjectCard project={thirdWeb} delay={0.2} />}
            </div>
          </div>
        </div>

        {/* GROUP 02 — GRAPHIC DESIGN (Artistic Image-Focused Layout + Lightbox) */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4 mb-10 sm:mb-12">
            <h3 className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#e4e7ef]">
              02 — GRAPHIC DESIGN
            </h3>
            <span className="font-mono text-[11px] tabular-nums uppercase tracking-[0.2em] text-[#8b92a1]">
              03 Works
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-10 lg:gap-12 items-start">
            {firstGraphic && (
              <GraphicWorkTile
                project={firstGraphic}
                onSelect={setActiveGraphic}
                delay={0.06}
              />
            )}

            {secondGraphic && (
              <GraphicWorkTile
                project={secondGraphic}
                onSelect={setActiveGraphic}
                delay={0.14}
              />
            )}

            {thirdGraphic && (
              <GraphicWorkTile
                project={thirdGraphic}
                onSelect={setActiveGraphic}
                delay={0.22}
                className="md:col-span-2"
              />
            )}
          </div>
        </div>
      </div>

      {/* Full-Size Graphic Design Lightbox */}
      <GraphicLightbox project={activeGraphic} onClose={() => setActiveGraphic(null)} />
    </section>
  );
}
