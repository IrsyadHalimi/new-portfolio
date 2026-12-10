import { memo, useMemo } from 'react';
import { motion } from 'motion/react';
import { Typewriter } from 'react-simple-typewriter';
import { PROFILE_IMAGE } from '../../data/portfolio';
import type { HeroContent, Language } from '../../types/portfolio';
import { FADE_UP_VARIANTS, PHOTO_REVEAL_VARIANTS } from '../../utils/motion';

interface HeroSectionProps {
  lang: Language;
  hero: HeroContent;
}

export const HeroSection = memo(function HeroSection({
  lang,
  hero,
}: HeroSectionProps) {
  const typewriterWords = useMemo(
    () => [hero.greeting, hero.role],
    [hero.greeting, hero.role],
  );

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row md:items-center justify-center mt-24 md:mt-0"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={PHOTO_REVEAL_VARIANTS}
        transition={{ duration: 0.5 }}
        className="relative w-48 h-50 md:w-56 md:h-70 shrink-0 overflow-hidden bg-transparent group"
      >
        <div
          className="absolute inset-0 z-10 mix-blend-color pointer-events-none opacity-80 group-hover:opacity-40 transition-opacity duration-300"
          style={{ backgroundColor: 'var(--theme-color)' }}
          aria-hidden="true"
        />

        <img
          src={PROFILE_IMAGE.src}
          alt={PROFILE_IMAGE.alt}
          loading="eager"
          fetchPriority="high"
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
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-4xl font-bold tracking-tighter mb-3 md:mb-8 mt-5 md:mt-0 ml-0 md:ml-5"
        >
          <Typewriter
            key={lang}
            words={typewriterWords}
            loop
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={60}
            delaySpeed={1500}
          />
        </motion.h1>

        <motion.p
          variants={FADE_UP_VARIANTS}
          className="text-xs md:text-base opacity-80 max-w-2xl leading-relaxed ml-0 md:ml-5"
        >
          {hero.description}
        </motion.p>
      </motion.div>
    </section>
  );
});
