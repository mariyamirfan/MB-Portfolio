import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PaperCrumple from '../PaperCrumple/PaperCrumple';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface FeatureCreationCardProps {
  indexLabel: string;
  disciplineLabel: string;
  title: string;
  description: string;
  linkText: string;
  destinationLabel: string;
  to: string;
  printSrc: string;
  printAlt: string;
  seed?: number;
  rotation?: number;
  delay?: number;
}

export function FeatureCreationCard({
  indexLabel,
  disciplineLabel,
  title,
  description,
  linkText,
  destinationLabel,
  to,
  printSrc,
  printAlt,
  seed = 7,
  rotation = 0,
  delay = 0
}: FeatureCreationCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canHoverTilt, setCanHoverTilt] = useState(false);
  const [paperSceneHeight, setPaperSceneHeight] = useState(284);

  useEffect(() => {
    const hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
    const compactMedia = window.matchMedia('(max-width: 639px)');
    const sync = () => {
      setCanHoverTilt(hoverMedia.matches);
      setPaperSceneHeight(compactMedia.matches ? 200 : 284);
    };
    sync();
    hoverMedia.addEventListener('change', sync);
    compactMedia.addEventListener('change', sync);
    return () => {
      hoverMedia.removeEventListener('change', sync);
      compactMedia.removeEventListener('change', sync);
    };
  }, []);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(25);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const glowX = useSpring(rawGlowX, { stiffness: 260, damping: 28 });
  const glowY = useSpring(rawGlowY, { stiffness: 260, damping: 28 });

  const specularSheen = useMotionTemplate`radial-gradient(480px circle at ${glowX}% ${glowY}%, rgba(201, 206, 216, 0.1), rgba(126, 196, 178, 0.04) 42%, transparent 72%)`;

  const tiltEnabled = canHoverTilt && !prefersReducedMotion;

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const maxTilt = 4;
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlowX.set(50);
    rawGlowY.set(25);
  };

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <motion.div
      ref={cardRef}
      initial={revealInitial}
      whileInView={revealVisible}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className="h-full"
    >
      <motion.div
        style={
          !tiltEnabled
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d'
              }
        }
        className="h-full will-change-transform"
      >
        <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[linear-gradient(165deg,rgba(23,25,33,0.92)_0%,rgba(12,13,18,0.96)_58%,rgba(8,9,12,0.99)_100%)] p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-[border-color,box-shadow] duration-300 hover:border-[#c9ced8]/28 hover:shadow-[0_32px_80px_rgba(0,0,0,0.72)]">
          {/* Dynamic cursor-tracked metallic specular sheen */}
          {tiltEnabled && (
            <motion.div
              aria-hidden="true"
              style={{ background: specularSheen }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}

          {/* Subtle top edge highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Card Header Metadata */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#8b92a1]">
            <span className="font-mono tabular-nums text-[#c9ced8]">{indexLabel}</span>
            <span className="text-right text-[#8b92a1] transition-colors duration-200 group-hover:text-[#c9ced8]">
              {disciplineLabel}
            </span>
          </div>

          {/* Interactive PaperCrumple 3D Sheet Stage */}
          <div className="relative z-10 my-4 sm:my-6 flex flex-col items-center">
            <PaperCrumple
              src={printSrc}
              alt={printAlt}
              width={400}
              height={242}
              sceneHeight={paperSceneHeight}
              imageFit="cover"
              releaseBehavior="restore"
              crumpleAmount={0.85}
              crumpleDuration={0.55}
              releaseDuration={0.4}
              foldCount={6}
              foldSharpness={0.6}
              wrinkleDepth={0.65}
              creaseStrength={0.18}
              paperColor="#1a1f2b"
              roughness={0.82}
              paperTexture={0.12}
              lightIntensity={2.35}
              lightAngle={-32}
              shadow
              shadowOpacity={0.28}
              draggable
              dragRotation={10}
              dragRadius={140}
              returnToOrigin
              rotation={rotation}
              seed={seed}
              detail={56}
            />
            <span className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#8b92a1]">
              Hold &amp; drag sheet
            </span>
          </div>

          {/* Title, Description & Navigation Link */}
          <Link
            to={to}
            className="relative z-10 flex flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
          >
            <h3 className="font-editorial text-[clamp(1.4rem,2.1vw,1.85rem)] font-bold uppercase tracking-[-0.01em] leading-[1.08] text-[#f5f6f9] transition-colors duration-200 group-hover:text-white">
              {title}
            </h3>

            <p className="mt-3.5 max-w-[38ch] text-[13.5px] sm:text-[14px] leading-[1.68] text-[#a9b0bf] transition-colors duration-200 group-hover:text-[#cfd5e2]">
              {description}
            </p>

            <div className="mt-6 sm:mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4 sm:pt-5 transition-colors duration-200 group-hover:border-white/[0.15]">
              <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#e8ebf2] transition-colors duration-200 group-hover:text-white">
                <span>{linkText}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#7ec4b2] transition-transform duration-200 group-hover:translate-x-1.5" />
                <span className="text-[#c9ced8] transition-colors duration-200 group-hover:text-[#7ec4b2]">
                  {destinationLabel}
                </span>
              </span>
            </div>
          </Link>
        </article>
      </motion.div>
    </motion.div>
  );
}
