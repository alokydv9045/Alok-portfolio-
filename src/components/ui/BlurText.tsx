"use client";

import { motion } from "framer-motion";

interface BlurTextProps {
  text: string;
  highlight?: string;
  className?: string;
  delay?: number;
}

export function BlurText({
  text,
  highlight,
  className = "",
  delay = 0,
}: BlurTextProps) {
  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => {
        const isHighlighted = highlight && highlight.split(" ").includes(word);
        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              delay: delay + idx * 0.06,
              ease: "easeOut",
            }}
            className={isHighlighted ? "text-amber-500" : undefined}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}
