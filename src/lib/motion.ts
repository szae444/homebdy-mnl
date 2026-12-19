import type { Variants } from 'framer-motion';

export const ARCHITECTURAL_EASE: [number, number, number, number] = [
  0.19, 1, 0.22, 1,
];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const maskedReveal: Variants = {
  hidden: {
    y: '105%',
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.72,
      delay,
      ease: ARCHITECTURAL_EASE,
    },
  }),
};

export const fadeUp: Variants = {
  hidden: {
    y: 20,
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.65,
      delay,
      ease: ARCHITECTURAL_EASE,
    },
  }),
};

export const hairlineDraw: Variants = {
  hidden: {
    scaleX: 0,
  },
  visible: (delay = 0) => ({
    scaleX: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: ARCHITECTURAL_EASE,
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
};

export const staggerItem: Variants = {
  hidden: {
    y: 18,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.58,
      ease: ARCHITECTURAL_EASE,
    },
  },
};
