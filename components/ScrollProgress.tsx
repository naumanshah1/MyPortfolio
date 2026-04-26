"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[120] h-[2px] w-full origin-left bg-white/5"
      style={{ opacity }}
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-300"
        style={{ scaleX }}
      />
    </motion.div>
  );
}
