import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const useParallax = (options = {}) => {
  const { offset = 50, direction = "up" } = options;
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "up" ? [offset, -offset] : [-offset, offset]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.3, 1, 1, 0.3]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.95, 1, 0.95]
  );

  return { ref, y, opacity, scale, scrollYProgress };
};

export const useParallaxLayer = (scrollYProgress, speed = 1) => {
  return useTransform(
    scrollYProgress,
    [0, 1],
    [100 * speed, -100 * speed]
  );
};

