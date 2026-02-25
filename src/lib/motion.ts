export const FADE_IN = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
};

export const STAGGER_CHILDREN = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};
