"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons";
import VisitorCounter from "./VisitorCounter";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const watermarkRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!watermarkRef.current) return;
    const rect = watermarkRef.current.getBoundingClientRect();
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const socialLinks = [
    { href: "https://github.com/alokydv9045", label: "GitHub", icon: GithubIcon },
    { href: "https://www.linkedin.com/in/alok-yadav-906920292/", label: "LinkedIn", icon: LinkedinIcon },
    { href: "https://twitter.com/alokyadav", label: "Twitter", icon: TwitterIcon },
    { href: "mailto:ay381891@gmail.com", label: "Email", icon: Mail, external: false },
  ];

  return (
    <footer className="w-full border-t border-zinc-800 bg-zinc-950 relative z-20 mt-auto overflow-hidden">
      {/* Subtle Amber Top Shimmer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="inline-flex items-center hover:opacity-90 transition-opacity">
              <Image
                src="/Alok Developer Logo with Code Braces.png"
                alt="Alok Yadav Logo"
                width={220}
                height={56}
                className="h-12 sm:h-14 w-auto object-contain"
                style={{ width: "auto" }}
              />
            </Link>
            <p className="text-zinc-400 text-sm">
              Building intelligent software solutions.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ href, label, icon: Icon, external = true }) => (
              <Tooltip key={label}>
                <TooltipTrigger
                  render={
                    <Link
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={label}
                      className={buttonVariants({ variant: "outline", size: "icon", className: "rounded-full border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-amber-500 hover:border-amber-500/50" })}
                    >
                      <Icon className="w-4 h-4" />
                    </Link>
                  }
                />
                <TooltipContent>{label}</TooltipContent>
              </Tooltip>
            ))}
            <VisitorCounter />
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label="Back to top"
                    className={buttonVariants({
                      variant: "outline",
                      size: "icon",
                      className: "rounded-full border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-amber-500 hover:border-amber-500/50",
                    })}
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                }
              />
              <TooltipContent>Back to top</TooltipContent>
            </Tooltip>
          </div>
        </div>

        <Separator className="my-8 bg-zinc-800" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© {currentYear} Alok Yadav. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/about" className="hover:text-zinc-200 transition-colors">About</Link>
            <Link href="/projects" className="hover:text-zinc-200 transition-colors">Projects</Link>
            <Link href="/events" className="hover:text-zinc-200 transition-colors">Events</Link>
            <Link href="/skills" className="hover:text-zinc-200 transition-colors">Skills</Link>
            <Link href="/education" className="hover:text-zinc-200 transition-colors">Education</Link>
            <Link href="/experience" className="hover:text-zinc-200 transition-colors">Experience</Link>
            <Link href="/contact" className="hover:text-zinc-200 transition-colors">Contact</Link>
          </div>
        </div>

        {/* Editorial Brand Watermark with Cursor Spotlight Hover */}
        <div
          ref={watermarkRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative mt-12 pt-4 text-center select-none overflow-hidden cursor-default"
        >
          <p className="text-[13vw] sm:text-[11vw] lg:text-[9.5rem] leading-[0.85] font-extrabold tracking-tighter text-zinc-900/90 font-heading uppercase whitespace-nowrap">
            ALOK YADAV
          </p>
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 pt-4 text-[13vw] sm:text-[11vw] lg:text-[9.5rem] leading-[0.85] font-extrabold tracking-tighter font-heading uppercase whitespace-nowrap bg-clip-text text-transparent transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              backgroundImage: `radial-gradient(240px circle at ${cursor.x}px ${cursor.y}px, #f59e0b, #d97706 40%, transparent 75%)`,
            }}
          >
            ALOK YADAV
          </p>
        </div>
      </div>
    </footer>
  );
}
