import type {
  CertificationItem,
  ContactLinkItem,
  ProjectItem,
  SkillGroup,
  SocialLinkItem,
} from '../types/portfolio';

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'languages',
    skills: [
      { name: 'PHP', slug: 'php' },
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'Python', slug: 'python' },
      { name: 'Java', slug: 'java', learning: true },
    ],
  },
  {
    id: 'database',
    skills: [
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'MySQL', slug: 'mysql' },
      { name: 'SQL Server', slug: 'microsoftsqlserver' },
      { name: 'SQLite', slug: 'sqlite' },
    ],
  },
  {
    id: 'backend',
    skills: [
      { name: 'Laravel', slug: 'laravel' },
      { name: 'Node.js', slug: 'nodedotjs' },
      { name: 'Express', slug: 'express' },
      { name: 'Django', slug: 'django' },
      { name: 'FastAPI', slug: 'fastapi' },
    ],
  },
  {
    id: 'frontend',
    skills: [
      { name: 'React', slug: 'react' },
      { name: 'Tailwind', slug: 'tailwindcss' },
      { name: 'Flutter', slug: 'flutter' },
    ],
  },
  {
    id: 'ai',
    skills: [
      { name: 'Claude', slug: 'claude' },
      { name: 'Antigravity', slug: 'antigravity' },
      { name: 'Ollama', slug: 'ollama' },
    ],
  },
  {
    id: 'tools',
    skills: [
      { name: 'Git', slug: 'git' },
      { name: 'Docker', slug: 'docker' },
      { name: 'GCP', slug: 'googlecloud' },
    ],
  },
] as const;

