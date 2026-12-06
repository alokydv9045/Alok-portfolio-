"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { BackgroundGradient } from "@/components/ui/background-gradient";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(245, 158, 11, 0.12)",
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const isFullHeight = className.includes("h-full");

  return (
    <BackgroundGradient
      containerClassName={isFullHeight ? "h-full" : undefined}
      className={isFullHeight ? "h-full" : undefined}
    >
      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setOpacity(1)}
        onMouseLeave={() => setOpacity(0)}
        className={cn(
          "relative overflow-hidden rounded-[21px] bg-zinc-900 h-full flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-0.5",
          className
        )}
        {...props}
      >
        {/* Cursor-following radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
          style={{
            opacity,
            background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 65%)`,
          }}
        />

        <div className="relative z-10 h-full flex flex-col">{children}</div>
      </div>
    </BackgroundGradient>
  );
}
