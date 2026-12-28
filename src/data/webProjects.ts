export interface WebProjectItem {
  id: string;
  index: string;
  title: string;
  /** Local screenshot path in /public/assets/ */
  imageUrl: string;
  imageAlt: string;
  /** Live website URL */
  liveDemoUrl: string;
  /** Optional GitHub repository URL — only add when provided (GitHub button renders only when non-empty) */
  githubUrl?: string;
}

/**
 * PAGE 02 — WEB PROJECTS DATA
 * 6 featured projects (alternating left/right layout) + 4 additional projects (compact grid).
 */
export const FEATURED_WEB_PROJECTS: WebProjectItem[] = [
  {
    id: 'selene',
    index: '01',
    title: 'SELENE',
    imageUrl: '/assets/web-selene.jpg',
    imageAlt: 'SELENE website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/SELENE/'
  },
  {
    id: 'aero-drift',
    index: '02',
    title: 'Aero Drift',
    imageUrl: '/assets/web-aero-drift.jpg',
    imageAlt: 'Aero Drift sneakers website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/Aero-drift/'
  },
  {
    id: 'kumo',
    index: '03',
    title: 'Kumo',
    imageUrl: '/assets/web-kumo.jpg',
    imageAlt: 'Kumo matcha strawberry latte website screenshot',
    liveDemoUrl: 'https://kumo-pink.vercel.app/'
  },
  {
    id: 'brainquest-universe',
    index: '04',
    title: 'BrainQuest Universe',
    imageUrl: '/assets/web-brainquest.jpg',
    imageAlt: 'BrainQuest Universe website screenshot',
    liveDemoUrl: 'https://brain-quest-universe-y73y.vercel.app/'
  },
  {
    id: 'unigine',
    index: '05',
    title: 'Unigine',
    imageUrl: '/assets/web-unigine.jpg',
    imageAlt: 'Unigine gaming website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/unigine/'
  },
  {
    id: 'steed',
    index: '06',
    title: 'STEED',
    imageUrl: '/assets/web-steed.jpg',
    imageAlt: 'STEED motorcycle website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/bike/'
  }
];

export const MORE_WEB_PROJECTS: WebProjectItem[] = [
  {
    id: 'furni-shop',
    index: '07',
    title: 'Furni Shop',
    imageUrl: '/assets/web-furni-shop.jpg',
    imageAlt: 'Furni Shop website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/Furni-Shop/'
  },
  {
    id: 'keofi',
    index: '08',
    title: 'Keofi',
    imageUrl: '/assets/web-keofi.jpg',
    imageAlt: 'Keofi coffee shop website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/Keofi/'
  },
  {
    id: 'pastry-world',
    index: '09',
    title: 'Pastry World',
    imageUrl: '/assets/web-pastry-world.jpg',
    imageAlt: 'Pastry World website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/pastry-world/'
  },
  {
    id: 'ice-world',
    index: '10',
    title: 'IceWorld',
    imageUrl: '/assets/web-iceworld.jpg',
    imageAlt: 'IceWorld website screenshot',
    liveDemoUrl: 'https://mariyamirfan.github.io/ice-cream-website/'
  }
];
