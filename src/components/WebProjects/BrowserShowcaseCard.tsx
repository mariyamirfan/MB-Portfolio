import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Globe } from 'lucide-react';
import type { WebProjectItem } from '../../data/webProjects';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function formatDisplayUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const cleanPath = parsed.pathname.replace(/\/$/, '');
    return `${parsed.host}${cleanPath}`;
  } catch {
    return url;
  }
}

interface BrowserShowcaseCardProps {
  project: WebProjectItem;
  variant: 'featured' | 'grid';
  priority?: boolean;
  delay?: number;
}

export function BrowserShowcaseCard({
  project,
  variant,
  priority = false,
  delay = 0
}: BrowserShowcaseCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const tiltStateRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    targetGlare: 0,
    currentGlare: 0,
    glareX: 50,
    glareY: 30
  });

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHoverTilt(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const tiltEnabled = canHoverTilt && !prefersReducedMotion;
  const maxTiltDeg = variant === 'featured' ? 2.2 : 3.0;
  const displayUrl = formatDisplayUrl(project.liveDemoUrl);

  const stepTilt = () => {
    const frame = frameRef.current;
    const glare = glareRef.current;
    const state = tiltStateRef.current;

    state.currentX += (state.targetX - state.currentX) * 0.14;
    state.currentY += (state.targetY - state.currentY) * 0.14;
    state.currentGlare += (state.targetGlare - state.currentGlare) * 0.12;

    if (frame) {
      const settled =
        Math.abs(state.currentX) < 0.01 &&
        Math.abs(state.currentY) < 0.01 &&
        Math.abs(state.targetX) === 0 &&
        Math.abs(state.targetY) === 0;

      frame.style.transform = settled
        ? 'none'
        : `perspective(1600px) rotateX(${state.currentX.toFixed(3)}deg) rotateY(${state.currentY.toFixed(3)}deg)`;
    }

    if (glare) {
      glare.style.opacity = state.currentGlare.toFixed(3);
      glare.style.background = `radial-gradient(640px circle at ${state.glareX.toFixed(1)}% ${state.glareY.toFixed(1)}%, rgba(235, 240, 248, 0.2), rgba(201, 206, 216, 0.06) 36%, transparent 66%)`;
    }

    const moving =
      Math.abs(state.targetX - state.currentX) > 0.01 ||
      Math.abs(state.targetY - state.currentY) > 0.01 ||
      Math.abs(state.targetGlare - state.currentGlare) > 0.004;

    if (moving) {
      rafRef.current = requestAnimationFrame(stepTilt);
    } else {
      rafRef.current = null;
    }
  };

  const ensureAnimationLoop = () => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepTilt);
    }
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || e.pointerType !== 'mouse') return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - rect.left) / Math.max(rect.width, 1), 0), 1);
    const py = Math.min(Math.max((e.clientY - rect.top) / Math.max(rect.height, 1), 0), 1);

    const state = tiltStateRef.current;
    state.targetY = (px - 0.5) * 2 * maxTiltDeg;
    state.targetX = (0.5 - py) * 2 * maxTiltDeg;
    state.targetGlare = 1;
    state.glareX = px * 100;
    state.glareY = py * 100;
    ensureAnimationLoop();
  };

  const handlePointerLeave = () => {
    if (!tiltEnabled) return;
    const state = tiltStateRef.current;
    state.targetX = 0;
    state.targetY = 0;
    state.targetGlare = 0;
    ensureAnimationLoop();
  };

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  const isFeatured = variant === 'featured';

  return (
    <motion.article
      initial={revealInitial}
      whileInView={revealVisible}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: prefersReducedMotion ? 0.18 : 0.76,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_OUT_EXPO
      }}
      className="group flex flex-col w-full"
    >
      {/* Clean stationary header row above the preview: number, name, and Live Demo link */}
      <div
        className={`flex items-end justify-between gap-4 border-b border-white/[0.09] ${
          isFeatured ? 'pb-4 mb-5 sm:mb-6' : 'pb-3 mb-4'
        }`}
      >
        <div className="flex min-w-0 items-baseline gap-3 sm:gap-4">
          <span
            className={`font-mono tabular-nums tracking-[0.2em] text-[#7ec4b2] shrink-0 ${
              isFeatured ? 'text-xs sm:text-[13px]' : 'text-[11px]'
            }`}
          >
            {project.index}
          </span>
          {isFeatured ? (
            <h2 className="font-editorial font-bold uppercase tracking-[-0.02em] leading-[1.04] text-[#f5f6f9] text-[clamp(1.18rem,4.8vw,1.45rem)] sm:text-[clamp(1.45rem,3vw,2.35rem)] truncate">
              {project.title}
            </h2>
          ) : (
            <h3 className="font-editorial font-bold uppercase tracking-[-0.015em] leading-[1.06] text-[#f5f6f9] text-[clamp(1.12rem,4.2vw,1.25rem)] sm:text-[clamp(1.2rem,1.9vw,1.55rem)] truncate">
              {project.title}
            </h3>
          )}
        </div>

        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live demo in a new tab`}
          className="group/link inline-flex min-h-[44px] -my-2 shrink-0 items-center gap-1.5 whitespace-nowrap px-1 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#d4d9e4] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#060608]"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#7ec4b2] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>

      {/* Browser preview stage with soft studio lighting behind frame */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full"
      >
        {/* Soft studio backlight halo behind the browser frame */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-6 sm:-inset-x-10 -inset-y-6 sm:-inset-y-8 -z-10 rounded-[36px] transition-opacity duration-500 ${
            isFeatured
              ? 'bg-[radial-gradient(ellipse_74%_68%_at_50%_46%,rgba(195,205,222,0.11)_0%,rgba(110,120,140,0.045)_42%,transparent_76%)] opacity-85 group-hover:opacity-100'
              : 'bg-[radial-gradient(ellipse_78%_70%_at_50%_46%,rgba(195,205,222,0.085)_0%,rgba(110,120,140,0.035)_45%,transparent_78%)] opacity-75 group-hover:opacity-100'
          }`}
        />

        {/* Subtle 3D-tilting thin graphite browser frame */}
        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-[12px] sm:rounded-[14px] border border-[#d6dce8]/16 bg-[#0d0f14] shadow-[0_28px_72px_rgba(0,0,0,0.68),0_2px_10px_rgba(0,0,0,0.45)] transition-[border-color,box-shadow] duration-300 group-hover:border-[#e4e9f2]/32 group-hover:shadow-[0_38px_92px_rgba(0,0,0,0.78),0_0_0_1px_rgba(220,226,238,0.08)]"
          style={tiltEnabled ? { willChange: 'transform' } : undefined}
        >
          {/* Thin top metallic silver specular edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#eef1f8]/38 to-transparent"
          />

          {/* Thin graphite browser chrome bar */}
          <div
            className={`relative z-10 flex items-center gap-3 border-b border-white/[0.08] bg-[linear-gradient(180deg,#1a1d25_0%,#111319_100%)] px-3 sm:px-4 ${
              isFeatured ? 'h-8 sm:h-9' : 'h-7 sm:h-8'
            }`}
          >
            <div aria-hidden="true" className="flex items-center gap-1.5 shrink-0">
              <span className="h-2 w-2 rounded-full bg-white/[0.18]" />
              <span className="h-2 w-2 rounded-full bg-white/[0.14]" />
              <span className="h-2 w-2 rounded-full bg-white/[0.10]" />
            </div>

            <div className="min-w-0 flex-1">
              <div
                className={`mx-auto flex max-w-[420px] items-center justify-center rounded-[5px] border border-white/[0.06] bg-[#0a0c10]/75 px-3 ${
                  isFeatured ? 'h-5 sm:h-[22px]' : 'h-[18px] sm:h-5'
                }`}
              >
                <span className="truncate font-mono text-[10px] tracking-[0.02em] text-[#8d95a6]">
                  {displayUrl}
                </span>
              </div>
            </div>

            <div aria-hidden="true" className="hidden sm:block w-[36px] shrink-0" />
          </div>

          {/* Clickable uncropped full screenshot preview */}
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} live website`}
            className="relative block w-full overflow-hidden bg-[#0a0c10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7ec4b2]"
          >
            {project.imageUrl && !imgFailed ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : undefined}
                decoding="async"
                onError={() => setImgFailed(true)}
                className="block w-full h-auto"
              />
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-[linear-gradient(155deg,#171a24_0%,#0a0b0f_100%)] p-8 text-center">
                <Globe className="h-5 w-5 text-[#7ec4b2]" />
                <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8b92a1]">
                  {project.index} · {project.title}
                </span>
              </div>
            )}

            {/* Gentle cursor-tracked glass reflection overlay (subtle so screenshots stay crisp and vivid) */}
            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
