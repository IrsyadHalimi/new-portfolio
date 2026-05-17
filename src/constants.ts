
export type Language = 'EN' | 'ID';

export interface Content {
  hero: {
    greeting: string;
    description: string;
  };
  navigation: {
    about: string;
    experience: string;
    certification: string;
    projects: string;
    skills: string;
    contact: string;
  };
  experience: {
    company: string;
    role: string;
    period: string;
    description: string;
    logo: string;
  };
  experience_2: {
    company: string;
    role: string;
    period: string;
    description: string;
    logo: string;
  };
  experience_3: {
    company: string;
    role: string;
    period: string;
    description: string;
    logo: string;
  };
  experience_4: {
    company: string;
    role: string;
    period: string;
    description: string;
    logo: string;
  };
}

export const CONTENTS: Record<Language, Content> = {
  EN: {
    hero: {
      greeting: "Hello, I'm Irsyad Halimi",
      description: "Full Stack Developer specializing in enterprise-grade web applications. Proficient in a diverse tech stack including Laravel, Express.js, and React.js, complemented by hands-on experience in Google Cloud infrastructure. I bridge the gap between complex industrial logic and seamless user experiences, focusing on system efficiency and SQL performance optimization for the mining and manufacturing industries.",
    },
    navigation: {
      about: "About Me",
      experience: "Experience",
      certification: "Certification",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    experience: {
      company: "PT Thriveni Indo Mining",
      role: "Full Stack Developer",
      period: "June 2025 - April 2026",
      description: "Architected full stack enterprise solutions using Laravel 11, Express.js, and React.js. Enhanced system interactivity with Socket.io and Livewire, and extended functionality to mobile platforms using Flutter. Spearheaded the digitalization of manual reporting into a centralized paperless system, significantly boosting administrative efficiency and achieving 80% data transparency in fuel consumption tracking. Conducted testing and debugging to ensure reliability and security. Managed end-to-end deployment by configuring and maintaining on-premise servers, ensuring secure and reliable application delivery.Collaborated with cross-functional departments to translate business requirements into technical solutions that align with organizational KPIs in the mining sector.",
      logo: "logo/thriveni.webp"
    },
    experience_2: {
      company: "PT Astra NTN Driveshaft Indonesia",
      role: "Full Stack Developer",
      period: "October 2024 - June 2025",
      description: "Engineered an automated PPE (Personal Protective Equipment) Detection system using Python and Computer Vision, integrated with Hikvision CCTV for real-time safety monitoring and compliance on the production floor. Developed and maintained legacy systems internal web applications using Laravel and jQuery, streamlining manufacturing operational workflows and ensuring data consistency across departments. Conducted testing and debugging to ensure reliability and security. Collaborated closely with cross-functional teams to translate manufacturing business requirements into high-impact technical solutions.",
      logo: "logo/andin.webp"
    },
    experience_3: {
      company: "Bangkit Academy by Google, GoTo, Traveloka 2023 batch 2",
      role: "Cloud Computing Cohort",
      period: "August 2023 - December 2023",
      description: "Mastered Cloud Infrastructure management through rigorous training on Google Cloud Platform (GCP), completing advanced labs in Google Cloud Skills Boost covering Compute Engine, Cloud Run, and IAM. Architected and deployed cloud-native solutions, focusing on scalability and resource optimization within the GCP ecosystem to meet industry standards. Co-developed \"CattleDiag\" a mobile-based AI application for livestock disease diagnosis, as the Lead Backend & Cloud Engineer. Engineered a robust RESTful API using the Hapi framework (Node.js), ensuring seamless communication between the mobile interface and the cloud-hosted machine learning model. Enhanced professional competencies through intensive workshops in Soft Skills, English Proficiency, and collaborative agile development.",
      logo: "logo/bangkit_academy_logo.jpg"
    },
    experience_4: {
      company: "Qwords",
      role: "Project-Based Virtual Intern - Fullstack Developer Qwords x Rakamin Academy",
      period: "November 2023",
      description: "Redesigned for the Qwords landing page corporate website, enhancing user interface (UI) and responsiveness using PHP CodeIgniter 4, Bootstrap 5, and custom CSS/HTML. Optimized front-end performance and cross-browser compatibility, ensuring a seamless user experience across multiple devices.",
      logo: "logo/qwords.jpg"
    },
    
  },
  ID: {
    hero: {
      greeting: "Halo, Saya Irsyad Halimi",
      description: "Pengembang Full Stack yang berspesialisasi dalam aplikasi web tingkat perusahaan. Mahir dalam berbagai tumpukan teknologi termasuk Laravel, Express.js, dan React.js, dilengkapi dengan pengalaman langsung dalam infrastruktur Google Cloud. Saya menjembatani kesenjangan antara logika industri yang kompleks dan pengalaman pengguna yang mulus, berfokus pada efisiensi sistem dan optimalisasi kinerja SQL untuk industri pertambangan dan manufaktur.",
    },
    navigation: {
      about: "Tentang",
      experience: "Pengalaman",
      certification: "Sertifikasi",
      projects: "Proyek",
      skills: "Keahlian",
      contact: "Kontak",
    },
    experience: {
      company: "PT Thriveni Indo Mining",
      role: "Pengembang Full Stack",
      period: "Juni 2025 - April 2026",
      description: "Merancang solusi enterprise full-stack menggunakan Laravel 11, Express.js, dan React.js. Meningkatkan interaktivitas sistem dengan Socket.io dan Livewire, serta memperluas fungsionalitas ke platform seluler menggunakan Flutter. Memelopori digitalisasi pelaporan manual menjadi sistem terpusat tanpa kertas (paperless), yang secara signifikan meningkatkan efisiensi administratif dan mencapai 80% transparansi data dalam pelacakan konsumsi bahan bakar. Melakukan pengujian dan debugging untuk memastikan keandalan serta keamanan sistem. Mengelola penyebaran (deployment) end-to-end dengan mengonfigurasi dan memelihara server on-premise, memastikan pengiriman aplikasi yang aman dan andal. Berkolaborasi dengan departemen lintas fungsi untuk menerjemahkan kebutuhan bisnis menjadi solusi teknis yang selaras dengan KPI organisasi di sektor pertambangan.",
      logo: "logo/thriveni.webp"
    },
    experience_2: {
      company: "PT Astra NTN Driveshaft Indonesia",
      role: "Pengembang Full Stack",
      period: "Oktober 2024 - Juni 2025",
      description: "Membangun sistem Deteksi APD (Alat Pelindung Diri) otomatis menggunakan Python dan Computer Vision, yang diintegrasikan dengan CCTV Hikvision untuk pemantauan keselamatan kerja secara real-time dan kepatuhan di area produksi. Mengembangkan dan memelihara aplikasi web internal sistem warisan (legacy) menggunakan Laravel dan jQuery, menyederhanakan alur kerja operasional manufaktur dan memastikan konsistensi data antar departemen. Melakukan pengujian dan debugging untuk memastikan keandalan serta keamanan sistem. Berkolaborasi erat dengan tim lintas fungsi untuk menerjemahkan kebutuhan bisnis manufaktur menjadi solusi teknis yang berdampak tinggi.",
      logo: "logo/andin.webp"
    },
    experience_3: {
      company: "Bangkit Academy by Google, GoTo, Traveloka 2023 batch 2",
      role: "Cloud Computing Cohort",
      period: "Agustus 2023 - Desember 2023",
      description: "Menguasai manajemen Infrastruktur Cloud melalui pelatihan intensif di Google Cloud Platform (GCP), menyelesaikan lab tingkat lanjut di Google Cloud Skills Boost yang mencakup Compute Engine, Cloud Run, dan IAM. Merancang dan menerapkan solusi cloud-native, berfokus pada skalabilitas dan optimasi sumber daya dalam ekosistem GCP untuk memenuhi standar industri. Ikut serta mengembangkan \"CattleDiag\" sebuah aplikasi AI berbasis seluler untuk diagnosis penyakit ternak, bertindak sebagai Lead Backend & Cloud Engineer. Membangun RESTful API yang kuat menggunakan framework Hapi (Node.js), memastikan komunikasi yang lancar antara antarmuka seluler dan model machine learning yang dihosting di cloud. Meningkatkan kompetensi profesional melalui lokakarya intensif dalam Keterampilan Interpersonal (Soft Skills), Kemampuan Bahasa Inggris, dan pengembangan tangkas (agile development) yang kolaboratif.",
      logo: "logo/bangkit_academy_logo.jpg"
    },
    experience_4: {
      company: "Qwords",
      role: "Project-Based Virtual Intern - Fullstack Developer Qwords x Rakamin Academy",
      period: "November 2023",
      description: "perancangan ulang halaman depan untuk situs web korporat Qwords, meningkatkan antarmuka pengguna dan responsivitas sistem menggunakan PHP CodeIgniter 4, Bootstrap 5, serta kustomisasi CSS/HTML. Mengoptimalkan performa front-end dan kompatibilitas lintas peramban, memastikan pengalaman pengguna yang mulus di berbagai perangkat.",
      logo: "logo/qwords.jpg"
    },
  },
};

export const THEME_COLORS = [
  { id: 'black', value: '#000000', label: 'Default' },
  { id: 'blue', value: '#4a93f2', label: 'Navy' },
  { id: 'red', value: '#f5af4d', label: 'Maroon' },
  { id: 'green', value: '#ff3d54', label: 'Forest' },
];

export const CERTIFICATION = [
  {
    id: 1,
    title: "Junior Web Developer",
    instance: "BNSP",
    image: "certificate/JWD.webp",
    url: "https://drive.google.com/file/d/1qNjC0Rh2XjDRBmFub-qGgF4kU4wLGdTI/view?usp=sharing"
  },
  {
    id: 17,
    title: "Bangkit Certificate",
    instance: "Bangkit",
    image: "certificate/bangkit-certificate.png",
    url: "https://drive.google.com/file/d/12E5iyVwhLGOxNE0c7c_h0cD0lf8IBybh/view?usp=sharing"
  },
  {
    id: 2,
    title: "Belajar Dasar Pemrograman Web",
    instance: "Dicoding",
    image: "certificate/belajar-pemrograman-web.webp",
    url: "https://www.dicoding.com/certificates/98XWVKGVWPM3"
  },
  {
    id: 3,
    title: "Belajar Dasar Pemrograman JavaScript",
    instance: "Dicoding",
    image: "certificate/sertifikat_course_256_2915290_060423120316_pages-to-jpg-0001.jpg",
    url: "https://www.dicoding.com/certificates/07Z68RWYWXQR"
  },
  {
    id: 4,
    title: "Belajar Membuat Aplikasi Back-End untuk Pemula",
    instance: "Dicoding",
    image: "certificate/sertifikat_course_261_2915290_190423081948_pages-to-jpg-0001.jpg",
    url: "https://www.dicoding.com/certificates/07Z6V56RRXQR"
  },
  {
    id: 5,
    title: "Belajar Membuat Aplikasi Back-End untuk Pemula dengan Google Cloud",
    instance: "Dicoding",
    image: "certificate/backend-google-cloud.webp",
    url: "https://www.dicoding.com/certificates/NVP78Q44OXR0"
  },
  {
    id: 6,
    title: "Menjadi Google Cloud Engineer",
    instance: "Dicoding",
    image: "certificate/cloud-engineer.webp",
    url: "https://www.dicoding.com/certificates/07Z689DMJXQR"
  },
  {
    id: 7,
    title: "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)",
    instance: "Dicoding",
    image: "certificate/sertifikat_course_251_2915290_190323072249_pages-to-jpg-0001.jpg",
    url: "https://www.dicoding.com/certificates/0LZ0GKRQNX65"
  },
  {
    id: 8,
    title: "System Administration and IT Infrastructure Services",
    instance: "Coursera",
    image: "certificate/sysadmin.png",
    url: "https://coursera.org/share/2798d76bf2be57fba4a67330bc7f5de9"
  },
  {
    id: 9,
    title: "The Bits and Bytes of Computer Networking",
    instance: "Coursera",
    image: "certificate/bits-and-bytes.webp",
    url: "https://coursera.org/verify/74FSKW2Q6VHD"
  },
  {
    id: 11,
    title: "PCAP: Programming Essentials in Python",
    instance: "Dicoding",
    image: "certificate/PCAP_IrsyadHalimi_12210696_page-0001.jpg",
    url: "https://drive.google.com/file/d/1N_R7HgS1ZC7ztHNWK7_wOZFPEEuGuRMj/view?usp=drivesdk"
  },
  {
    id: 12,
    title: "Project-Based Virtual Intern: Fullstack Developer Qwords x Rakamin Academy (November 2023)",
    instance: "Diploy: Qwords X Rakamin",
    image: "certificate/PBI-rakamin.png",
    url: "https://drive.google.com/file/d/1xg65Ctl23jOgNiSTN4wgfEGSDxLaDleZ/view?usp=sharing"
  },
  {
    id: 13,
    title: "Pelatihan Junior Web Developer VSGA",
    instance: "Vocational School Graduate Academy",
    image: "certificate/VSGA.png",
    url: "https://drive.google.com/file/d/1BEcHSG7kd-YGolnlMyW-z2XvrGUGTCyr/view?usp=drivesdk"
  },
  {
    id: 14,
    title: "AWS Cloud Practitioner Essentials Day",
    instance: "AWS Training and Certification",
    image: "certificate/AWS_Training_&_Certification_Certificate_of_Completion.webp",
    url: "https://drive.google.com/file/d/1Hi8kub4-KldTBeExrGVI8oCVisGYFTSc/view?usp=drive_link"
  },
];

export const PROJECTS = [
  {
    id: 20,
    height: 'h-80',
    title: "Eventify",
    images: ["projects/eventify-(3).png", "projects/eventify-(2).png", "projects/eventify-(1).png", "projects/eventify-(4).png"],
    url: "https://github.com/IrsyadHalimi/penjadwalan_shift",
    description: ""
  },
  {
    id: 21,
    height: 'h-80',
    title: "Fuel - Davai Mobile",
    images: ["projects/fuel-(5).jpeg", "projects/fuel-(2).jpeg", "projects/fuel-(1).jpeg", "projects/fuel-(4).jpeg", "projects/fuel-(3).jpeg"],
    url: "https://github.com/IrsyadHalimi/penjadwalan_shift",
    description: ""
  },
  {
    id: 19,
    height: 'h-80',
    title: "Davai",
    images: ["projects/davai-1.webp", "projects/davai-2.webp", "projects/davai-3.webp", "projects/davai-4.png", "projects/davai-5.png"],
    url: "https://github.com/IrsyadHalimi/penjadwalan_shift",
    description: ""
  },
  
  {
    id: 3,
    height: 'h-64',
    title: "Redesign Qwords Landing Page",
    images: ["projects/Qwords.png"],
    url: "https://github.com/IrsyadHalimi/redesign-qwords-landing-page",
    description: "Saya berpartisipasi dalam merancang ulang (redesign) website landing page perusahaan Qwords melalui program Diploy: Qwords x Rakamin Fullstack Developer Project Based Internship. Proyek ini dibangun menggunakan framework PHP CodeIgniter 3 dan Bootstrap 5."
  },
  {
    id: 2,
    height: 'h-64',
    title: "Sitata",
    images: ["projects/Sitata.png"],
    url: "https://github.com/IrsyadHalimi/sitata",
    description: ""
  },
  {
    id: 18,
    height: 'h-64',
    title: "AIS",
    images: ["projects/ais-1.png", "projects/ais-4.png", "projects/ais-2.png", "projects/ais-3.png"],
    url: "https://github.com/IrsyadHalimi/penjadwalan_shift",
    description: ""
  },
  {
    id: 4,
    height: 'h-64',
    title: "CattleDiag",
    images: ["projects/CattleDiag.png"],
    url: "https://github.com/IrsyadHalimi/CattleDiag",
    description: ""
  },
  {
    id: 5,
    height: 'h-64',
    title: "Sibershop",
    images: ["projects/Sibershop.png"],
    url: "https://github.com/IrsyadHalimi/SIBERSHOP",
    description: ""
  },
  
  {
    id: 1,
    height: 'h-64',
    title: "Operator Work Shift Scheduler",
    images: ["projects/penjadwalan_shift.png"],
    url: "https://github.com/IrsyadHalimi/penjadwalan_shift",
    description: ""
  },
  {
    id: 6,
    height: 'h-64',
    title: "Notes App Back-End",
    images: ["projects/Notes-API.png"],
    url: "https://github.com/IrsyadHalimi/notes-app-back-end",
    description: ""
  },
];
