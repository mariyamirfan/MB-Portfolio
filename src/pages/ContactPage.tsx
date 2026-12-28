import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SiteFooter } from '../components/Footer/SiteFooter';
import { ChromeRibbon3D } from '../components/Contact/ChromeRibbon3D';

const CONTACT_EMAIL = 'mariyamwork936@gmail.com';

interface SocialLinkItem {
  label: string;
  href: string;
  icon: ReactNode;
}

const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/mariyamirfan',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[15px] w-[15px] shrink-0">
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
    href: 'https://www.linkedin.com/in/mariyam-babar/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[15px] w-[15px] shrink-0">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    )
  },
  {
    label: 'X',
    href: 'https://x.com/mariyam_babbar',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[14px] w-[14px] shrink-0">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  }
];

async function copyTextToClipboard(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(CONTACT_EMAIL);
    if (!ok) return;

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 2000);
  };

  return (
    <div className="min-h-[100svh] bg-[#060608] text-[#f3f4f7] flex flex-col">
      <main id="main-content" tabIndex={-1} className="relative flex-1 w-full overflow-x-clip flex items-center bg-[#060608] focus:outline-none">
        {/* Restrained studio key glow behind the chrome sculpture on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_52%_at_76%_50%,rgba(28,32,42,0.42)_0%,rgba(10,12,16,0.65)_44%,#060608_78%)]"
        />

        <section
          aria-label="Contact details"
          className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20 pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24 lg:pb-28"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-x-12 xl:gap-x-20 items-center">
            {/* Heading: stationary oversized modern sans-serif */}
            <div className="order-1 lg:col-start-1 lg:row-start-1 lg:self-end">
              <h1 className="font-sans font-bold uppercase text-white tracking-[-0.045em] leading-[0.89] text-[clamp(2.8rem,12.2vw,5.4rem)] sm:text-[clamp(4.6rem,11vw,6.8rem)] lg:text-[clamp(4.6rem,6.9vw,7.6rem)]">
                <span className="block">LET&rsquo;S</span>
                <span className="block">CONNECT.</span>
              </h1>
            </div>

            {/* 3D Sculptural Chrome Ribbon: right on desktop, stacked cleanly beneath heading on mobile */}
            <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center w-full max-w-[380px] sm:max-w-[460px] lg:max-w-none mx-auto my-4 sm:my-6 lg:my-0 min-w-0">
              <div className="relative w-full aspect-square lg:aspect-[1/1.02] max-h-[320px] sm:max-h-[420px] lg:max-h-[600px] xl:max-h-[640px] [@media(max-height:540px)_and_(orientation:landscape)]:max-h-[250px]">
                <ChromeRibbon3D className="h-full w-full" />
              </div>
            </div>

            {/* Stationary click-to-copy email, thin silver divider, and horizontal social links */}
            <div className="order-3 lg:col-start-1 lg:row-start-2 lg:self-start mt-4 sm:mt-6 lg:mt-10 min-w-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied to clipboard' : `Copy ${CONTACT_EMAIL} to clipboard`}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 sm:gap-3 text-left font-sans text-[clamp(0.9rem,4.3vw,1.08rem)] sm:text-[1.24rem] lg:text-[1.32rem] font-normal tracking-[-0.01em] text-[#dce1ec] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ced8] focus-visible:ring-offset-4 focus-visible:ring-offset-[#060608] cursor-pointer"
                >
                  <span className="break-all sm:break-normal">{CONTACT_EMAIL}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-[#8f96a6] transition-colors duration-200 group-hover:text-[#e6eaf2]"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#dce1ec]" /> : <Copy className="h-4 w-4" />}
                  </span>
                </button>

                <span
                  role="status"
                  aria-live="polite"
                  className={`font-sans text-sm tracking-[0.01em] text-[#c9ced8] transition-opacity duration-200 ${
                    copied ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
                  }`}
                >
                  Copied.
                </span>
              </div>

              <div aria-hidden="true" className="mt-7 sm:mt-8 h-px w-full max-w-[460px] bg-gradient-to-r from-[#d4d9e4]/45 via-[#8f96a6]/24 to-transparent" />

              <nav
                aria-label="Social profiles"
                className="mt-6 sm:mt-7 flex flex-wrap items-center gap-x-7 sm:gap-x-9 gap-y-2"
              >
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex min-h-[44px] items-center gap-2.5 font-sans text-[0.95rem] font-medium tracking-[0.01em] text-[#9ea5b5] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ced8] focus-visible:ring-offset-4 focus-visible:ring-offset-[#060608]"
                  >
                    <span className="text-[#8e95a6] transition-colors duration-200 group-hover:text-[#e7ebf4]">
                      {social.icon}
                    </span>
                    <span>{social.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[#e6eaf2]/80 to-[#9aa1b2]/20 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
