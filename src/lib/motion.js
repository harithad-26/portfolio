export const EASE = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const fadeUpScale = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
};

export const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export const heroItem = fadeUp;

export const viewportOnce = { once: true, amount: 0.15 };
