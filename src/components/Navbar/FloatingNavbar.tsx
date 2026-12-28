import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, ROUTES } from '../../routes';

const GITHUB_URL = 'https://github.com/mariyamirfan';

function GitHubIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function FloatingNavbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const activeItem = NAV_ITEMS.find(item => item.to === location.pathname) ?? NAV_ITEMS[0];

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex flex-col items-center px-4 sm:px-6 pointer-events-none">
      {/* Transparent Oval Floating Navbar */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center justify-between gap-3 md:gap-4 lg:gap-8 w-full max-w-[440px] md:w-auto md:max-w-[960px] px-3.5 sm:px-5 lg:px-6 h-12 md:h-[54px] rounded-full bg-[rgba(11,12,17,0.62)] backdrop-blur-md border border-[#c9ced8]/20 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
      >
        {/* Left: Official MB Brand Mark */}
        <NavLink
          to={ROUTES.HOME}
          className="inline-flex items-center shrink-0 pl-0.5 opacity-95 hover:opacity-100 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2] rounded"
          aria-label="Mariyam Babbar Home"
        >
          <img
            src="/assets/mb-logo-transparent.png"
            alt="MB"
            width={512}
            height={439}
            className="block h-7 sm:h-8 w-auto object-contain"
          />
        </NavLink>

        {/* Center: Primary Navigation Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map(item => {
            const isActive = location.pathname === item.to;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === ROUTES.HOME}
                  className={`relative inline-flex items-center px-2.5 lg:px-3.5 py-1.5 text-[12.5px] lg:text-[13px] font-medium tracking-[0.015em] transition-colors duration-200 whitespace-nowrap shrink-0 rounded-full ${
                    isActive ? 'text-white' : 'text-[#b4bac7] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.14]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-4 h-[1.5px] rounded-full bg-[#7ec4b2]"
                      aria-hidden="true"
                    />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Right: Distinct GitHub Button (Desktop) */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.13] hover:bg-white/[0.22] border border-white/[0.24] hover:border-white/[0.38] text-[13px] font-medium text-white transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_2px_12px_rgba(255,255,255,0.06)]"
          >
            <GitHubIcon className="w-3.5 h-3.5 text-white" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#d7dce6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex md:hidden items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="hidden min-[360px]:inline text-xs font-medium text-[#b4bac7] truncate max-w-[116px]">
            {activeItem.label}
          </span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mariyam Babbar on GitHub"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.13] hover:bg-white/[0.22] border border-white/[0.24] text-white transition-colors"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-10 h-10 -mr-1.5 rounded-full text-[#e5e8ef] hover:text-white hover:bg-white/[0.08] transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto md:hidden mt-2.5 w-full max-w-[440px] max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-3xl bg-[rgba(11,12,17,0.92)] backdrop-blur-md border border-[#c9ced8]/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-2.5"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map(item => {
                const isActive = location.pathname === item.to;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === ROUTES.HOME}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-white/[0.1] text-white border border-white/[0.14]'
                          : 'text-[#b4bac7] hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-4 h-[1.5px] rounded-full bg-[#7ec4b2]" aria-hidden="true" />
                      )}
                    </NavLink>
                  </li>
                );
              })}
              <li className="pt-1 mt-1 border-t border-white/[0.08]">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-2xl text-sm font-medium bg-white/[0.1] hover:bg-white/[0.16] border border-white/[0.18] text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#c9ced8]" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