export const CONTACT_LINKS: readonly ContactLinkItem[] = [
  {
    id: 'email',
    label: 'irsyadhalimi08@gmail.com',
    href: 'mailto:irsyadhalimi08@gmail.com',
    external: false,
  },
  {
    id: 'whatsapp',
    label: '+62 88220702065 (WhatsApp)',
    href: 'https://wa.me/6288220702065',
    external: true,
  },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    slug: 'linkedin',
    href: 'https://www.linkedin.com/in/irsyadhalimi',
  },
  {
    id: 'github',
    label: 'GitHub',
    slug: 'github',
    href: 'https://github.com/IrsyadHalimi',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    slug: 'instagram',
    href: 'https://www.instagram.com/irsyadhalimmi',
  },
] as const;

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 1,
    title: 'Junior Web Developer',
    instance: 'BNSP',
    image: '/certificate/JWD.webp',
    url: 'https://drive.google.com/file/d/1qNjC0Rh2XjDRBmFub-qGgF4kU4wLGdTI/view?usp=sharing',
  },
  {
    id: 17,
    title: 'Bangkit Certificate',
    instance: 'Bangkit',
    image: '/certificate/bangkit-certificate.png',
    url: 'https://drive.google.com/file/d/12E5iyVwhLGOxNE0c7c_h0cD0lf8IBybh/view?usp=sharing',
  },
  {
    id: 2,
    title: 'Belajar Dasar Pemrograman Web',
    instance: 'Dicoding',
    image: '/certificate/belajar-pemrograman-web.webp',
    url: 'https://www.dicoding.com/certificates/98XWVKGVWPM3',
  },
  {
    id: 3,
    title: 'Belajar Dasar Pemrograman JavaScript',
    instance: 'Dicoding',
    image: '/certificate/sertifikat_course_256_2915290_060423120316_pages-to-jpg-0001.jpg',
    url: 'https://www.dicoding.com/certificates/07Z68RWYWXQR',
  },
  {
    id: 4,
    title: 'Belajar Membuat Aplikasi Back-End untuk Pemula',
    instance: 'Dicoding',
    image: '/certificate/sertifikat_course_261_2915290_190423081948_pages-to-jpg-0001.jpg',
    url: 'https://www.dicoding.com/certificates/07Z6V56RRXQR',
  },
  {
    id: 5,
    title: 'Belajar Membuat Aplikasi Back-End untuk Pemula dengan Google Cloud',
    instance: 'Dicoding',
    image: '/certificate/backend-google-cloud.webp',
    url: 'https://www.dicoding.com/certificates/NVP78Q44OXR0',
  },
  {
    id: 6,
    title: 'Menjadi Google Cloud Engineer',
    instance: 'Dicoding',
    image: '/certificate/cloud-engineer.webp',
    url: 'https://www.dicoding.com/certificates/07Z689DMJXQR',
  },
  {
    id: 7,
    title: 'Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)',
    instance: 'Dicoding',
    image: '/certificate/sertifikat_course_251_2915290_190323072249_pages-to-jpg-0001.jpg',
    url: 'https://www.dicoding.com/certificates/0LZ0GKRQNX65',
  },
  {
    id: 8,
    title: 'System Administration and IT Infrastructure Services',
    instance: 'Coursera',
    image: '/certificate/sysadmin.png',
    url: 'https://coursera.org/share/2798d76bf2be57fba4a67330bc7f5de9',
  },
  {
    id: 9,
    title: 'The Bits and Bytes of Computer Networking',
    instance: 'Coursera',
    image: '/certificate/bits-and-bytes.webp',
    url: 'https://coursera.org/verify/74FSKW2Q6VHD',
  },
  {
    id: 11,
    title: 'PCAP: Programming Essentials in Python',
    instance: 'PCAP',
    image: '/certificate/PCAP_IrsyadHalimi_12210696_page-0001.jpg',
    url: 'https://drive.google.com/file/d/1N_R7HgS1ZC7ztHNWK7_wOZFPEEuGuRMj/view?usp=drivesdk',
  },
  {
    id: 12,
    title: 'Project-Based Virtual Intern (November 2023)',
    instance: 'Diploy: Qwords X Rakamin',
    image: '/certificate/PBI-rakamin.png',
    url: 'https://drive.google.com/file/d/1xg65Ctl23jOgNiSTN4wgfEGSDxLaDleZ/view?usp=sharing',
  },
  {
    id: 13,
    title: 'Pelatihan Junior Web Developer VSGA',
    instance: 'Digitalent Kominfo',
    image: '/certificate/VSGA.png',
    url: 'https://drive.google.com/file/d/1BEcHSG7kd-YGolnlMyW-z2XvrGUGTCyr/view?usp=drivesdk',
  },
] as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 20,
    title: 'Eventify',
    images: [
      '/projects/eventify-(3).png',
      '/projects/eventify-(2).png',
      '/projects/eventify-(1).png',
      '/projects/eventify-(4).png',
    ],
    url: 'https://github.com/IrsyadHalimi/event-management-platform',
    description: '',
    tech: [
      'nextdotjs',
      'express',
      'react',
      'tailwindcss',
      'typescript',
      'prisma',
      'postgresql',
      'docker',
    ],
  },
  {
    id: 21,
    title: 'Fuel - Davai Mobile',
    images: [
      '/projects/fuel-(5).jpeg',
      '/projects/fuel-(2).jpeg',
      '/projects/fuel-(1).jpeg',
      '/projects/fuel-(4).jpeg',
      '/projects/fuel-(3).jpeg',
    ],
    url: '',
    description: '',
    tech: ['laravel', 'flutter'],
  },
  {
    id: 19,
    title: 'Davai',
    images: [
      '/projects/davai-1.webp',
      '/projects/davai-2.webp',
      '/projects/davai-3.webp',
      '/projects/davai-4.png',
      '/projects/davai-5.png',
    ],
    url: '',
    description: 'thriveni.co.id',
    tech: [
      'nextdotjs',
      'laravel',
      'livewire',
      'react',
      'tailwindcss',
      'jquery',
      'microsoftsqlserver',
      'docker',
    ],
  },
  {
    id: 3,
    title: 'Redesign Qwords Landing Page',
    images: ['/projects/Qwords.png'],
    url: 'https://github.com/IrsyadHalimi/redesign-qwords-landing-page',
    description: '',
    tech: ['codeigniter', 'bootstrap'],
  },
  {
    id: 18,
    title: 'AIS',
    images: [
      '/projects/ais-1.png',
      '/projects/ais-4.png',
      '/projects/ais-2.png',
      '/projects/ais-3.png',
    ],
    url: '',
    description: '',
    tech: ['laravel', 'jquery', 'bootstrap', 'postgresql', 'docker'],
  },
  {
    id: 2,
    title: 'Sitata',
    images: ['/projects/Sitata.png'],
    url: 'https://github.com/IrsyadHalimi/sitata',
    description: '',
    tech: ['codeigniter', 'jquery', 'mysql'],
  },
  {
    id: 1,
    title: 'Operator Work Shift Scheduler',
    images: [
      '/projects/penjadwalan_shift_(1).png',
      '/projects/penjadwalan_shift_(2).png',
      '/projects/penjadwalan_shift_(3).png',
      '/projects/penjadwalan_shift_(4).png',
    ],
    url: 'https://github.com/IrsyadHalimi/penjadwalan_shift',
    description: '',
    tech: ['laravel', 'bootstrap', 'jquery', 'livewire', 'mysql'],
  },
  {
    id: 14,
    title: 'PPE Detection',
    images: ['/projects/python_1.png'],
    url: '',
    description: '',
    tech: ['python', 'YOLOv5'],
  },
  {
    id: 5,
    title: 'Sibershop',
    images: ['/projects/Sibershop.png'],
    url: 'https://github.com/IrsyadHalimi/SIBERSHOP',
    description: '',
    tech: ['codeigniter', 'bootstrap', 'mysql'],
  },
  {
    id: 4,
    title: 'CattleDiag',
    images: ['/projects/CattleDiag.png'],
    url: 'https://github.com/IrsyadHalimi/CattleDiag',
    description: '',
    tech: ['nextdotjs', 'kotlin', 'googlecloud'],
  },
] as const;
