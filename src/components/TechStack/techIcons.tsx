import type { ReactNode } from 'react';

interface IconProps {
  className?: string;
}

export function HtmlIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 8H8.8l.4 3.8h5.9l-.5 4.2-2.6.8-2.6-.8-.2-1.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CssIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 8h7l-.4 3.5H9.2m-.2 0h5.7l-.5 4.3-2.2.7-2.2-.7-.2-1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M11 11v5.2a1.8 1.8 0 0 1-3.2 1.1M17.2 12.2c-.4-.7-1.1-1-1.9-1-1 0-1.8.6-1.8 1.4 0 1 .9 1.3 2 1.7 1.1.4 2 .8 2 1.9 0 1-.9 1.8-2.1 1.8-1 0-1.8-.4-2.3-1.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.8 11.2h4.8M9.2 11.2V18M17.5 12.2c-.4-.7-1.1-1-1.9-1-1 0-1.8.6-1.8 1.4 0 1 .9 1.3 2 1.7 1.1.4 2 .8 2 1.9 0 1-.9 1.8-2.1 1.8-1 0-1.8-.4-2.3-1.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PythonIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.5c-3.1 0-3.5 1.3-3.5 2.7v2h4v.8H7.2c-1.8 0-3.2 1.1-3.2 3.5s1.1 3.5 2.8 3.5h1.7v-1.8c0-1.5 1.1-2.7 2.8-2.7h4.2c1.2 0 2.2-1 2.2-2.2V6.2c0-1.4-.9-2.7-5.7-2.7Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M12 20.5c3.1 0 3.5-1.3 3.5-2.7v-2h-4V15h5.3c1.8 0 3.2-1.1 3.2-3.5S18.9 8 17.2 8h-1.7v1.8c0 1.5-1.1 2.7-2.8 2.7H8.5c-1.2 0-2.2 1-2.2 2.2v3.1c0 1.4.9 2.7 5.7 2.7Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="6" r="0.75" fill="currentColor" />
      <circle cx="13.8" cy="18" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function ReactIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(60 12 12)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(120 12 12)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function NextJsIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8.8 15.8V8.4l7.6 10M15.2 8.4v4.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AiAutomationIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5.5" cy="16.5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18.5" cy="16.5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 7.5v2.8M10.2 13.8l-3 1.7M13.8 13.8l3 1.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function UiUxIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="m12 3.2 7 7-3.4 8.6H8.4L5 10.2l7-7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 3.2V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12" cy="12.2" r="1.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function CanvaIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M15.2 9.4a4.2 4.2 0 1 0 0 5.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface TechSkillItem {
  name: string;
  detail?: string;
  icon: ReactNode;
}

export interface TechCategoryGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: TechSkillItem[];
}

export const TECH_STACK_CATEGORIES: TechCategoryGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    subtitle: 'Core web markup, styling & programming',
    skills: [
      { name: 'HTML', icon: <HtmlIcon /> },
      { name: 'CSS', icon: <CssIcon /> },
      { name: 'JavaScript', icon: <JavaScriptIcon /> },
      { name: 'TypeScript', icon: <TypeScriptIcon /> },
      { name: 'Python', icon: <PythonIcon /> }
    ]
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    subtitle: 'Modern component & application frameworks',
    skills: [
      { name: 'React.js', icon: <ReactIcon /> },
      { name: 'Next.js', icon: <NextJsIcon /> }
    ]
  },
  {
    id: 'ai-ux',
    index: '03',
    title: 'AI & Design',
    subtitle: 'Intelligent workflows & product experience',
    skills: [
      { name: 'AI & Automation', icon: <AiAutomationIcon /> },
      { name: 'UI/UX Design', icon: <UiUxIcon /> }
    ]
  },
  {
    id: 'graphic-design',
    index: '04',
    title: 'GRAPHIC DESIGN',
    subtitle: 'Visual communication & brand presentation',
    skills: [
      {
        name: 'Canva',
        detail: 'Graphic Design, Social Media Designs, Posters, Banners, Thumbnails and Creative Visuals.',
        icon: <CanvaIcon />
      }
    ]
  }
];
