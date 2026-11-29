export const enterCard = (index = 0) => ({
  initial: { opacity: 0, y: 8, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: {
    duration: 0.25,
    delay: Math.min(0.04 + index * 0.02, 0.2), // Max delay 0.2s
    ease: [0.4, 0, 0.2, 1],
  },
});
