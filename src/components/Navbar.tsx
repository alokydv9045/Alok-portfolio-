'use client';

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-3 pointer-events-none">
      <nav
        aria-label="Main navigation"
        className="pointer-events-auto max-w-6xl mx-auto h-16 px-4 sm:px-5 rounded-2xl border border-zinc-800/90 bg-zinc-950/85 backdrop-blur-xl shadow-lg shadow-black/25 flex items-center justify-between gap-4"
      >
        {/* Left: Brand Logo + Status Badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center group">
            <Image
              src="/Alok Developer Logo with Code Braces.png"
              alt="Alok Yadav Logo"
              width={220}
              height={56}
              className="h-11 sm:h-12 w-auto object-contain"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          <Badge
            variant="outline"
            className="hidden md:inline-flex border-amber-500/30 bg-amber-500/10 text-amber-400 text-[11px] font-mono px-2.5 py-0.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5 animate-pulse" />
            Available
          </Badge>
        </div>

        {/* Right: Quick Socials + Separator + CTA */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Link
                    href="https://github.com/alokydv9045"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className={buttonVariants({
                      variant: "ghost",
                      size: "icon-sm",
                      className: "rounded-full text-zinc-400 hover:text-zinc-50 hover:bg-zinc-900",
                    })}
                  >
                    <GithubIcon className="w-4 h-4" />
                  </Link>
                }
              />
              <TooltipContent>GitHub</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Link
                    href="https://www.linkedin.com/in/alok-yadav-906920292/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className={buttonVariants({
                      variant: "ghost",
                      size: "icon-sm",
                      className: "rounded-full text-zinc-400 hover:text-amber-500 hover:bg-zinc-900",
                    })}
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </Link>
                }
              />
              <TooltipContent>LinkedIn</TooltipContent>
            </Tooltip>
          </div>

          <Separator orientation="vertical" className="hidden sm:block h-5 bg-zinc-800 mx-1" />

          <Link
            href="/contact"
            className={buttonVariants({
              size: "sm",
              className: "rounded-full bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold px-4 sm:px-5 gap-1.5",
            })}
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
