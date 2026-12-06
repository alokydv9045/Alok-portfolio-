"use client";

import { useEffect, useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "events", label: "Events" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export function SideScrollNav() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 p-2 rounded-full bg-zinc-950/80 border border-zinc-800/80 backdrop-blur-md"
    >
      {SECTIONS.map(({ id, label }) => {
        const isActive = activeId === id;
        return (
          <Tooltip key={id}>
            <TooltipTrigger
              render={
                <a
                  href={`#${id}`}
                  aria-label={`Jump to ${label}`}
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-2.5 h-2.5 bg-amber-500 ring-4 ring-amber-500/20"
                      : "w-2 h-2 bg-zinc-700 hover:bg-zinc-400"
                  }`}
                />
              }
            />
            <TooltipContent side="left" className="text-xs font-medium">
              {label}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
}
