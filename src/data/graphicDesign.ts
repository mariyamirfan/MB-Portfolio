import type { GraphicDesignProject } from './selectedWork';

/**
 * PAGE 03 — GRAPHIC DESIGN GALLERY DATA
 * All 10 existing artworks grouped into Posters & Social Designs (7) and LinkedIn Banners (3).
 */
export const POSTERS_AND_SOCIAL_WORKS: GraphicDesignProject[] = [
  {
    id: 'gd-poster-01',
    index: '01',
    title: 'Jumma Mubarak',
    subtitle: 'Editorial poster design.',
    imageUrl: '/assets/gd-jumma-mubarak.jpg',
    imageAlt: 'Jumma Mubarak purple mosque poster design',
    placeholderAspect: 'portrait'
  },
  {
    id: 'gd-poster-02',
    index: '02',
    title: 'Boba Drink Poster',
    subtitle: 'Beverage promotional poster design.',
    imageUrl: '/assets/gd-boba-drink.jpg',
    imageAlt: 'Boba Drink promotional poster design',
    placeholderAspect: 'portrait'
  },
  {
    id: 'gd-poster-03',
    index: '03',
    title: 'Iced Coffee Latte',
    subtitle: 'Beverage typography poster design.',
    imageUrl: '/assets/gd-coffee-latte.jpg',
    imageAlt: 'Iced Coffee Latte poster design',
    placeholderAspect: 'portrait'
  },
  {
    id: 'gd-poster-04',
    index: '04',
    title: 'Matcha Boba',
    subtitle: 'Beverage visual design.',
    imageUrl: '/assets/gd-matcha-boba.jpg',
    imageAlt: 'Matcha Boba Green Tea Creme poster design',
    placeholderAspect: 'square'
  },
  {
    id: 'gd-poster-05',
    index: '05',
    title: 'Burger Poster',
    subtitle: 'Food campaign poster design.',
    imageUrl: '/assets/gd-burger-poster.jpg',
    imageAlt: 'Delicious Burger promotional poster design',
    placeholderAspect: 'portrait'
  },
  {
    id: 'gd-poster-06',
    index: '06',
    title: 'Shine Beyond Limits',
    subtitle: 'Editorial typography artwork.',
    imageUrl: '/assets/gd-shine-beyond.jpg',
    imageAlt: 'Shine Beyond Limits scenic poster design',
    placeholderAspect: 'portrait'
  },
  {
    id: 'gd-poster-07',
    index: '07',
    title: 'Car Rental Poster',
    subtitle: 'Automotive promotional visual.',
    imageUrl: '/assets/gd-car-rental.jpg',
    imageAlt: 'Best Car for Rent promotional poster design',
    placeholderAspect: 'square'
  }
];

export const LINKEDIN_BANNER_WORKS: GraphicDesignProject[] = [
  {
    id: 'gd-banner-01',
    index: '01',
    title: 'Alina Noor — LinkedIn Banner',
    subtitle: 'Personal brand LinkedIn header banner.',
    imageUrl: '/assets/gd-banner-alina.jpg',
    imageAlt: 'Alina Noor LinkedIn banner design',
    placeholderAspect: 'landscape'
  },
  {
    id: 'gd-banner-02',
    index: '02',
    title: 'Haya Ahmed — LinkedIn Banner',
    subtitle: 'Personal brand LinkedIn header banner.',
    imageUrl: '/assets/gd-banner-haya.jpg',
    imageAlt: 'Haya Ahmed LinkedIn banner design',
    placeholderAspect: 'landscape'
  },
  {
    id: 'gd-banner-03',
    index: '03',
    title: 'Mariyam Babbar — LinkedIn Banner',
    subtitle: 'Personal brand LinkedIn header banner.',
    imageUrl: '/assets/gd-banner-mariyam.jpg',
    imageAlt: 'Mariyam Babbar LinkedIn banner design',
    placeholderAspect: 'landscape'
  }
];
