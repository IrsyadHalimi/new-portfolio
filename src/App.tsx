/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { CONTENTS, Language, PROJECTS, THEME_COLORS, CERTIFICATION } from './constants';
import Sidebar from './components/Sidebar';
import BackgroundCanvas from './components/BackgroundCanvas';
import { Helmet } from 'react-helmet-async';
import { Typewriter } from 'react-simple-typewriter';

export interface ProjectType {
  id: number;
  title: string;
  images: string[];
  url: string;
  description: string;
}

export default function App() {
  const [lang, setLang] = useState<Language>('EN');
  const [showLabels, setShowLabels] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [themeColor, setThemeColor] = useState(THEME_COLORS[0]);
  const [activeProject, setActiveProject] = useState<ProjectType | null>(null);
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  const SKILL_LOGOS: Record<string, string> = {
    'PHP': 'php',
    'JavaScript': 'javascript',
    'Node.js': 'nodedotjs',
    'Python': 'python',
    'Flutter': 'flutter',
    'TypeScript': 'typescript',
    'React': 'react',
    'Express': 'express',
    'Laravel': 'laravel',
    'Tailwind': 'tailwindcss',
    'PostgreSQL': 'postgresql',
    'SQL Server': 'microsoftsqlserver',
    'MySQL': 'mysql', // SQL generik direpresentasikan dengan ikon database ringan terdekat
    'GCP': 'googlecloud',
    'Docker': 'docker',
    'Github': 'github',
  };

  // Navigasi gambar di dalam carousel modal
  const nextImage = (e:any) => {
    e.stopPropagation();
    if (!activeProject) return;
    setCurrentImgIdx((prev) => (prev + 1) % activeProject.images.length);
  };

  const prevImage = (e:any) => {
    e.stopPropagation();
    if (!activeProject) return;
    setCurrentImgIdx((prev) => (prev - 1 + activeProject.images.length) % activeProject.images.length);
  };
  
  const content = CONTENTS[lang];

  useEffect(() => {
    document.documentElement.style.setProperty('--theme-color', themeColor.value);
  }, [themeColor]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = ['about', 'experience', 'certification', 'projects', 'skills', 'contact'];
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen no-drag select-none transition-colors duration-500">
      <Helmet>
        {/* Mengatur Judul Halaman */}
        <title>Irsyad Halimi - Web Portfolio</title>
        
        {/* Mengatur Deskripsi Meta untuk Google */}
        <meta 
          name="description" 
          content="Full Stack Developer specializing in enterprise-grade web applications. Proficient in a diverse tech stack including Laravel, Express.js, and React.js, complemented by hands-on experience in Google Cloud infrastructure. I bridge the gap between complex industrial logic and seamless user experiences, focusing on system efficiency and SQL performance optimization for the mining and manufacturing industries." 
        />
        
        {/* Bagus untuk Social Media (Open Graph) - SUDAH DIPERBAIKI */}
        <meta property="og:title" content="Toko Online Keren | Beranda" />
        <meta property="og:description" content="Promo gratis ongkir setiap hari!" />
      </Helmet>
      
      {/* HUD: Controls */}
      <div className="fixed top-8 right-8 z-10 flex items-center gap-4">
        {/* Theme Picker */}
        <div className="flex gap-1 bg-gray-100 p-1 border border-gray-300 pointer-events-auto">
          {THEME_COLORS.map(color => (
            <button
              key={color.id}
              onClick={() => setThemeColor(color)}
              className={`w-4 h-4 transition-transform hover:scale-110 cursor-pointer ${themeColor.id === color.id ? 'ring-2 ring-gray-400 ring-offset-1' : ''}`}
              style={{ backgroundColor: color.value }}
              title={color.label}
            />
          ))}
        </div>

        {/* Language Switch */}
        <button
          onClick={() => setLang(lang === 'EN' ? 'ID' : 'EN')}
          className="text-white text-xs px-2 py-1 font-bold transition-colors cursor-pointer shadow-sm"
          style={{ backgroundColor: 'var(--theme-color)' }}
        >
          {lang}
        </button>
      </div>

      <Sidebar 
        activeSection={activeSection} 
        showLabels={showLabels} 
        onToggleLabels={() => setShowLabels(!showLabels)}
        lang={lang}
        content={content}
      />

      <main className="relative pl-8 pr-24 md:pl-24 md:pr-48 max-w-7xl mx-auto pointer-events-none">
        <div className="pointer-events-auto space-y-64">
          {/* About Section */}
          <section id="about" className="min-h-screen flex-row md:flex items-center justify-center mt-24 md:mt-0">
            {/* CONTAINER FOTO (Rasio 4x6 Pas Foto) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1 }
              }}
              // w-48 (12rem) dan h-72 (18rem) adalah representasi rasio pas foto 4x6 (2:3) yang ideal untuk web
              className="relative w-48 h-50 md:w-56 md:h-70 overflow-hidden bg-transparent group"
            >
              {/* Efek Overlay Warna yang menyatu dengan transparansi WebP */}
              <div 
                className="absolute inset-0 z-10 mix-blend-color pointer-events-none opacity-80 group-hover:opacity-40 transition-opacity duration-300"
                style={{ backgroundColor: 'var(--theme-color)' }}
              />
              
              {/* Tag Image */}
              <img 
                src="/irsyad.webp" // Ganti dengan path foto Anda
                alt="Profile"
                loading="lazy"
                className="w-full h-full object-cover object-top filter grayscale contrast-125" 
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              transition={{ staggerChildren: 0.2 }}
            >
              
              <motion.h1
                // Anda tetap bisa mempertahankan animasi kemunculan awal H1 di sini jika mau
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl md:text-4xl font-bold tracking-tighter mb-3 md:mb-8 mt-5 md:mt-0 ml-0 md:ml-5"
              >
                
                <Typewriter words={[content.hero.greeting, "Full Stack Developer"]} 
                loop={true}
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={60}
                delaySpeed={1500}
                />
              </motion.h1>
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="text-xs md:text-md opacity-80 max-w-2xl leading-relaxed ml-0 md:ml-5"
              >
                {content.hero.description}
              </motion.p>
            </motion.div>
          </section>

          {/* Experience Section */}
          <section id="experience" className="min-h-screen flex flex-col justify-center py-20">
            <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-3">/ {content.navigation.experience}</h3>
            <motion.div 
              initial={{ opacity: 0, rotateX: 45 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="p-6 md:p-10 text-white max-w-4xl relative overflow-hidden group"
              style={{ backgroundColor: 'var(--theme-color)' }}
            >
              <div className="md:absolute top-0 right-0 mb-3 md:mb-0 md:p-8 text-xs md:text-md font-black pointer-events-none">{content.experience.period}</div>
              <img className="max-h-10 max-w-20 md:max-w-25 bg-white mb-3 md:mb-6 mt-0" src={content.experience.logo} alt="Company Logo" 
              loading="lazy" />
              <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 tracking-tight">{content.experience.company}</h2>
              <h3 className="text-xl md:text-2xl font-medium mb-3 md:mb-6 block">{content.experience.role}</h3>
              <p className="text-xs md:text-md leading-relaxed opacity-90 border-l-4 border-white/20 pl-3 md:pl-8">
                {content.experience.description}
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, rotateX: 45 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="p-6 md:p-10 text-white max-w-4xl relative overflow-hidden group"
              style={{ backgroundColor: 'var(--theme-color)' }}
            >
              <div className="md:absolute top-0 right-0 mb-3 md:mb-0 md:p-8 text-xs md:text-md font-black pointer-events-none">{content.experience_2.period}</div>
              <img className="max-h-10 max-w-20 md:max-w-25 bg-white mb-3 md:mb-6 mt-0" src={content.experience_2.logo} alt="Company Logo" 
              loading="lazy" />
              <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 tracking-tight">{content.experience_2.company}</h2>
              <h3 className="text-xl md:text-2xl font-medium mb-3 md:mb-6 block">{content.experience_2.role}</h3>
              <p className="text-xs md:text-md leading-relaxed opacity-90 border-l-4 border-white/20 pl-3 md:pl-8">
                {content.experience_2.description}
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, rotateX: 45 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="p-6 md:p-10 text-white max-w-4xl relative overflow-hidden group"
              style={{ backgroundColor: 'var(--theme-color)' }}
            >
              <div className="md:absolute top-0 right-0 mb-3 md:mb-0 md:p-8 text-xs md:text-md font-black pointer-events-none">{content.experience_3.period}</div>
              <img className="max-h-10 max-w-20 md:max-w-25 bg-white mb-3 md:mb-6 mt-0" src={content.experience_3.logo} alt="Company Logo" 
              loading="lazy" />
              <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 tracking-tight">{content.experience_3.company}</h2>
              <h3 className="text-xl md:text-2xl font-medium mb-3 md:mb-6 block">{content.experience_3.role}</h3>
              <p className="text-xs md:text-md leading-relaxed opacity-90 border-l-4 border-white/20 pl-3 md:pl-8">
                {content.experience_3.description}
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, rotateX: 45 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="p-6 md:p-10 text-white max-w-4xl relative overflow-hidden group"
              style={{ backgroundColor: 'var(--theme-color)' }}
            >
              <div className="md:absolute top-0 right-0 mb-3 md:mb-0 md:p-8 text-xs md:text-md font-black pointer-events-none">{content.experience_4.period}</div>
              <img className="max-h-10 max-w-20 md:max-w-25 bg-white mb-3 md:mb-6 mt-0" src={content.experience_4.logo} alt="Company Logo" 
              loading="lazy" />
              <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 tracking-tight">{content.experience_4.company}</h2>
              <h3 className="text-xl md:text-2xl font-medium mb-3 md:mb-6 block">{content.experience_4.role}</h3>
              <p className="text-xs md:text-md leading-relaxed opacity-90 border-l-4 border-white/20 pl-3 md:pl-8">
                {content.experience_4.description}
              </p>
            </motion.div>
          </section>

          {/* Certification */}
          <section id="certification" className="min-h-screen" style={{ borderColor: 'var(--theme-color)' }}>
            <motion.div 
              initial={{ opacity: 0, rotateX: 45 }}
              whileInView={{ opacity: 1, rotateX: 1 }}
              viewport={{ once: false, amount: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-3">/ {content.navigation.certification}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {CERTIFICATION.map((cert, idx) => (
                  <a 
                    href={cert.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    key={cert.id}
                    className="block no-underline text-current"
                  >
                    <motion.div 
                      whileHover={{ y: -10 }}
                      // Mengubah h-64 menjadi min-h-[18rem] agar tinggi fleksibel jika judul sangat panjang
                      className="min-h-[18rem] h-full bg-gray-50 border-2 p-5 md:p-8 flex flex-col justify-between transition-shadow hover:shadow-lg"
                      style={{ borderColor: 'var(--theme-color)' }}
                    >
                      {/* Bagian Atas: Garis Tema & Info Instansi */}
                      <div>
                        <div className="w-12 h-0.5 mb-4" style={{ backgroundColor: 'var(--theme-color)' }} />
                        <img src={cert.image} alt="" />
                      </div>

                      {/* Bagian Tengah: Judul Sertifikat Dinamis */}
                      <div className="my-4">
                        <div className="text-xs font-bold opacity-40 mb-1">{cert.instance}</div>
                        <h3 className="text-xs md:text-xs font-extrabold leading-snug">
                          {cert.title}
                        </h3>
                      </div>

                      {/* Bagian Bawah: Teks Tambahan / Footer Kartu */}
                      <div className="border-t border-gray-200 flex justify-between items-center text-xs opacity-50 font-medium">
                        <span>Certificate of Proficiency</span>
                        <span className="text-sm">→</span>
                      </div>
                    </motion.div>
                  </a>
                ))}
              </div>
            </motion.div>
          </section>

          
          {/* Projects Section */}
          <section id="projects" className="py-20 min-h-screen">
            {/* ─── GRID UTAMA PROJECTS ─── */}
            <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-12">
              / {content?.navigation?.projects || "Projects"}
            </h3>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
            >
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => {
                    setActiveProject(project)
                    setCurrentImgIdx(0); // Reset ke gambar pertama saat dibuka
                  }}
                  className="break-inside-avoid bg-gray-100 border-2 relative group cursor-pointer overflow-hidden transition-all duration-300 shadow-sm"
                  style={{ borderColor: 'var(--theme-color)' }}
                >
                  <div className="absolute inset-0 opacity-10 group-hover:opacity-0 transition-colors z-10" style={{ backgroundColor: 'var(--theme-color)' }} />
                  
                  {/* Render Gambar Sampul [0] */}
                  <img 
                    src={project.images[0]} 
                    alt={project.title} 
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between p-4 px-6 text-white z-20" style={{ backgroundColor: 'var(--theme-color)' }}>
                    <span className="text-xs font-bold tracking-widest uppercase">/ {project.title}</span>
                    <span className="text-[10px] opacity-70 tracking-wider">VIEW DETAILS</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* ─── CUSTOM MODAL INTERAKTIF & RINGAN ─── */}
            <AnimatePresence>
              {activeProject && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActiveProject(null)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[110] flex items-center justify-center p-4 md:p-10 overflow-y-auto"
                >
                  <motion.div
                    initial={{ y: 50, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 50, opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat konten diklik
                    className="bg-white max-w-4xl w-full border-4 flex flex-col md:flex-row shadow-2xl overflow-hidden"
                    style={{ borderColor: 'var(--theme-color)' }}
                  >
                    
                    {/* Sisi Kiri: Area Gambar / Custom Carousel */}
                    <div className="md:w-3/5 bg-gray-900 relative flex items-center justify-center min-h-[300px] md:min-h-[450px]">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentImgIdx}
                          src={activeProject.images[currentImgIdx]}
                          alt={`Screen ${currentImgIdx}`}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.2 }}
                          className="w-full h-full object-contain p-2 max-h-[500px]"
                        />
                      </AnimatePresence>

                      {/* Tombol Navigasi Carousel (Hanya muncul jika gambar > 1) */}
                      {activeProject.images.length > 1 && (
                        <>
                          <button 
                            onClick={prevImage}
                            className="absolute left-3 bg-black/50 hover:bg-black/80 text-white w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold transition-colors select-none cursor-pointer"
                          >
                            ‹
                          </button>
                          <button 
                            onClick={nextImage}
                            className="absolute right-3 bg-black/50 hover:bg-black/80 text-white w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold transition-colors select-none cursor-pointer"
                          >
                            ›
                          </button>

                          {/* Indikator Dot Carousel */}
                          <div className="absolute bottom-4 flex gap-1.5 justify-center w-full">
                            {activeProject.images.map((_, dotIdx) => (
                              <div
                                key={dotIdx}
                                className="h-2 rounded-full transition-all duration-300"
                                style={{
                                  width: currentImgIdx === dotIdx ? '16px' : '8px',
                                  backgroundColor: currentImgIdx === dotIdx ? 'var(--theme-color)' : 'rgba(255,255,255,0.4)'
                                }}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Sisi Kanan: Informasi & Deskripsi Detail */}
                    <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between bg-white text-gray-900">
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-xs font-bold tracking-widest uppercase opacity-40">/ Project Details</span>
                          {/* Tombol Close silang */}
                          <button 
                            onClick={() => setActiveProject(null)}
                            className="text-gray-400 hover:text-black font-medium text-sm transition-colors cursor-pointer"
                          >
                            ESC ✕
                          </button>
                        </div>
                        <h4 className="text-xl md:text-2xl font-black mb-3 leading-tight">{activeProject.title}</h4>
                        <div className="w-12 h-1 mb-4" style={{ backgroundColor: 'var(--theme-color)' }} />
                        <p className="text-sm leading-relaxed text-gray-600 font-medium mb-6">
                          {activeProject.description}
                        </p>
                      </div>

                      <div>
                        <a
                          href={activeProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-center w-full py-3 text-xs font-bold uppercase tracking-wider text-white transition-transform active:scale-95 shadow-md"
                          style={{ backgroundColor: 'var(--theme-color)' }}
                        >
                          Kunjungi Repositori GitHub →
                        </a>
                      </div>
                    </div>

                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Skills */}
          <section id="skills" className="min-h-screen justify-center py-20">
            <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-3">/ {content.navigation.skills}</h3>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
            >
              <div className="flex flex-wrap gap-3 md:gap-6">
                {Object.keys(SKILL_LOGOS).map((skill, idx) => {
                  const slug = SKILL_LOGOS[skill];
                  const iconUrl = `https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/${slug}.svg`;

                  return (
                    <motion.span 
                      key={skill} 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="px-3 md:px-6 py-2 md:py-3 border-2 text-sm md:text-lg font-bold cursor-default flex items-center gap-3 group" 
                      style={{ 
                        borderColor: 'var(--theme-color)',
                        color: 'var(--theme-color)', 
                      }}
                      whileHover={{ 
                        backgroundColor: 'var(--theme-color)',
                        color: '#ffffff',
                        borderColor: 'var(--theme-color)' 
                      }}
                    >
                      {/* Logo Vektor SVG Ringan */}
                      <img 
                        src={iconUrl} 
                        alt={`${skill} logo`} 
                        className="w-4 h-4 md:w-5 md:h-5 object-contain transition-all duration-200 group-hover:invert group-hover:brightness-200"
                        // Menggunakan filter CSS bawaan untuk mewarnai SVG hitam menjadi mengikuti warna tema utama Anda
                        style={{
                          filter: 'contrast(0.5) sepia(1) hue-rotate(180deg) saturate(5)' // Trik CSS mewarnai gambar hitam mengikuti aksen
                        }}
                        loading="lazy"
                      />
                      
                      {/* Teks Nama Skill */}
                      <span>{skill}</span>
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          </section>

          {/* Contact */}
          <section id="contact" className="min-h-screen flex flex-col justify-center" style={{ borderColor: 'var(--theme-color)' }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
            >
              <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-3">/ {content.navigation.contact}</h3>
              <div className="md:space-y-8">
                <div className="flex flex-col md:flex-wrap gap-3 font-black text-xl md:text-2xl tracking-tighter">
                  <a 
                  href="mailto:irsyadhalimi08@gmail.com"
                  className="text-xl md:text-2xl font-black block hover:underline transition-all break-all md:break-normal"
                >
                  irsyadhalimi08@gmail.com
                </a>
                <a 
                  href="https://wa.me/6288220702065"
                  className="text-xl md:text-2xl font-black block hover:underline transition-all break-all md:break-normal"
                >
                  +62 88220702065 (WhatsApp)
                </a>
                  <a href="https://www.linkedin.com/in/irsyadhalimi" className="hover:underline">LinkedIn</a>
                  <a href="http://github.com/IrsyadHalimi" className="hover:underline">GitHub</a>
                  <a href="https://www.instagram.com/irsyadhalimmi" className="hover:underline">Instagram</a>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
    </div>
  );
}
