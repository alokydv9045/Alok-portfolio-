"use client";

import { motion } from "framer-motion";

interface RevealContentProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealContent({
  children,
  delay = 0.1,
  className = "",
}: RevealContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
