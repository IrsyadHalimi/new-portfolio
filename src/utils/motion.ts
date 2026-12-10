import type { Transition, Variants } from 'motion/react';

export const VIEWPORT_DEFAULT = { once: false, amount: 0.2 } as const;
export const VIEWPORT_HEADING = { once: false, amount: 0.4 } as const;
export const VIEWPORT_SUBTLE = { once: false, amount: 0.1 } as const;

export const REVEAL_TRANSITION: Transition = { duration: 0.8 };

export const ROTATE_REVEAL_VARIANTS: Variants = {
  hidden: { opacity: 0, rotateX: 45 },
  visible: { opacity: 1, rotateX: 0 },
};

export const SCALE_REVEAL_VARIANTS: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const PHOTO_REVEAL_VARIANTS: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

export const FADE_UP_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const FADE_LEFT_VARIANTS: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};
