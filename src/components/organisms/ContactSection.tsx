import { memo } from 'react';
import { motion } from 'motion/react';
import type { ContactLinkItem, SocialLinkItem } from '../../types/portfolio';
import { FADE_LEFT_VARIANTS, VIEWPORT_SUBTLE } from '../../utils/motion';
import { SectionHeading } from '../atoms';
import { SocialLinkIcon } from '../molecules';

interface ContactSectionProps {
  title: string;
  contacts: readonly ContactLinkItem[];
  socials: readonly SocialLinkItem[];
}

export const ContactSection = memo(function ContactSection({
  title,
  contacts,
  socials,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center"
      style={{ borderColor: 'var(--theme-color)' }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_SUBTLE}
        variants={FADE_LEFT_VARIANTS}
      >
        <SectionHeading title={title} animated={false} />

        <div className="md:space-y-8">
          <div className="flex flex-col md:flex-wrap gap-3 font-black text-base md:text-2xl tracking-tighter">
            {contacts.map((contact) => (
              <a
                key={contact.id}
                href={contact.href}
                target={contact.external ? '_blank' : undefined}
                rel={contact.external ? 'noopener noreferrer' : undefined}
                className="text-base md:text-2xl font-black block hover:underline transition-all break-all md:break-normal"
              >
                {contact.label}
              </a>
            ))}

            <div className="flex gap-5 items-center pt-2">
              {socials.map((social) => (
                <SocialLinkIcon key={social.id} social={social} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
});
