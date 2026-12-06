import { profileInfo } from "@/data/portfolio";
import Image from "next/image";
import LeetCodeCard from "@/components/LeetCodeCard";
import GithubCalendarCard from "@/components/GithubCalendarCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSection() {
  const profile = profileInfo;

  return (
    <section id="about" aria-label="About Alok Yadav" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <div className="grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7 space-y-5">
          <SectionHeader
            eyebrow="Background"
            title="About Me"
            highlight="Me"
            align="left"
          />
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            {profile?.bio || "I build scalable web applications, intelligent software systems, and real-world digital products that solve meaningful problems."}
          </p>
        </div>

        <div className="md:col-span-5 flex justify-center">
          <Card className="relative h-[320px] w-full max-w-[320px] overflow-hidden border-zinc-800 bg-zinc-900">
            <Image
              src="/alok-2.jpeg"
              alt="Alok Yadav - Full Stack Developer and Startup Builder from Bareilly, India"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
            <CardContent className="absolute bottom-4 left-4 right-4 p-0 text-center">
              <p className="text-lg font-bold text-zinc-50">{profile?.name || "Alok Yadav"}</p>
              <p className="text-amber-500 text-sm font-medium">{profile?.titles?.[0] || "Full Stack Developer"}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Coding Activity */}
      <div className="mt-14 max-w-4xl mx-auto grid lg:grid-cols-2 gap-5 min-w-0 w-full">
        <div className="flex flex-col h-full min-w-0 w-full space-y-4">
          <h3 className="text-xl font-bold text-zinc-50 tracking-tight">
            Problem Solving &amp; <span className="text-amber-500">DSA</span>
          </h3>
          <SpotlightCard className="flex-grow min-w-0 w-full p-1">
            <LeetCodeCard username="alokyadav9045" />
          </SpotlightCard>
        </div>
        <div className="flex flex-col h-full min-w-0 w-full space-y-4">
          <h3 className="text-xl font-bold text-zinc-50 tracking-tight">
            Open Source &amp; <span className="text-amber-500">GitHub</span>
          </h3>
          <SpotlightCard className="flex-grow min-w-0 w-full p-1">
            <GithubCalendarCard username="alokydv9045" />
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
