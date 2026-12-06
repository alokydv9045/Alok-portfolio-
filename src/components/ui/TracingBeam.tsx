"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export function TracingBeam({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
  });

  const scaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className={cn("relative w-full max-w-4xl mx-auto", className)}>
      {/* Left/Center Tracing Beam Track */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-zinc-800 pointer-events-none">
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="w-full h-full bg-gradient-to-b from-amber-500 via-amber-400 to-amber-500/20"
        />
      </div>
      {children}
    </div>
  );
}
