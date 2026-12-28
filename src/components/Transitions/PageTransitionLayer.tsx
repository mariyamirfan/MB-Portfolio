import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ROUTES } from '../../routes';

const HomePage = lazy(() => import('../../pages/HomePage').then((m) => ({ default: m.HomePage })));
const WebProjectsPage = lazy(() =>
  import('../../pages/WebProjectsPage').then((m) => ({ default: m.WebProjectsPage }))
);
const GraphicDesignPage = lazy(() =>
  import('../../pages/GraphicDesignPage').then((m) => ({ default: m.GraphicDesignPage }))
);
const AboutPage = lazy(() =>
  import('../../pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('../../pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('../../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const ROUTE_METADATA: Record<string, { title: string; description: string }> = {
  [ROUTES.HOME]: {
    title: 'Mariyam Babbar — Portfolio',
    description:
      'Explore the creative portfolio of Mariyam Babbar, featuring web development builds, graphic design works, and interactive experiences.'
  },
  [ROUTES.WEB_PROJECTS]: {
    title: 'Web Projects — Mariyam Babbar',
    description:
      'Browse featured web development projects and interactive storefronts built by Mariyam Babbar.'
  },
  [ROUTES.GRAPHIC_DESIGN]: {
    title: 'Graphic Design — Mariyam Babbar',
    description:
      'View posters, social media visuals, and LinkedIn brand banners designed by Mariyam Babbar.'
  },
  [ROUTES.ABOUT]: {
    title: 'About — Mariyam Babbar',
    description:
      'Learn more about Mariyam Babbar, a front-end developer and graphic designer bringing code and creativity together.'
  },
  [ROUTES.CONTACT]: {
    title: 'Contact — Mariyam Babbar',
    description:
      'Get in touch with Mariyam Babbar for web development and graphic design collaborations.'
  }
};

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_EXIT: [number, number, number, number] = [0.4, 0, 1, 1];

function RouteReadySignal({ onReady }: { onReady?: () => void }) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (!firedRef.current && onReady) {
      firedRef.current = true;
      onReady();
    }
  }, [onReady]);

  return null;
}

interface PageTransitionLayerProps {
  onInitialRouteReady?: () => void;
}

export function PageTransitionLayer({ onInitialRouteReady }: PageTransitionLayerProps) {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const lastPathRef = useRef(location.pathname);
  const nextSweepRef = useRef(1);
  const [activeSweepId, setActiveSweepId] = useState(0);

  useEffect(() => {
    const meta = ROUTE_METADATA[location.pathname];
    if (meta) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        descEl.setAttribute('content', meta.description);
      }
    }

    if (location.pathname !== lastPathRef.current) {
      lastPathRef.current = location.pathname;
      if (!prefersReducedMotion) {
        const id = nextSweepRef.current++;
        setActiveSweepId(id);
      }
    }
  }, [location.pathname, prefersReducedMotion]);

  const handleExitComplete = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const exitDuration = prefersReducedMotion ? 0.08 : 0.18;
  const enterDuration = prefersReducedMotion ? 0.12 : 0.36;

  return (
    <>
      <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: enterDuration, ease: EASE_ENTER }
          }}
          exit={{
            opacity: 0,
            transition: { duration: exitDuration, ease: EASE_EXIT }
          }}
        >
          <Suspense fallback={<div className="min-h-[100svh] bg-[#060608]" aria-hidden="true" />}>
            <Routes location={location}>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.WEB_PROJECTS} element={<WebProjectsPage />} />
              <Route path={ROUTES.GRAPHIC_DESIGN} element={<GraphicDesignPage />} />
              <Route path={ROUTES.ABOUT} element={<AboutPage />} />
              <Route path={ROUTES.CONTACT} element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <RouteReadySignal onReady={onInitialRouteReady} />
          </Suspense>
        </motion.div>
      </AnimatePresence>

      {/* Subtle metallic silver light sweep across route transitions (kept beneath z-50 navbar) */}
      {!prefersReducedMotion && activeSweepId > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          <motion.div
            key={activeSweepId}
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: '100%', opacity: [0, 0.9, 0.95, 0] }}
            transition={{
              duration: 0.58,
              ease: EASE_ENTER,
              opacity: { duration: 0.58, times: [0, 0.25, 0.7, 1], ease: 'easeOut' }
            }}
            onAnimationComplete={() => {
              const finishedId = activeSweepId;
              setActiveSweepId((current) => (current === finishedId ? 0 : current));
            }}
            className="absolute inset-0 will-change-transform bg-[linear-gradient(105deg,transparent_28%,rgba(170,178,194,0.025)_40%,rgba(226,231,240,0.068)_48.5%,rgba(244,247,252,0.115)_50%,rgba(201,206,216,0.048)_52.5%,rgba(155,162,178,0.018)_60%,transparent_72%)]"
          />
        </div>
      )}
    </>
  );
}
