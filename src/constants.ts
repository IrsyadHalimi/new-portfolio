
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
  };
}

export const CONTENTS: Record<Language, Content> = {
  EN: {
    hero: {
      greeting: "Hello, I'm Irsyad",
      description: "Full-Stack Developer specializing in enterprise-grade web applications. Proficient in a diverse tech stack including Laravel, Express.js, and React.js, complemented by hands-on experience in Google Cloud infrastructure. I bridge the gap between complex industrial logic and seamless user experiences, focusing on system efficiency and SQL performance optimization for the mining and manufacturing industries.",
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
      company: "COMPANY A",
      role: "Full Stack Developer",
      period: "2025 - 2026",
      description: "Full-Stack Developer specializing in enterprise-grade web applications. Proficient in a diverse tech stack including Laravel, Express.js, and React.js, complemented by hands-on experience in Google Cloud infrastructure. I bridge the gap between complex industrial logic and seamless user experiences, focusing on system efficiency and SQL performance optimization for the mining and manufacturing industries.",
    },
  },
  ID: {
    hero: {
      greeting: "Halo, Saya Irsyad",
      description: "Pengembang Full-Stack yang berspesialisasi dalam aplikasi web tingkat perusahaan. Mahir dalam berbagai tumpukan teknologi termasuk Laravel, Express.js, dan React.js, dilengkapi dengan pengalaman langsung dalam infrastruktur Google Cloud. Saya menjembatani kesenjangan antara logika industri yang kompleks dan pengalaman pengguna yang mulus, berfokus pada efisiensi sistem dan optimalisasi kinerja SQL untuk industri pertambangan dan manufaktur.",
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
      company: "PERUSAHAAN A",
      role: "Pengembang Full Stack",
      period: "2025 - 2026",
      description: "Pengembang Full-Stack yang berspesialisasi dalam aplikasi web tingkat perusahaan. Mahir dalam berbagai tumpukan teknologi termasuk Laravel, Express.js, dan React.js, dilengkapi dengan pengalaman langsung dalam infrastruktur Google Cloud. Saya menjembatani kesenjangan antara logika industri yang kompleks dan pengalaman pengguna yang mulus, berfokus pada efisiensi sistem dan optimalisasi kinerja SQL untuk industri pertambangan dan manufaktur.",
    },
  },
};

export const THEME_COLORS = [
  { id: 'black', value: '#000000', label: 'Default' },
  { id: 'blue', value: '#678df7', label: 'Navy' },
  { id: 'red', value: '#fc8151', label: 'Maroon' },
  { id: 'green', value: '#159875', label: 'Forest' },
];

export const PROJECTS = [
  { id: 1, height: 'h-64' },
  { id: 2, height: 'h-48' },
  { id: 3, height: 'h-72' },
  { id: 4, height: 'h-56' },
  { id: 5, height: 'h-80' },
  { id: 6, height: 'h-60' },
  { id: 7, height: 'h-52' },
];
