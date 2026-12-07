'use client';

import { motion } from "framer-motion";
import { ArrowRight, Download, Layout, Code, Zap, Rocket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArchitecturalGridBg } from "@/components/ui/ArchitecturalGridBg";
import { Spotlight } from "@/components/ui/Spotlight";
import { FlipFadeText } from "@/components/ui/FlipFadeText";
import { StatsCounter } from "@/components/ui/StatsCounter";
import { Magnet } from "@/components/ui/Magnet";
import { BlurText } from "@/components/ui/BlurText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProfileInfo, Stat } from "@/data/portfolio";

const statIcons: Record<string, typeof Layout> = {
  Layout,
  Code,
  Zap,
  Rocket,
};

export default function HomeClient({ data }: { data: { profile: ProfileInfo; stats: Stat[] } }) {
  const { profile, stats } = data;

  return (
    <section aria-label="Hero" className="relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
      <ArchitecturalGridBg />
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#f59e0b" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-28 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 order-2 lg:order-1"
          >
            <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs px-3 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse" />
              Available for Full-Stack &amp; Startup Roles
            </Badge>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.1]">
                <BlurText
                  text={`Hi, I'm ${profile.name}`}
                  highlight={profile.name}
                  className="justify-start"
                />
              </h1>
              <p className="text-lg sm:text-xl text-zinc-300 font-medium h-7">
                <FlipFadeText words={profile.titles || ["Full Stack Developer"]} />
              </p>
            </div>

            <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Magnet>
                <Link href="#projects" className={buttonVariants({ size: "lg", className: "bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold rounded-lg" })}>
                  View My Work <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Magnet>
              <Magnet>
                <a
                  href="/Alok_Yadav_Resume.pdf"
                  download="Alok_Yadav_Resume.pdf"
                  className={buttonVariants({ variant: "outline", size: "lg", className: "border-zinc-800 bg-zinc-900/60 text-zinc-100 hover:bg-zinc-800 hover:text-zinc-50 rounded-lg" })}
                >
                  Download Resume <Download className="w-4 h-4 ml-2" />
                </a>
              </Magnet>
            </div>
          </motion.div>

          {/* Right Column - Hero Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
          >
            <SpotlightCard className="w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[340px] group">
              <div className="overflow-hidden">
                <Image
                  src="/alok-namecard.jpeg"
                  alt="Alok Yadav - Tech Associate and Full Stack Developer"
                  width={1135}
                  height={1600}
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="w-full h-auto object-cover block group-hover:scale-[1.03] transition-transform duration-500"
                  priority
                />
              </div>
              <div className="p-4 border-t border-zinc-800 bg-zinc-950/90 flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-zinc-100 text-sm leading-tight">
                    Tech Associate &amp; Full Stack Developer
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Invertis Innovation &amp; Incubation
                  </p>
                </div>
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full shrink-0 animate-pulse" title="Active" />
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <div className="mt-14 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat) => {
            const IconComponent = (stat.icon && statIcons[stat.icon]) || Zap;
            return (
              <Card key={stat.id} className="bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 transition-colors">
                <CardContent className="p-3.5 sm:p-5 flex items-center gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xl sm:text-2xl font-bold text-zinc-50 tabular-nums tracking-tight leading-tight">
                      <StatsCounter value={stat.value} />
                    </p>
                    <p className="text-[10px] sm:text-xs font-medium text-zinc-400 uppercase tracking-wider leading-tight mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
