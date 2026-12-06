"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Images,
  Brain,
  Building2,
  Code2,
  BarChart3,
  Trophy,
  Users,
  Flag,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { EventItem } from "@/data/portfolio";

interface EventCardProps {
  event: EventItem;
  onOpenGallery: (event: EventItem) => void;
}

const getFocusIcon = (iconType: EventItem["focusIcon"]) => {
  switch (iconType) {
    case "brain":
      return { Icon: Brain, color: "text-amber-400" };
    case "city":
      return { Icon: Building2, color: "text-amber-400" };
    case "code":
      return { Icon: Code2, color: "text-amber-400" };
    case "chart":
      return { Icon: BarChart3, color: "text-amber-400" };
    case "trophy":
      return { Icon: Trophy, color: "text-amber-400" };
    case "users":
      return { Icon: Users, color: "text-amber-400" };
    case "flag":
      return { Icon: Flag, color: "text-amber-400" };
    default:
      return { Icon: Trophy, color: "text-amber-400" };
  }
};

export default function EventCard({ event, onOpenGallery }: EventCardProps) {
  const [imageError, setImageError] = useState(false);
  const { Icon: FocusIcon, color: focusColor } = getFocusIcon(event.focusIcon);
  const imageCount = event.images && event.images.length > 0 ? event.images.length : 1;
  const coverSrc = event.coverImage || event.images?.[0] || "";

  return (
    <SpotlightCard
      onClick={() => onOpenGallery(event)}
      className="group h-full cursor-pointer"
    >
      {/* Cover Media */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-zinc-800">
        {coverSrc && !imageError ? (
          <Image
            src={coverSrc}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            unoptimized
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-zinc-950">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-2">
              <FocusIcon className={`w-6 h-6 ${focusColor}`} />
            </div>
            <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider text-center">
              {event.focus}
            </p>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <Badge variant="secondary" className="bg-zinc-950/85 text-zinc-100 border border-zinc-800 backdrop-blur-sm text-xs">
            {event.category}
          </Badge>

          <Badge variant="secondary" className="bg-zinc-950/85 text-amber-400 border border-zinc-800 backdrop-blur-sm font-mono text-xs flex items-center gap-1.5">
            <Images className="w-3 h-3" />
            <span>{imageCount}</span>
          </Badge>
        </div>
      </div>

      {/* Header & Description */}
      <CardHeader className="p-5 pb-2 space-y-1.5">
        <CardTitle className="text-zinc-50 text-lg font-semibold group-hover:text-amber-500 transition-colors line-clamp-1">
          {event.title}
        </CardTitle>
        <CardDescription className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
          {event.description}
        </CardDescription>
      </CardHeader>

      {/* Metadata Strip */}
      <CardContent className="px-5 pb-5 pt-2 mt-auto">
        <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-medium pt-3 border-t border-zinc-800/80">
          <div className="flex items-center gap-1.5 text-amber-500 font-mono tabular-nums">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>{event.year}</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-400">
            <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span className="truncate max-w-[140px]">{event.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-300">
            <FocusIcon className={`w-3.5 h-3.5 ${focusColor} shrink-0`} />
            <span className="truncate max-w-[130px]">{event.focus}</span>
          </div>
        </div>
      </CardContent>
    </SpotlightCard>
  );
}
