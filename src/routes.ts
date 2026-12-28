export const ROUTES = {
  HOME: '/',
  WEB_PROJECTS: '/web-projects',
  GRAPHIC_DESIGN: '/graphic-design',
  ABOUT: '/about',
  CONTACT: '/contact'
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Web Projects', to: ROUTES.WEB_PROJECTS },
  { label: 'Graphic Design', to: ROUTES.GRAPHIC_DESIGN },
  { label: 'About', to: ROUTES.ABOUT },
  { label: 'Contact', to: ROUTES.CONTACT }
];
