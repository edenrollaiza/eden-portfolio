export type ProjectCategory = 'software' | 'uiux' | 'graphic-design' | 'automation' | 'digital-marketing';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  year?: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  challenge?: string;
  process?: string;
  solution?: string;
  outcome?: string;
  lessons?: string;
  visualBoard?: string;
  visualNote?: string;
  accent: 'lavender' | 'sage' | 'terracotta' | 'taupe';
}

export const projects: Project[] = [
  {
    id: 'palengke-plus', slug: 'palengke-plus', title: 'Palengke Plus', category: 'software',
    categoryLabel: 'Software Development', role: 'Full Stack Developer · UI/UX Designer',
    description: 'An online palengke project. Technical details and case-study media are being prepared from verified source material.',
    technologies: [], githubUrl: 'https://github.com/edenrollaiza/palengke-plus', featured: true, accent: 'sage',
    visualBoard: '/images/projects/palengke-plus-board.png',
    visualNote: 'Five-screen interface presentation based on the documented online marketplace scope.',
  },
  {
    id: 'casai', slug: 'casai', title: 'CASAI', category: 'software',
    categoryLabel: 'Software Development', role: 'Frontend Developer',
    description: 'A frontend development project in Eden’s portfolio inventory. Verified technical details will be added as the case study is documented.',
    technologies: [], featured: true, accent: 'lavender',
    visualBoard: '/images/projects/casai-board.png',
    visualNote: 'Five-screen frontend presentation kept intentionally generic until the project scope is fully documented.',
  },
  {
    id: 'dental-clinic', slug: 'dental-clinic', title: 'Saynes–Soriano Dental Clinic', category: 'software',
    categoryLabel: 'Software Development', role: 'Frontend Developer',
    description: 'A responsive dental clinic frontend with routed pages, forms, and a patient-facing interface.',
    technologies: ['React', 'Vite', 'React Router', 'React Hook Form', 'Axios'],
    githubUrl: 'https://github.com/edenrollaiza/saynes-soriano-dental-clinic', featured: true, accent: 'terracotta',
    visualBoard: '/images/projects/dental-clinic-board.png',
    visualNote: 'Five-screen responsive interface presentation based on the verified patient-facing project scope.',
  },
  {
    id: 'productpulse', slug: 'productpulse', title: 'ProductPulse', category: 'software',
    categoryLabel: 'Software Development', role: 'Full Stack Developer',
    description: 'A product discovery and review interface with authentication, product management, moderation, coupons, payments, and statistics views.',
    technologies: ['React', 'JavaScript'], githubUrl: 'https://github.com/edenrollaiza/productpulse-client', featured: true, accent: 'taupe',
    visualBoard: '/images/projects/productpulse-board.png',
    visualNote: 'Five-screen product platform presentation based on the documented discovery, review, moderation, coupon, payment, and analytics scope.',
  },
];

export const categoryLabels: Record<'all' | ProjectCategory, string> = {
  all: 'All', software: 'Software Development', uiux: 'UI/UX', 'graphic-design': 'Graphic Design',
  automation: 'AI & Automation', 'digital-marketing': 'Digital Marketing',
};

export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }
