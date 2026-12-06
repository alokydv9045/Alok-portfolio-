"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatsCounterProps {
  value: string;
  className?: string;
}

export function StatsCounter({ value, className = "" }: StatsCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const hasMatch = Boolean(match);
  const rawNum = match ? match[1] : "0";
  const decimals = rawNum.includes(".") ? rawNum.split(".")[1].length : 0;
  const target = match ? parseFloat(rawNum) : 0;
  const suffix = match ? match[2] : value;

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || !hasMatch) return;

    let frameId: number;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.round(current));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, hasMatch, decimals]);

  if (!hasMatch) {
    return <span ref={ref} className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {decimals > 0 ? count.toFixed(decimals) : count}
      {suffix}
    </span>
  );
}
