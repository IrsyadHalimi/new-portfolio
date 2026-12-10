import type {
  CertificationItem,
  ContactLinkItem,
  Language,
  PortfolioContent,
  ProjectItem,
  SectionId,
  SkillItem,
  SocialLinkItem,
  ThemeColor,
} from '../types/portfolio';

export const SECTION_IDS: readonly SectionId[] = [
  'about',
  'experience',
  'certification',
  'projects',
  'skills',
  'contact',
] as const;

export const PROFILE_IMAGE = {
  src: '/irsyad.webp',
  alt: 'Irsyad Halimi Portrait',
} as const;

export const THEME_COLORS: readonly ThemeColor[] = [
  { id: 'black', value: '#000000', label: 'Default' },
  { id: 'sky', value: '#4a93f2', label: 'Sky Blue' },
  { id: 'amber', value: '#f5af4d', label: 'Amber' },
  { id: 'coral', value: '#ff3d54', label: 'Coral Red' },
] as const;

export const SKILLS: readonly SkillItem[] = [
  { name: 'PHP', slug: 'php' },
  { name: 'JavaScript', slug: 'javascript' },
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Python', slug: 'python' },
  { name: 'Flutter', slug: 'flutter' },
  { name: 'TypeScript', slug: 'typescript' },
  { name: 'React', slug: 'react' },
  { name: 'Express', slug: 'express' },
  { name: 'Laravel', slug: 'laravel' },
  { name: 'Tailwind', slug: 'tailwindcss' },
  { name: 'PostgreSQL', slug: 'postgresql' },
  { name: 'SQL Server', slug: 'microsoftsqlserver' },
  { name: 'MySQL', slug: 'mysql' },
  { name: 'GCP', slug: 'googlecloud' },
  { name: 'Docker', slug: 'docker' },
  { name: 'GitHub', slug: 'github' },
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

export const CONTENTS: Record<Language, PortfolioContent> = {
  EN: {
    seo: {
      title: 'Irsyad Halimi - Web Portfolio',
      description:
        'Full Stack Developer specializing in enterprise-grade web applications. Proficient in a diverse tech stack including Laravel, Express.js, and React.js, complemented by hands-on experience in Google Cloud infrastructure. I bridge the gap between complex industrial logic and seamless user experiences, focusing on system efficiency and SQL performance optimization for the mining and manufacturing industries.',
    },
    hero: {
      greeting: "Hello, I'm Irsyad Halimi",
      role: 'Full Stack Developer',
      description:
        'Full Stack Developer specializing in enterprise-grade web applications. Proficient in a diverse tech stack including Laravel, Express.js, and React.js, complemented by hands-on experience in Google Cloud infrastructure. I bridge the gap between complex industrial logic and seamless user experiences, focusing on system efficiency and SQL performance optimization for the mining and manufacturing industries.',
    },
    navigation: {
      about: 'About Me',
      experience: 'Experience',
      certification: 'Certification',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    experiences: [
      {
        id: 'thriveni',
        company: 'PT Thriveni Indo Mining',
        role: 'Full Stack Developer',
        period: 'June 2025 - April 2026',
        description:
          'Architected full stack enterprise solutions using Laravel 11, Express.js, and React.js. Enhanced system interactivity with Socket.io and Livewire, and extended functionality to mobile platforms using Flutter. Spearheaded the digitalization of manual reporting into a centralized paperless system, significantly boosting administrative efficiency and achieving 80% data transparency in fuel consumption tracking. Conducted testing and debugging to ensure reliability and security. Managed end-to-end deployment by configuring and maintaining on-premise servers, ensuring secure and reliable application delivery. Collaborated with cross-functional departments to translate business requirements into technical solutions that align with organizational KPIs in the mining sector.',
        logo: '/logo/thriveni.webp',
      },
      {
        id: 'astra-ntn',
        company: 'PT Astra NTN Driveshaft Indonesia',
        role: 'Full Stack Developer',
        period: 'October 2024 - June 2025',
        description:
          'Engineered an automated PPE (Personal Protective Equipment) Detection system using Python and Computer Vision, integrated with Hikvision CCTV for real-time safety monitoring and compliance on the production floor. Developed and maintained legacy internal web applications using Laravel and jQuery, streamlining manufacturing operational workflows and ensuring data consistency across departments. Conducted testing and debugging to ensure reliability and security. Collaborated closely with cross-functional teams to translate manufacturing business requirements into high-impact technical solutions.',
        logo: '/logo/andin.webp',
      },
      {
        id: 'bangkit',
        company: 'Bangkit Academy by Google, GoTo, Traveloka 2023 batch 2',
        role: 'Cloud Computing Cohort',
        period: 'August 2023 - December 2023',
        description:
          'Mastered Cloud Infrastructure management through rigorous training on Google Cloud Platform (GCP), completing advanced labs in Google Cloud Skills Boost covering Compute Engine, Cloud Run, and IAM. Architected and deployed cloud-native solutions, focusing on scalability and resource optimization within the GCP ecosystem to meet industry standards. Co-developed "CattleDiag", a mobile-based AI application for livestock disease diagnosis, as the Lead Backend & Cloud Engineer. Engineered a robust RESTful API using the Hapi framework (Node.js), ensuring seamless communication between the mobile interface and the cloud-hosted machine learning model. Enhanced professional competencies through intensive workshops in Soft Skills, English Proficiency, and collaborative agile development.',
        logo: '/logo/bangkit_academy_logo.jpg',
      },
      {
        id: 'qwords',
        company: 'Qwords',
        role: 'Project-Based Virtual Intern - Fullstack Developer Qwords x Rakamin Academy',
        period: 'November 2023',
        description:
          'Redesigned the Qwords landing page corporate website, enhancing user interface (UI) and responsiveness using PHP CodeIgniter 4, Bootstrap 5, and custom CSS/HTML. Optimized front-end performance and cross-browser compatibility, ensuring a seamless user experience across multiple devices.',
        logo: '/logo/qwords.jpg',
      },
    ],
    ui: {
      readMore: 'Read More...',
      showLess: 'Show Less',
      certificateFooter: 'Certificate of Proficiency',
      viewDetails: 'VIEW DETAILS',
      projectDetails: '/ Project Details',
      techStack: 'Tech Stack',
      repository: 'Repository →',
      closeModal: 'Close project details',
      toggleNavLabels: 'Toggle navigation labels',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      switchLanguage: 'Switch language',
    },
  },
  ID: {
    seo: {
      title: 'Irsyad Halimi - Portofolio Web',
      description:
        'Pengembang Full Stack yang berspesialisasi dalam aplikasi web tingkat perusahaan. Mahir dalam berbagai tumpukan teknologi termasuk Laravel, Express.js, dan React.js, dilengkapi dengan pengalaman langsung dalam infrastruktur Google Cloud.',
    },
    hero: {
      greeting: 'Halo, Saya Irsyad Halimi',
      role: 'Full Stack Developer',
      description:
        'Pengembang Full Stack yang berspesialisasi dalam aplikasi web tingkat perusahaan. Mahir dalam berbagai tumpukan teknologi termasuk Laravel, Express.js, dan React.js, dilengkapi dengan pengalaman langsung dalam infrastruktur Google Cloud. Saya menjembatani kesenjangan antara logika industri yang kompleks dan pengalaman pengguna yang mulus, berfokus pada efisiensi sistem dan optimalisasi kinerja SQL untuk industri pertambangan dan manufaktur.',
    },
    navigation: {
      about: 'Tentang',
      experience: 'Pengalaman',
      certification: 'Sertifikasi',
      projects: 'Proyek',
      skills: 'Keahlian',
      contact: 'Kontak',
    },
    experiences: [
      {
        id: 'thriveni',
        company: 'PT Thriveni Indo Mining',
        role: 'Pengembang Full Stack',
        period: 'Juni 2025 - April 2026',
        description:
          'Merancang solusi enterprise full-stack menggunakan Laravel 11, Express.js, dan React.js. Meningkatkan interaktivitas sistem dengan Socket.io dan Livewire, serta memperluas fungsionalitas ke platform seluler menggunakan Flutter. Memelopori digitalisasi pelaporan manual menjadi sistem terpusat tanpa kertas (paperless), yang secara signifikan meningkatkan efisiensi administratif dan mencapai 80% transparansi data dalam pelacakan konsumsi bahan bakar. Melakukan pengujian dan debugging untuk memastikan keandalan serta keamanan sistem. Mengelola penyebaran (deployment) end-to-end dengan mengonfigurasi dan memelihara server on-premise, memastikan pengiriman aplikasi yang aman dan andal. Berkolaborasi dengan departemen lintas fungsi untuk menerjemahkan kebutuhan bisnis menjadi solusi teknis yang selaras dengan KPI organisasi di sektor pertambangan.',
        logo: '/logo/thriveni.webp',
      },
      {
        id: 'astra-ntn',
        company: 'PT Astra NTN Driveshaft Indonesia',
        role: 'Pengembang Full Stack',
        period: 'Oktober 2024 - Juni 2025',
        description:
          'Membangun sistem Deteksi APD (Alat Pelindung Diri) otomatis menggunakan Python dan Computer Vision, yang diintegrasikan dengan CCTV Hikvision untuk pemantauan keselamatan kerja secara real-time dan kepatuhan di area produksi. Mengembangkan dan memelihara aplikasi web internal sistem warisan (legacy) menggunakan Laravel dan jQuery, menyederhanakan alur kerja operasional manufaktur dan memastikan konsistensi data antar departemen. Melakukan pengujian dan debugging untuk memastikan keandalan serta keamanan sistem. Berkolaborasi erat dengan tim lintas fungsi untuk menerjemahkan kebutuhan bisnis manufaktur menjadi solusi teknis yang berdampak tinggi.',
        logo: '/logo/andin.webp',
      },
      {
        id: 'bangkit',
        company: 'Bangkit Academy by Google, GoTo, Traveloka 2023 batch 2',
        role: 'Cloud Computing Cohort',
        period: 'Agustus 2023 - Desember 2023',
        description:
          'Menguasai manajemen Infrastruktur Cloud melalui pelatihan intensif di Google Cloud Platform (GCP), menyelesaikan lab tingkat lanjut di Google Cloud Skills Boost yang mencakup Compute Engine, Cloud Run, dan IAM. Merancang dan menerapkan solusi cloud-native, berfokus pada skalabilitas dan optimasi sumber daya dalam ekosistem GCP untuk memenuhi standar industri. Ikut serta mengembangkan "CattleDiag", sebuah aplikasi AI berbasis seluler untuk diagnosis penyakit ternak, bertindak sebagai Lead Backend & Cloud Engineer. Membangun RESTful API yang kuat menggunakan framework Hapi (Node.js), memastikan komunikasi yang lancar antara antarmuka seluler dan model machine learning yang dihosting di cloud. Meningkatkan kompetensi profesional melalui lokakarya intensif dalam Keterampilan Interpersonal (Soft Skills), Kemampuan Bahasa Inggris, dan pengembangan tangkas (agile development) yang kolaboratif.',
        logo: '/logo/bangkit_academy_logo.jpg',
      },
      {
        id: 'qwords',
        company: 'Qwords',
        role: 'Project-Based Virtual Intern - Fullstack Developer Qwords x Rakamin Academy',
        period: 'November 2023',
        description:
          'Perancangan ulang halaman depan untuk situs web korporat Qwords, meningkatkan antarmuka pengguna dan responsivitas sistem menggunakan PHP CodeIgniter 4, Bootstrap 5, serta kustomisasi CSS/HTML. Mengoptimalkan performa front-end dan kompatibilitas lintas peramban, memastikan pengalaman pengguna yang mulus di berbagai perangkat.',
        logo: '/logo/qwords.jpg',
      },
    ],
    ui: {
      readMore: 'Selengkapnya...',
      showLess: 'Lebih Sedikit',
      certificateFooter: 'Certificate of Proficiency',
      viewDetails: 'LIHAT DETAIL',
      projectDetails: '/ Detail Proyek',
      techStack: 'Teknologi',
      repository: 'Repositori →',
      closeModal: 'Tutup detail proyek',
      toggleNavLabels: 'Tampilkan/sembunyikan label navigasi',
      previousImage: 'Gambar sebelumnya',
      nextImage: 'Gambar berikutnya',
      switchLanguage: 'Ganti bahasa',
    },
  },
};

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
    tech: ['python', 'flask'],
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
