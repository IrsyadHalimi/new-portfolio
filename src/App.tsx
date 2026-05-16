/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { CONTENTS, Language, PROJECTS, THEME_COLORS } from './constants';
import Sidebar from './components/Sidebar';
import BackgroundCanvas from './components/BackgroundCanvas';
import { Helmet } from 'react-helmet-async';

export default function App() {
  const [lang, setLang] = useState<Language>('EN');
  const [showLabels, setShowLabels] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [themeColor, setThemeColor] = useState(THEME_COLORS[0]);
  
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
    <div className="relative min-h-screen transition-colors duration-500">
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
      <BackgroundCanvas color={themeColor.value} />
      
      {/* HUD: Controls */}
      <div className="fixed top-8 right-8 z-[110] flex items-center gap-4">
        {/* Theme Picker */}
        <div className="flex gap-1 bg-gray-100 p-1 border border-gray-300 pointer-events-auto">
          {THEME_COLORS.map(color => (
            <button
              key={color.id}
              onClick={() => setThemeColor(color)}
              className={`w-4 h-4 transition-transform hover:scale-110 ${themeColor.id === color.id ? 'ring-2 ring-gray-400 ring-offset-1' : ''}`}
              style={{ backgroundColor: color.value }}
              title={color.label}
            />
          ))}
        </div>

        {/* Language Switch */}
        <button
          onClick={() => setLang(lang === 'EN' ? 'ID' : 'EN')}
          className="text-white text-xs px-2 py-1 font-bold transition-colors pointer-events-auto shadow-sm"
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

      <main className="relative z-10 pl-8 pr-24 md:pl-24 md:pr-48 py-24 max-w-7xl mx-auto pointer-events-none">
        <div className="pointer-events-auto space-y-64">
          {/* About Section */}
          <section id="about" className="min-h-screen flex flex-col justify-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              transition={{ staggerChildren: 0.2 }}
            >
              <motion.h1 
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0 }
                }}
                className="text-6xl md:text-9xl font-bold tracking-tighter mb-8"
              >
                {content.hero.greeting}
              </motion.h1>
              <motion.p 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="text-lg md:text-2xl opacity-80 max-w-2xl leading-relaxed"
              >
                {content.hero.description}
              </motion.p>
            </motion.div>
          </section>

          {/* Experience Section */}
          <section id="experience" className="min-h-screen flex flex-col justify-center py-20">
            <motion.div 
              initial={{ opacity: 0, rotateX: 45 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="p-12 md:p-20 text-white max-w-4xl relative overflow-hidden group"
              style={{ backgroundColor: 'var(--theme-color)' }}
            >
              <div className="absolute top-0 right-0 p-8 text-8xl font-black opacity-10 pointer-events-none">{content.experience.period}</div>
              <div className="w-24 h-12 bg-white/20 mb-12" />
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{content.experience.company}</h2>
              <h3 className="text-xl md:text-2xl opacity-60 font-medium mb-12 block">{content.experience.role}</h3>
              <p className="text-lg md:text-xl leading-relaxed opacity-90 border-l-4 border-white/20 pl-8">
                {content.experience.description}
              </p>
            </motion.div>
          </section>

          {/* Certification */}
          <section id="certification" className="min-h-[50vh] border-t-4 pt-24" style={{ borderColor: 'var(--theme-color)' }}>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
            >
              <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-16">/ {content.navigation.certification}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {[1, 2, 3].map(i => (
                  <motion.div 
                    key={i} 
                    whileHover={{ y: -10 }}
                    className="h-64 bg-gray-50 border-4 p-8 flex flex-col justify-between"
                    style={{ borderColor: 'var(--theme-color)' }}
                  >
                    <div className="w-12 h-1" style={{ backgroundColor: 'var(--theme-color)' }} />
                    <div>
                      <div className="text-xs font-bold opacity-40 mb-2">Ref. No. 000{i}</div>
                      <div className="text-xl font-bold">Certificate of Professional Proficiency</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          
          {/* Projects Section */}
          <section id="projects" className="min-h-screen flex flex-col justify-center space-y-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
            >
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  transition={{ delay: idx * 0.1 }}
                  className={`${project.height} bg-gray-100 border-4 relative group cursor-pointer overflow-hidden transition-all duration-300`}
                  style={{ borderColor: 'var(--theme-color)' }}
                >
                  <div className="absolute inset-0 opacity-10 group-hover:opacity-0 transition-colors" style={{ backgroundColor: 'var(--theme-color)' }} />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between p-4 px-6 text-white" style={{ backgroundColor: 'var(--theme-color)' }}>
                    <span className="text-xs font-bold tracking-widest uppercase">/ Project {project.id}</span>
                    <span className="text-[10px] opacity-70">VIEW CASE</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Skills */}
          <section id="skills" className="min-h-[50vh] pt-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
            >
              <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-16">/ {content.navigation.skills}</h3>
              <div className="flex flex-wrap gap-6">
                {['React', 'TypeScript', 'Laravel', 'Express', 'SQL', 'GCP', 'Node.js', 'PostgreSQL', 'Tailwind', 'Docker', 'Git'].map((skill, idx) => (
                  <motion.span 
                    key={skill} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="px-8 py-4 border-4 text-lg font-bold hover:text-white transition-all cursor-default"
                    style={{ 
                      borderColor: 'var(--theme-color)',
                    }}
                    whileHover={{ 
                      backgroundColor: 'var(--theme-color)',
                      color: '#ffffff'
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Contact */}
          <section id="contact" className="min-h-screen flex flex-col justify-center border-t-8 pt-24 pb-48" style={{ borderColor: 'var(--theme-color)' }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
            >
              <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-16">/ {content.navigation.contact}</h3>
              <div className="space-y-8">
                <a 
                  href="mailto:hello@irsyad.dev"
                  className="text-5xl md:text-8xl font-black block hover:line-through transition-all break-all md:break-normal"
                >
                  hello@irsyad.dev
                </a>
                <div className="flex flex-wrap gap-12 pt-16 font-black text-xl md:text-2xl uppercase tracking-tighter">
                  <a href="#" className="hover:line-through">LinkedIn</a>
                  <a href="#" className="hover:line-through">GitHub</a>
                  <a href="#" className="hover:line-through">Twitter</a>
                  <a href="#" className="hover:line-through">Instagram</a>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
    </div>
  );
}
