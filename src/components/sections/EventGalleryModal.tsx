"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Calendar, MapPin, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { EventItem } from "@/data/portfolio";

interface EventGalleryModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export default function EventGalleryModal({
  event,
  isOpen,
  onClose,
  initialIndex = 0,
}: EventGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [imageError, setImageError] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setImageError({});
  }, [event, initialIndex]);

  const images =
    event?.images && event.images.length > 0
      ? event.images
      : event?.coverImage
      ? [event.coverImage]
      : [];

  const handlePrev = useCallback(() => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handlePrev, handleNext]);

  if (!event) return null;

  const currentImage = images[currentIndex];
  const hasError = imageError[currentIndex];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl w-[95vw] bg-zinc-950 border-zinc-800 text-zinc-50 p-0 overflow-hidden gap-0">
        <DialogHeader className="p-4 sm:p-6 border-b border-zinc-800">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs">
              {event.category}
            </Badge>
            <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-amber-500" /> {event.year}
            </span>
            <span className="text-xs text-zinc-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {event.location}
            </span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-zinc-50">
            {event.title}
          </DialogTitle>
          <DialogDescription className="text-zinc-400 text-sm">
            {event.description}
          </DialogDescription>
        </DialogHeader>

        {/* Main Image Stage */}
        <div className="relative h-[45vh] sm:h-[52vh] bg-zinc-900/80 flex items-center justify-center overflow-hidden">
          {images.length > 0 && currentImage && !hasError ? (
            <Image
              src={currentImage}
              alt={`${event.title} photo ${currentIndex + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 90vw"
              className="object-contain p-2 sm:p-4"
              unoptimized
              onError={() => setImageError((prev) => ({ ...prev, [currentIndex]: true }))}
              priority
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-8 text-zinc-400 space-y-2">
              <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500">
                <ImageIcon className="w-7 h-7" />
              </div>
              <p className="text-sm font-medium text-zinc-300">
                {event.title} — Photo {currentIndex + 1}
              </p>
            </div>
          )}

          {images.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-zinc-950/80 border-zinc-800 text-zinc-100 hover:border-amber-500/50 hover:text-amber-500"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-zinc-950/80 border-zinc-800 text-zinc-100 hover:border-amber-500/50 hover:text-amber-500"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </>
          )}

          {images.length > 0 && (
            <Badge variant="secondary" className="absolute bottom-3 right-3 bg-zinc-950/85 text-amber-400 border border-zinc-800 font-mono text-xs">
              {currentIndex + 1} / {images.length}
            </Badge>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="p-4 border-t border-zinc-800 bg-zinc-950">
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex items-center gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative w-14 h-14 rounded-md overflow-hidden shrink-0 border transition-all ${
                      idx === currentIndex
                        ? "border-amber-500 ring-2 ring-amber-500/30"
                        : "border-zinc-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    {!imageError[idx] ? (
                      <Image
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        fill
                        sizes="56px"
                        className="object-cover"
                        onError={() => setImageError((prev) => ({ ...prev, [idx]: true }))}
                      />
                    ) : (
                      <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-[10px] text-zinc-500 font-mono">
                        #{idx + 1}
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
