import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Expand } from 'lucide-react';
import {
  LINKEDIN_BANNER_WORKS,
  POSTERS_AND_SOCIAL_WORKS
} from '../data/graphicDesign';
import type { GraphicDesignProject } from '../data/selectedWork';
import { GraphicLightbox } from '../components/SelectedWork/GraphicLightbox';
import { SiteFooter } from '../components/Footer/SiteFooter';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// 3 staggered desktop columns for Posters & Social Designs (balanced visually by aspect ratio)
const DESKTOP_POSTER_OFFSETS = ['pt-0', 'pt-16', 'pt-8'] as const;

function usePosterColumns(): 1 | 2 | 3 {
  const getCols = (): 1 | 2 | 3 => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const [cols, setCols] = useState<1 | 2 | 3>(getCols);

  useEffect(() => {
    const handleResize = () => setCols(getCols());
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return cols;
}

interface ArtworkCardProps {
  project: GraphicDesignProject;
  onSelect: (project: GraphicDesignProject) => void;
  delay?: number;
  banner?: boolean;
}

function ArtworkCard({ project, onSelect, delay = 0, banner = false }: ArtworkCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <motion.figure
      initial={revealInitial}
      whileInView={revealVisible}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.72, delay, ease: EASE_OUT_EXPO }}
      className="w-full"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View ${project.title} full size`}
        className="group relative block w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0b0e] text-left shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-white/[0.24] hover:shadow-[0_28px_70px_rgba(0,0,0,0.78)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
      >
        {project.imageUrl && !imgFailed ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="block w-full h-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.016]"
          />
        ) : (
          <div
            className={`flex w-full flex-col items-center justify-center bg-[#0f1116] p-8 text-center ${
              banner ? 'aspect-[4/1]' : 'aspect-[4/5]'
            }`}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7ec4b2]">
              {project.index}
            </span>
            <span className="mt-2 font-editorial text-sm uppercase text-[#e4e7ef]">
              {project.title}
            </span>
          </div>
        )}

        {/* Subtle Hover Reveal Overlay with Artwork Title & Expand Icon (zero overlay at rest) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4 sm:p-5 opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <div className="min-w-0 translate-y-1.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <span className="block font-mono text-[10px] tabular-nums uppercase tracking-[0.22em] text-[#7ec4b2]">
              {project.index}
            </span>
            <span className="mt-0.5 block truncate font-editorial text-sm sm:text-base font-semibold uppercase tracking-wide text-white">
              {project.title}
            </span>
          </div>

          <span className="flex h-9 w-9 shrink-0 translate-y-1.5 items-center justify-center rounded-lg border border-white/20 bg-black/65 text-[#f3f4f7] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <Expand className="h-4 w-4 text-[#7ec4b2]" />
          </span>
        </div>
      </button>
    </motion.figure>
  );
}

export function GraphicDesignPage() {
  const prefersReducedMotion = useReducedMotion();
  const [activeArtwork, setActiveArtwork] = useState<GraphicDesignProject | null>(null);
  const posterColumnCount = usePosterColumns();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 };
  const revealVisible = { opacity: 1, y: 0 };

  const posterColumns: GraphicDesignProject[][] = Array.from(
    { length: posterColumnCount },
    (_, colIdx) => POSTERS_AND_SOCIAL_WORKS.filter((_, itemIdx) => itemIdx % posterColumnCount === colIdx)
  );

  const getPosterColumnOffset = (colIdx: number): string => {
    if (posterColumnCount === 3) return DESKTOP_POSTER_OFFSETS[colIdx] ?? 'pt-0';
    if (posterColumnCount === 2) return ['pt-0', 'pt-12'][colIdx] ?? 'pt-0';
    return 'pt-0';
  };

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
        <div
          aria-hidden="true"
          className="pointer-events-none sticky top-0 z-0 h-[100svh] -mb-[100svh] w-full overflow-hidden"
        >
          <svg className="h-full w-full opacity-[0.045]">
            <filter id="graphic-brushed-graphite-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.65"
                numOctaves="2"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#graphic-brushed-graphite-grain)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12 pt-28 sm:pt-36 lg:pt-40 pb-24 sm:pb-28 lg:pb-32">
          {/* Existing Page Heading */}
          <header className="mb-16 sm:mb-20 lg:mb-24">
            <motion.p
              initial={revealInitial}
              animate={revealVisible}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b92a1] mb-4"
            >
              03. Visual Design Archive
            </motion.p>

            <motion.h1
              initial={revealInitial}
              animate={revealVisible}
              transition={{ duration: 0.78, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-editorial font-bold uppercase tracking-[-0.025em] leading-[0.94] text-[clamp(2.4rem,6vw,4.75rem)] text-balance"
            >
              <span className="editorial-silver-text">
                GRAPHIC DESIGN<span className="text-[#7ec4b2]">.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={revealInitial}
              animate={revealVisible}
              transition={{ duration: 0.72, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#8b92a1]"
            >
              <span className="tabular-nums text-[#c9ced8]">10 Selected Works</span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span>Click any piece to view full size</span>
            </motion.div>
          </header>

          {/* GROUP 01 — POSTERS & SOCIAL DESIGNS (Spacious Staggered 3-Column Desktop Gallery) */}
          <section aria-labelledby="posters-social-heading">
            <div className="mb-10 sm:mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
              <h2
                id="posters-social-heading"
                className="font-editorial text-[clamp(1.25rem,2.2vw,1.85rem)] font-bold uppercase tracking-[-0.015em] text-[#f5f6f9]"
              >
                Posters &amp; Social Designs<span className="text-[#7ec4b2]">.</span>
              </h2>
              <span className="font-mono text-[11px] tabular-nums uppercase tracking-[0.22em] text-[#8b92a1]">
                07 Works
              </span>
            </div>

            <div
              className={`grid items-start gap-8 sm:gap-9 lg:gap-11 ${
                posterColumnCount === 3
                  ? 'grid-cols-3'
                  : posterColumnCount === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-1'
              }`}
            >
              {posterColumns.map((columnItems, colIdx) => (
                <div
                  key={`poster-col-${posterColumnCount}-${colIdx}`}
                  className={`flex flex-col gap-9 sm:gap-11 lg:gap-12 ${getPosterColumnOffset(colIdx)}`}
                >
                  {columnItems.map((artwork, itemIdx) => (
                    <ArtworkCard
                      key={artwork.id}
                      project={artwork}
                      onSelect={setActiveArtwork}
                      delay={Math.min(colIdx * 0.05 + itemIdx * 0.07, 0.28)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* GROUP 02 — LINKEDIN BANNERS (Full Gallery Width, One Per Row) */}
          <section
            aria-labelledby="linkedin-banners-heading"
            className="mt-24 sm:mt-28 lg:mt-36"
          >
            <div className="mb-10 sm:mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
              <h2
                id="linkedin-banners-heading"
                className="font-editorial text-[clamp(1.25rem,2.2vw,1.85rem)] font-bold uppercase tracking-[-0.015em] text-[#f5f6f9]"
              >
                LinkedIn Banners<span className="text-[#7ec4b2]">.</span>
              </h2>
              <span className="font-mono text-[11px] tabular-nums uppercase tracking-[0.22em] text-[#8b92a1]">
                03 Banners
              </span>
            </div>

            <div className="flex flex-col gap-10 sm:gap-12 lg:gap-14">
              {LINKEDIN_BANNER_WORKS.map((banner, idx) => (
                <ArtworkCard
                  key={banner.id}
                  project={banner}
                  onSelect={setActiveArtwork}
                  delay={idx * 0.06}
                  banner
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />

      {/* Click-to-Open Lightbox Preview */}
      <GraphicLightbox project={activeArtwork} onClose={() => setActiveArtwork(null)} />
    </div>
  );
}
