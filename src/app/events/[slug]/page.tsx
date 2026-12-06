import { events } from "@/data/portfolio";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Trophy, Images } from "lucide-react";
import { BlurText } from "@/components/ui/BlurText";
import { ArchitecturalGridBg } from "@/components/ui/ArchitecturalGridBg";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return events.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };

  return {
    title: `${event.title} | Hackathons & Events`,
    description: event.description,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-50 selection:bg-amber-500/20 selection:text-amber-200 relative overflow-hidden">
      <ScrollProgressBar />
      <ArchitecturalGridBg />
      <Navbar />

      <main className="pt-14 pb-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Back Button */}
          <Link
            href="/events"
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: "text-zinc-400 hover:text-amber-500 px-0 group",
            })}
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Events
          </Link>

          {/* Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs">
                {event.category}
              </Badge>
              <Badge variant="outline" className="border-zinc-800 bg-zinc-900 text-zinc-300 font-mono text-xs">
                <Calendar className="w-3 h-3 mr-1.5 text-amber-500" />
                {event.year}
              </Badge>
              <Badge variant="outline" className="border-zinc-800 bg-zinc-900 text-zinc-300 text-xs">
                <MapPin className="w-3 h-3 mr-1.5 text-zinc-400" />
                {event.location}
              </Badge>
              <Badge variant="outline" className="border-zinc-800 bg-zinc-900 text-zinc-300 text-xs">
                <Trophy className="w-3 h-3 mr-1.5 text-amber-500" />
                {event.focus}
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-50">
              <BlurText text={event.title} />
            </h1>
          </div>

          {/* Overview Card */}
          <SpotlightCard className="p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-bold text-zinc-50 flex items-center gap-3">
              <span className="w-6 h-1 bg-amber-500 rounded-full" />
              Event Overview
            </h2>
            <Separator className="bg-zinc-800/80" />
            <p className="text-zinc-300 leading-relaxed text-base sm:text-lg">
              {event.description}
            </p>
          </SpotlightCard>

          {/* Gallery Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-200 font-semibold text-lg">
              <Images className="w-5 h-5 text-amber-500" />
              <span>Event Gallery ({event.images.length} Photos)</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {event.images.map((img, idx) => (
                <SpotlightCard key={idx} className="p-0 overflow-hidden">
                  <div className="relative w-full aspect-[16/10] bg-zinc-950">
                    <Image
                      src={img}
                      alt={`${event.title} photo ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
