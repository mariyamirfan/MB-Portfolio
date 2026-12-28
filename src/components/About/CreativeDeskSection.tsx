import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Code2, FileText, ImagePlus, Palette, RotateCcw, X } from 'lucide-react';
import { LINKEDIN_BANNER_WORKS, POSTERS_AND_SOCIAL_WORKS } from '../../data/graphicDesign';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type DeskWindowId = 'code' | 'canvas' | 'notes';

/**
 * Editable source defaults — replace these anytime to pre-populate your Creative Desk.
 * No invented content is included by default.
 */
const DEFAULT_CODE_SNIPPET = '/* Add a short code snippet from one of your websites here */';
const DEFAULT_NOTE_TEXT = '';
const AVAILABLE_ARTWORKS = [...POSTERS_AND_SOCIAL_WORKS, ...LINKEDIN_BANNER_WORKS];
const DEFAULT_CANVAS_ARTWORK = {
  src: '/assets/gd-matcha-boba.jpg',
  alt: 'Matcha Boba poster artwork preview',
  title: 'Matcha Boba'
};

const STORAGE_KEYS = {
  code: 'mb_creative_desk_code_v1',
  notes: 'mb_creative_desk_notes_v1'
} as const;

function readStorage(key: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value !== null ? value : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or restricted context errors
  }
}

