import { Backdrop } from './components/Backdrop';
import { Header } from './components/Header';
import { useReveal } from './hooks/useReveal';
import { LanguageProvider } from './i18n/LanguageContext';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  useReveal();

  return (
    <LanguageProvider>
      <Backdrop />
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer className="footer">
        <div className="frame">© {Math.max(2027, new Date().getFullYear())} Irsyad Halimi</div>
      </footer>
    </LanguageProvider>
  );
}
