import type { Content, Language } from '../types/portfolio';

export const CONTENT: Record<Language, Content> = {
  EN: {
    meta: {
      title: 'Irsyad Halimi - Full Stack Developer',
      description:
        'Portfolio of Irsyad Halimi, a full stack developer building web systems for mining and manufacturing companies.',
    },
    navigation: {
      about: 'About',
      experience: 'Experience',
      certification: 'Certification',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      role: 'Full Stack Developer',
      summary:
        'I build internal web systems for mining and manufacturing companies: reporting, monitoring, and the database work behind them.',
      facts: [
        { label: 'Web', value: 'Django, FastAPI, Laravel, React' },
        { label: 'Mobile', value: 'Flutter' },
        { label: 'Infrastructure', value: 'Google Cloud, on-premise servers' },
      ],
      primaryAction: 'Contact me',
      secondaryAction: 'See projects',
    },
    skillGroups: {
      languages: 'Programming languages',
      database: 'Database',
      backend: 'Backend',
      frontend: 'Frontend',
      ai: 'AI tools & agents',
      tools: 'Other tools',
    },
    projectSummaries: {
      22: 'Mining operations platform: Fuel, Maintenance, and Weight Scale.',
      25: 'Field apps for fuel transactions and equipment inspection.',
    },
    experiences: [
      {
        id: 'sumber-mitra-jaya',
        company: 'PT Sumber Mitra Jaya',
        role: 'Full Stack Developer',
        period: 'June 2026 – Present',
        points: [
          'Develop web and mobile applications.',
          'Build the backend with Django and FastAPI on PostgreSQL.',
          'Build web interfaces with React and mobile apps with Flutter.',
        ],
        logo: '/logo/SMJ_logo.png',
      },
      {
        id: 'thriveni',
        company: 'PT Thriveni Indo Mining',
        role: 'Full Stack Developer',
        period: 'June 2025 – April 2026',
        points: [
          'Built enterprise applications with Laravel 11, Express.js, and React, with real-time features in Socket.io and Livewire and a Flutter mobile app.',
          'Moved manual reporting into one paperless system, reaching 80% data transparency in fuel consumption tracking.',
          'Configured and maintained the on-premise servers, from testing through deployment.',
          'Worked with other departments to turn business requirements into software tied to their KPIs.',
        ],
        logo: '/logo/thriveni.webp',
      },
      {
        id: 'astra-ntn',
        company: 'PT Astra NTN Driveshaft Indonesia',
        role: 'Full Stack Developer',
        period: 'October 2024 – June 2025',
        points: [
          'Built PPE detection with Python and computer vision on Hikvision CCTV for real-time safety monitoring on the production floor.',
          'Developed and maintained internal Laravel and jQuery applications used in manufacturing operations.',
          'Tested and debugged for reliability and security, together with teams across departments.',
        ],
        logo: '/logo/andin.webp',
      },
      {
        id: 'bangkit',
        company: 'Bangkit Academy by Google, GoTo, Traveloka',
        role: 'Cloud Computing Cohort',
        period: 'August – December 2023',
        points: [
          'Trained on Google Cloud Platform, including Compute Engine, Cloud Run, and IAM.',
          'Lead backend and cloud engineer for CattleDiag, a mobile app that diagnoses livestock disease.',
          'Wrote its REST API with Hapi (Node.js), connecting the app to a cloud-hosted machine learning model.',
        ],
        logo: '/logo/bangkit_academy_logo.jpg',
      },
      {
        id: 'qwords',
        company: 'Qwords × Rakamin Academy',
        role: 'Full Stack Developer, Virtual Intern',
        period: 'November 2023',
        points: [
          'Redesigned the Qwords corporate landing page with CodeIgniter 4 and Bootstrap 5.',
          'Improved front-end performance, responsiveness, and cross-browser support.',
        ],
        logo: '/logo/qwords.jpg',
      },
    ],
    ui: {
      repository: 'Repository',
      learning: 'Learning',
      openGallery: 'View images of',
      close: 'Close',
      previous: 'Previous',
      next: 'Next',
      switchLanguage: 'Ganti ke Bahasa Indonesia',
      lightMode: 'Light',
      darkMode: 'Dark',
    },
  },
  ID: {
    meta: {
      title: 'Irsyad Halimi - Full Stack Developer',
      description:
        'Portofolio Irsyad Halimi, full stack developer yang membangun sistem web untuk perusahaan tambang dan manufaktur.',
    },
    navigation: {
      about: 'Tentang',
      experience: 'Pengalaman',
      certification: 'Sertifikasi',
      projects: 'Proyek',
      skills: 'Keahlian',
      contact: 'Kontak',
    },
    hero: {
      role: 'Full Stack Developer',
      summary:
        'Saya membangun sistem web internal untuk perusahaan tambang dan manufaktur: pelaporan, pemantauan, dan pengolahan databasenya.',
      facts: [
        { label: 'Web', value: 'Django, FastAPI, Laravel, React' },
        { label: 'Mobile', value: 'Flutter' },
        { label: 'Infrastruktur', value: 'Google Cloud, server on-premise' },
      ],
      primaryAction: 'Hubungi saya',
      secondaryAction: 'Lihat proyek',
    },
    skillGroups: {
      languages: 'Bahasa pemrograman',
      database: 'Database',
      backend: 'Backend',
      frontend: 'Frontend',
      ai: 'Alat & agen AI',
      tools: 'Alat lainnya',
    },
    projectSummaries: {
      22: 'Platform operasional tambang: Fuel, Maintenance, dan Weight Scale.',
      25: 'Aplikasi lapangan untuk transaksi fuel dan inspeksi alat.',
    },
    experiences: [
      {
        id: 'sumber-mitra-jaya',
        company: 'PT Sumber Mitra Jaya',
        role: 'Full Stack Developer',
        period: 'Juni 2026 – Sekarang',
        points: [
          'Mengembangkan aplikasi web dan mobile.',
          'Membangun backend dengan Django dan FastAPI di atas PostgreSQL.',
          'Membangun antarmuka web dengan React dan aplikasi mobile dengan Flutter.',
        ],
        logo: '/logo/SMJ_logo.png',
      },
      {
        id: 'thriveni',
        company: 'PT Thriveni Indo Mining',
        role: 'Full Stack Developer',
        period: 'Juni 2025 – April 2026',
        points: [
          'Membangun aplikasi perusahaan dengan Laravel 11, Express.js, dan React, fitur real-time dengan Socket.io dan Livewire, serta aplikasi mobile Flutter.',
          'Memindahkan pelaporan manual ke satu sistem tanpa kertas, dengan transparansi data pemakaian bahan bakar mencapai 80%.',
          'Mengonfigurasi dan merawat server on-premise, dari pengujian sampai deployment.',
          'Bekerja sama dengan departemen lain untuk menerjemahkan kebutuhan bisnis menjadi perangkat lunak yang selaras dengan KPI.',
        ],
        logo: '/logo/thriveni.webp',
      },
      {
        id: 'astra-ntn',
        company: 'PT Astra NTN Driveshaft Indonesia',
        role: 'Full Stack Developer',
        period: 'Oktober 2024 – Juni 2025',
        points: [
          'Membangun deteksi APD dengan Python dan computer vision pada CCTV Hikvision untuk pemantauan keselamatan di area produksi.',
          'Mengembangkan dan merawat aplikasi internal Laravel dan jQuery untuk operasional manufaktur.',
          'Menguji dan memperbaiki bug demi keandalan dan keamanan, bersama tim lintas departemen.',
        ],
        logo: '/logo/andin.webp',
      },
      {
        id: 'bangkit',
        company: 'Bangkit Academy by Google, GoTo, Traveloka',
        role: 'Cloud Computing Cohort',
        period: 'Agustus – Desember 2023',
        points: [
          'Pelatihan Google Cloud Platform, termasuk Compute Engine, Cloud Run, dan IAM.',
          'Lead backend dan cloud engineer untuk CattleDiag, aplikasi mobile diagnosis penyakit ternak.',
          'Menulis REST API dengan Hapi (Node.js) yang menghubungkan aplikasi ke model machine learning di cloud.',
        ],
        logo: '/logo/bangkit_academy_logo.jpg',
      },
      {
        id: 'qwords',
        company: 'Qwords × Rakamin Academy',
        role: 'Full Stack Developer, Magang Virtual',
        period: 'November 2023',
        points: [
          'Mendesain ulang landing page korporat Qwords dengan CodeIgniter 4 dan Bootstrap 5.',
          'Meningkatkan performa front-end, responsivitas, dan dukungan lintas browser.',
        ],
        logo: '/logo/qwords.jpg',
      },
    ],
    ui: {
      repository: 'Repositori',
      learning: 'Dipelajari',
      openGallery: 'Lihat gambar',
      close: 'Tutup',
      previous: 'Sebelumnya',
      next: 'Berikutnya',
      switchLanguage: 'Switch to English',
      lightMode: 'Terang',
      darkMode: 'Gelap',
    },
  },
};
