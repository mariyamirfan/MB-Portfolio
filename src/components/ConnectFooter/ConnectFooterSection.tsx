import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, ROUTES } from '../../routes';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: ReactNode;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@mariyamirfan',
    href: 'https://github.com/mariyamirfan',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    )
  },
  {
    label: 'LinkedIn',
    handle: 'mariyam-babar',
    href: 'https://www.linkedin.com/in/mariyam-babar/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    )
  },
  {
    label: 'X',
    handle: '@mariyam_babbar',
    href: 'https://x.com/mariyam_babbar',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  }
];

export function ConnectFooterSection() {
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 };
  const revealVisible = { opacity: 1, y: 0 };

  return (
    <section
      id="lets-connect"
      aria-labelledby="lets-connect-heading"
      className="relative w-full bg-[#060608] border-t border-white/[0.07] pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 overflow-hidden"
    >
      {/* Subtle obsidian radial stage illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(24,28,38,0.36)_0%,rgba(6,6,8,0.94)_72%,#060608_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6 sm:px-10">
        {/* SECTION 07 — LET'S CONNECT */}
        <div className="pb-16 sm:pb-20 lg:pb-24">
          <motion.p
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#8b92a1] mb-4"
          >
            07. Let&apos;s Connect
          </motion.p>

          <motion.h2
            id="lets-connect-heading"
            initial={revealInitial}
            whileInView={revealVisible}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.82, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-editorial font-bold uppercase tracking-[-0.022em] leading-[1.01] text-[clamp(1.75rem,3.8vw,3.15rem)] max-w-[18ch] text-balance"
          >
            <span className="block editorial-silver-text">HAVE AN IDEA?</span>
            <span className="block mt-1 editorial-silver-text">
              LET&apos;S MAKE IT REAL<span className="text-[#7ec4b2]">.</span>
            </span>
          </motion.h2>

          <div className="mt-7 sm:mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <motion.p
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.76, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="text-[13.5px] sm:text-[14.5px] leading-[1.7] text-[#b8bfce] max-w-[44ch]"
            >
              Have a project in mind or just want to connect? I&apos;d love to hear from you.
            </motion.p>

            {/* Prominent GET IN TOUCH CTA */}
            <motion.div
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.76, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="flex shrink-0 items-start lg:items-end"
            >
              <Link
                to={ROUTES.CONTACT}
                className="group inline-flex items-center justify-center gap-3 min-h-[46px] px-7 py-3 rounded-full bg-[#151821] hover:bg-[#1d2230] border border-[#c9ced8]/28 hover:border-[#7ec4b2]/70 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f5f8] hover:text-white transition-all duration-200 shadow-[0_14px_36px_rgba(0,0,0,0.55)] whitespace-nowrap shrink-0"
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="h-4 w-4 text-[#7ec4b2] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* MINIMAL EDITORIAL FOOTER */}
        <footer
          aria-label="Site footer"
          className="border-t border-white/[0.08] pt-10 sm:pt-12"
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-12 md:items-start">
            {/* Brand / MB Logo */}
            <div className="sm:col-span-2 md:col-span-5">
              <Link
                to={ROUTES.HOME}
                className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec4b2] rounded"
                aria-label="Mariyam Babbar Home"
              >
                <img
                  src="/assets/mb-logo-transparent.png"
                  alt="MB"
                  width={512}
                  height={439}
                  className="block h-8 sm:h-9 w-auto shrink-0 object-contain opacity-95 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9ced8] transition-colors duration-200 group-hover:text-white whitespace-nowrap">
                  Mariyam Babbar
                </span>
              </Link>
              <p className="mt-3 text-xs leading-[1.65] text-[#7f8696] max-w-[34ch]">
                Full-Stack Developer &amp; Graphic Designer crafting thoughtful web experiences and
                visual systems.
              </p>
            </div>

            {/* Quick Navigation Links (All 5 Pages) */}
            <nav aria-label="Footer navigation" className="md:col-span-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8b92a1] mb-3.5">
                Navigation
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-[32px] items-center text-xs text-[#a9b0bf] transition-colors duration-200 hover:text-white whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social Media Links */}
            <div className="md:col-span-3">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8b92a1] mb-3.5">
                Social
              </p>
              <ul className="flex flex-col gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[32px] items-center gap-2 text-xs text-[#a9b0bf] transition-colors duration-200 hover:text-white whitespace-nowrap"
                    >
                      <span className="text-[#8b92a1] transition-colors duration-200 group-hover:text-[#7ec4b2]">
                        {social.icon}
                      </span>
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#8b92a1] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7ec4b2]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright Row */}
          <div className="mt-10 border-t border-white/[0.06] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] tracking-[0.04em] text-[#8b92a1]">
              &copy; 2026 Mariyam Babbar. All rights reserved.
            </p>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#8890a0]">
              Design · Development · Creativity
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
