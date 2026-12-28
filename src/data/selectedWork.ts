export interface WebDevelopmentProject {
  id: string;
  index: string;
  title: string;
  description: string;
  /** Replace with your project's actual technology stack tags */
  techTags: string[];
  /** Path to website screenshot image in /public */
  imageUrl: string;
  imageAlt: string;
  /** Leave empty ('') until a GitHub repository URL is provided */
  githubUrl: string;
  /** Leave empty ('') if no live demo URL is available — Live Demo only renders when populated */
  liveDemoUrl: string;
}

export interface GraphicDesignProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  /** Path to graphic design artwork in /public (leave empty '' for placeholder slot) */
  imageUrl: string;
  imageAlt: string;
  /** Aspect ratio hint for the placeholder state until artwork is added */
  placeholderAspect: 'portrait' | 'landscape' | 'square';
}

/**
 * SECTION 04 — SELECTED WORK DATA
 * Exactly 6 editable project entries (3 Web Development + 3 Graphic Design).
 * Update titles, descriptions, techTags, imageUrl, githubUrl, and liveDemoUrl here.
 */
export const WEB_DEVELOPMENT_PROJECTS: WebDevelopmentProject[] = [
  {
    id: 'web-01',
    index: '01',
    title: 'Aero Drift',
    description:
      'Interactive sneaker storefront featuring multi-model colorways, member points, size guide, wishlist saving, and a slide-out shopping bag with free-shipping progress.',
    techTags: ['HTML', 'CSS', 'JavaScript', 'Interactive UI'],
    imageUrl: '/assets/selected-aero-drift.jpg',
    imageAlt: 'Aero Drift Dusk Racer website screenshot',
    githubUrl: '',
    liveDemoUrl: 'https://mariyamirfan.github.io/Aero-drift/'
  },
  {
    id: 'web-02',
    index: '02',
    title: 'Kumo',
    description:
      '3D matcha strawberry latte product experience built around a rotatable GLB cup model, size and quantity controls, smooth scrolling, and an interactive shopping bag drawer.',
    techTags: ['Three.js', 'Lenis', 'JavaScript', 'CSS'],
    imageUrl: '/assets/selected-kumo.jpg',
    imageAlt: 'Kumo matcha strawberry latte 3D product website screenshot',
    githubUrl: '',
    liveDemoUrl: 'https://kumo-pink.vercel.app/'
  },
  {
    id: 'web-03',
    index: '03',
    title: 'furni.shop',
    description:
      'Modern interior and furniture storefront featuring curated product collections, scroll-triggered reveal animations, search navigation, and an interactive client testimonial slider.',
    techTags: ['HTML', 'CSS', 'JavaScript', 'Swiper.js'],
    imageUrl: '/assets/selected-furni-shop.jpg',
    imageAlt: 'furni.shop modern interior website screenshot',
    githubUrl: '',
    liveDemoUrl: 'https://mariyamirfan.github.io/Furni-Shop/'
  }
];

export const GRAPHIC_DESIGN_PROJECTS: GraphicDesignProject[] = [
  {
    id: 'graphic-01',
    index: '01',
    title: 'Boba Drink Poster',
    subtitle: 'Beverage promotional poster design.',
    imageUrl: '/assets/gd-boba-drink.jpg',
    imageAlt: 'Boba Drink promotional poster design',
    placeholderAspect: 'portrait'
  },
  {
    id: 'graphic-02',
    index: '02',
    title: 'Burger Poster',
    subtitle: 'Food campaign poster design.',
    imageUrl: '/assets/gd-burger-poster.jpg',
    imageAlt: 'Delicious Burger promotional poster design',
    placeholderAspect: 'portrait'
  },
  {
    id: 'graphic-03',
    index: '03',
    title: 'LinkedIn Banner Design',
    subtitle: 'Personal brand LinkedIn header banner.',
    imageUrl: '/assets/gd-banner-alina.jpg',
    imageAlt: 'LinkedIn personal brand banner design',
    placeholderAspect: 'landscape'
  }
];
