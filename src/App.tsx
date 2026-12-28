import { useCallback, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { FloatingNavbar } from './components/Navbar/FloatingNavbar';
import { PageTransitionLayer } from './components/Transitions/PageTransitionLayer';
import { BackToTopButton } from './components/BackToTop/BackToTopButton';
import { LiquidChromeLoader } from './components/Preloader/LiquidChromeLoader';

export default function App() {
  const [initialRouteReady, setInitialRouteReady] = useState(false);

  const handleInitialRouteReady = useCallback(() => {
    setInitialRouteReady(true);
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-[100svh] bg-[#060608] text-[#f3f4f7]">
        <LiquidChromeLoader routeReady={initialRouteReady} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:border focus:border-[#7ec4b2] focus:bg-[#0e1015] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-white focus:shadow-[0_12px_32px_rgba(0,0,0,0.75)] focus:outline-none"
        >
          Skip to main content
        </a>
        <FloatingNavbar />
        <PageTransitionLayer onInitialRouteReady={handleInitialRouteReady} />
        <BackToTopButton />
      </div>
    </BrowserRouter>
  );
}