export function CreativeDeskSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeWindow, setActiveWindow] = useState<DeskWindowId | null>(null);
  const [hoveredWindow, setHoveredWindow] = useState<DeskWindowId | null>(null);

  const [codeSnippet, setCodeSnippet] = useState<string>(() =>
    readStorage(STORAGE_KEYS.code, DEFAULT_CODE_SNIPPET)
  );
  const [noteText, setNoteText] = useState<string>(() =>
    readStorage(STORAGE_KEYS.notes, DEFAULT_NOTE_TEXT)
  );
  const [canvasArtwork, setCanvasArtwork] = useState(DEFAULT_CANVAS_ARTWORK);
  const [customUploadUrl, setCustomUploadUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.code, codeSnippet);
  }, [codeSnippet]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.notes, noteText);
  }, [noteText]);

  useEffect(() => {
    if (!activeWindow) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => {
      if (activeWindow !== 'notes') {
        closeButtonRef.current?.focus();
      }
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveWindow(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [activeWindow]);

  useEffect(() => {
    return () => {
      if (customUploadUrl) {
        URL.revokeObjectURL(customUploadUrl);
      }
    };
  }, [customUploadUrl]);

  const handleUploadArtwork = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (customUploadUrl) {
      URL.revokeObjectURL(customUploadUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setCustomUploadUrl(objectUrl);
    setCanvasArtwork({
      src: objectUrl,
      alt: file.name,
      title: file.name.replace(/\.[^/.]+$/, '')
    });
    event.target.value = '';
  };

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 };
  const revealVisible = { opacity: 1, y: 0 };

  const codeLines = codeSnippet.split('\n');

  const getZIndex = (id: DeskWindowId, baseZ: string): string => {
    if (hoveredWindow === id) return 'z-30';
    return baseZ;
  };

  return (
    <section
      aria-labelledby="my-creative-desk-heading"
      className="border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      {/* Section Heading */}
      <div className="mb-10 sm:mb-12 lg:mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <motion.p
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8b92a1] mb-3"
          >
            Interactive Workspace
          </motion.p>
          <motion.h2
            id="my-creative-desk-heading"
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.76, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="font-editorial text-[clamp(1.65rem,3vw,2.5rem)] font-bold uppercase tracking-[-0.02em] leading-[1.04] editorial-silver-text"
          >
            MY CREATIVE DESK<span className="text-[#7ec4b2]">.</span>
          </motion.h2>
        </div>

        <motion.p
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8b92a1]"
        >
          Click any window to expand
        </motion.p>
      </div>

      {/* Interactive Desk Stage: Overlapping on Desktop, Stacked without Overlap on Mobile/Tablet */}
      <div className="relative rounded-2xl border border-white/[0.07] bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,rgba(22,26,35,0.52)_0%,rgba(10,11,15,0.92)_72%,rgba(7,8,11,0.98)_100%)] p-5 sm:p-8 lg:p-10 lg:min-h-[495px]">
        {/* Subtle hairline architectural grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-30 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative z-10 flex flex-col gap-6 lg:block lg:h-[425px]">
          {/* WINDOW 01 — CODE EDITOR */}
          <motion.div
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.04, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => setHoveredWindow('code')}
            onMouseLeave={() => setHoveredWindow((prev) => (prev === 'code' ? null : prev))}
            className={`lg:absolute lg:left-[1%] lg:top-[12%] lg:w-[39%] ${getZIndex('code', 'z-10')}`}
          >
            <button
              type="button"
              onClick={() => setActiveWindow('code')}
              aria-label="Expand Code Editor window"
              className="group relative block w-full overflow-hidden rounded-xl border border-white/[0.11] bg-[#0c0e13]/95 text-left shadow-[0_22px_52px_rgba(0,0,0,0.62)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:-rotate-[2.2deg] hover:-translate-y-1.5 lg:hover:rotate-0 hover:border-[#c9ced8]/35 hover:shadow-[0_30px_72px_rgba(0,0,0,0.82)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
            >
              {/* Window Title Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#13161e] px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <Code2 className="h-3.5 w-3.5 shrink-0 text-[#7ec4b2]" />
                  <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#dde2ec]">
                    Code Editor
                  </span>
                </div>
                <div aria-hidden="true" className="flex items-center gap-1.5 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                </div>
              </div>

              {/* Code Preview Body */}
              <div className="p-4 sm:p-5 font-mono text-[11.5px] leading-[1.7] text-[#b4bac7] min-h-[168px]">
                <div className="space-y-0.5 overflow-hidden">
                  {codeLines.slice(0, 7).map((line, i) => (
                    <div key={`preview-line-${i}`} className="flex gap-3.5">
                      <span aria-hidden="true" className="w-4 shrink-0 select-none text-right text-[10px] tabular-nums text-[#7e8697]">
                        {i + 1}
                      </span>
                      <span className="truncate text-[#cfd5e2]">
                        {line || '\u00A0'}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-[#8890a0] transition-colors duration-200 group-hover:text-[#7ec4b2]">
                  Click to view &amp; paste snippet
                </p>
              </div>
            </button>
          </motion.div>

          {/* WINDOW 02 — CANVA CANVAS */}
          <motion.div
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.12, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => setHoveredWindow('canvas')}
            onMouseLeave={() => setHoveredWindow((prev) => (prev === 'canvas' ? null : prev))}
            className={`lg:absolute lg:left-[33%] lg:top-[2%] lg:w-[34%] ${getZIndex('canvas', 'z-20')}`}
          >
            <button
              type="button"
              onClick={() => setActiveWindow('canvas')}
              aria-label="Expand Canva Canvas window"
              className="group relative block w-full overflow-hidden rounded-xl border border-white/[0.13] bg-[#0d0f14]/95 text-left shadow-[0_26px_64px_rgba(0,0,0,0.72)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:rotate-[0.9deg] hover:-translate-y-1.5 lg:hover:rotate-0 hover:border-[#c9ced8]/40 hover:shadow-[0_34px_82px_rgba(0,0,0,0.88)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
            >
              {/* Window Title Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#141720] px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <Palette className="h-3.5 w-3.5 shrink-0 text-[#7ec4b2]" />
                  <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#dde2ec]">
                    Canva Canvas
                  </span>
                </div>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8b92a1] shrink-0">
                  Preview
                </span>
              </div>

              {/* Artwork Preview (Preserves Original Aspect Ratio) */}
              <div className="bg-[#090a0e] p-3 sm:p-3.5">
                <div className="overflow-hidden rounded-lg border border-white/[0.06]">
                  <img
                    src={canvasArtwork.src}
                    alt={canvasArtwork.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="block w-full h-auto max-h-[280px] object-contain mx-auto bg-[#0a0b0f] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                  <span className="truncate text-[11px] text-[#c9ced8]">
                    {canvasArtwork.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#8890a0] transition-colors duration-200 group-hover:text-[#7ec4b2] shrink-0">
                    Open
                  </span>
                </div>
              </div>
            </button>
          </motion.div>

          {/* WINDOW 03 — IDEA NOTES */}
          <motion.div
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.2, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => setHoveredWindow('notes')}
            onMouseLeave={() => setHoveredWindow((prev) => (prev === 'notes' ? null : prev))}
            className={`lg:absolute lg:right-[1%] lg:top-[22%] lg:w-[34%] ${getZIndex('notes', 'z-10')}`}
          >
            <button
              type="button"
              onClick={() => setActiveWindow('notes')}
              aria-label="Expand Idea Notes window"
              className="group relative block w-full overflow-hidden rounded-xl border border-white/[0.11] bg-[#101218]/95 text-left shadow-[0_22px_52px_rgba(0,0,0,0.62)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:rotate-[2.4deg] hover:-translate-y-1.5 lg:hover:rotate-0 hover:border-[#c9ced8]/35 hover:shadow-[0_30px_72px_rgba(0,0,0,0.82)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
            >
              {/* Window Title Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#161922] px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[#7ec4b2]" />
                  <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#dde2ec]">
                    Idea Notes
                  </span>
                </div>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8b92a1] shrink-0">
                  Editable
                </span>
              </div>

              {/* Ruled Note Preview */}
              <div className="p-4 sm:p-5 min-h-[168px] bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_27px,rgba(255,255,255,0.04)_27px,rgba(255,255,255,0.04)_28px)]">
                {noteText.trim() ? (
                  <p className="line-clamp-5 whitespace-pre-wrap text-[13px] leading-[1.7] text-[#dce1ec]">
                    {noteText}
                  </p>
                ) : (
                  <p className="text-[13px] leading-[1.7] text-[#8b92a1]">
                    Leave a note about what you&apos;re learning or experimenting with...
                  </p>
                )}
                <p className="mt-5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#8890a0] transition-colors duration-200 group-hover:text-[#7ec4b2]">
                  Click to write &amp; save note
                </p>
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Expanded Window Modal */}
      <AnimatePresence>
        {activeWindow && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="creative-desk-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.22, ease: EASE_OUT_EXPO }}
            onClick={() => setActiveWindow(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 sm:p-6 lg:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: prefersReducedMotion ? 0.12 : 0.3, ease: EASE_OUT_EXPO }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-[#c9ced8]/22 bg-[#0d0f14] shadow-[0_36px_100px_rgba(0,0,0,0.9)]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.09] bg-[#141720] px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-2.5 min-w-0">
                  {activeWindow === 'code' && <Code2 className="h-4 w-4 text-[#7ec4b2]" />}
                  {activeWindow === 'canvas' && <Palette className="h-4 w-4 text-[#7ec4b2]" />}
                  {activeWindow === 'notes' && <FileText className="h-4 w-4 text-[#7ec4b2]" />}
                  <h3
                    id="creative-desk-modal-title"
                    className="truncate font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#f3f4f7]"
                  >
                    {activeWindow === 'code' && 'Code Editor'}
                    {activeWindow === 'canvas' && 'Canva Canvas'}
                    {activeWindow === 'notes' && 'Idea Notes'}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveWindow(null)}
                  aria-label="Close window"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.16] bg-[#1b1f2a] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3f4f7] transition-colors duration-200 hover:border-[#7ec4b2]/65 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
                >
                  <X className="h-3.5 w-3.5 text-[#7ec4b2]" />
                  <span>Close</span>
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                {activeWindow === 'code' && (
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-[#9aa1b2]">
                        Paste a short snippet from one of your websites. Saved locally in this browser.
                      </p>
                      <button
                        type="button"
                        onClick={() => setCodeSnippet(DEFAULT_CODE_SNIPPET)}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8b92a1] hover:text-white transition-colors"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset</span>
                      </button>
                    </div>
                    <textarea
                      value={codeSnippet}
                      onChange={(event) => setCodeSnippet(event.target.value)}
                      spellCheck={false}
                      aria-label="Editable website code snippet"
                      className="min-h-[280px] w-full resize-y rounded-xl border border-white/[0.1] bg-[#08090c] p-4 font-mono text-[13px] leading-[1.7] text-[#e4e7ef] placeholder:text-[#828a9b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
                      placeholder="/* Paste a short code snippet from one of your websites here */"
                    />
                  </div>
                )}

                {activeWindow === 'canvas' && (
                  <div>
                    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080b] p-3">
                      <img
                        src={canvasArtwork.src}
                        alt={canvasArtwork.alt}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        className="mx-auto block max-h-[54svh] w-auto max-w-full h-auto object-contain"
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-editorial text-lg font-semibold uppercase tracking-wide text-[#f3f4f7]">
                          {canvasArtwork.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#8b92a1]">
                          Choose one of your existing designs or preview a new image from your device.
                        </p>
                      </div>

                      <div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleUploadArtwork}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#c9ced8]/25 bg-[#151821] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3f4f7] transition-colors hover:border-[#7ec4b2]/65 hover:text-white"
                        >
                          <ImagePlus className="h-3.5 w-3.5 text-[#7ec4b2]" />
                          <span>Replace Artwork</span>
                        </button>
                      </div>
                    </div>

                    {/* Quick selector across existing uploaded artwork */}
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
                      <span className="mr-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8890a0]">
                        Existing works:
                      </span>
                      {AVAILABLE_ARTWORKS.map((item) => {
                        const isSelected = canvasArtwork.src === item.imageUrl;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              setCanvasArtwork({
                                src: item.imageUrl,
                                alt: item.imageAlt,
                                title: item.title
                              })
                            }
                            className={`min-h-[36px] rounded-md px-3 py-1.5 text-[11px] transition-colors whitespace-nowrap ${
                              isSelected
                                ? 'bg-[#1f2432] text-white'
                                : 'bg-white/[0.04] text-[#9aa1b2] hover:bg-white/[0.08] hover:text-white'
                            }`}
                          >
                            {item.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeWindow === 'notes' && (
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-[#9aa1b2]">
                        Write what you&apos;re learning or experimenting with. Saved locally in this browser.
                      </p>
                      {noteText && (
                        <button
                          type="button"
                          onClick={() => setNoteText('')}
                          className="text-[11px] uppercase tracking-[0.16em] text-[#8b92a1] hover:text-white transition-colors"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <textarea
                      value={noteText}
                      onChange={(event) => setNoteText(event.target.value)}
                      autoFocus
                      aria-label="Editable idea notes"
                      placeholder="Write a note about what you're learning or experimenting with..."
                      className="min-h-[260px] w-full resize-y rounded-xl border border-white/[0.1] bg-[#0a0c11] p-4 text-[14px] leading-[1.75] text-[#e4e7ef] placeholder:text-[#828a9b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2]"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
