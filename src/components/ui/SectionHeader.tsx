"use client";

import { motion } from "framer-motion";
import { BlurText } from "@/components/ui/BlurText";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  as = "h2",
}: SectionHeaderProps) {
  const HeadingTag = as;

  return (
    <div
      className={`space-y-3 mb-12 ${
        align === "center" ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl"
      }`}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-xs font-mono uppercase tracking-widest text-amber-500 font-medium"
        >
          {eyebrow}
        </motion.p>
      )}
      <HeadingTag className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-50 tracking-tight">
        <BlurText text={title} highlight={highlight} />
      </HeadingTag>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="text-base sm:text-lg text-zinc-400 leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
