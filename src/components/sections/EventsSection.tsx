"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { events, EventItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealContent } from "@/components/ui/RevealContent";
import EventCard from "@/components/sections/EventCard";
import EventGalleryModal from "@/components/sections/EventGalleryModal";

export default function EventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenGallery = (event: EventItem) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  return (
    <section id="events" aria-label="Hackathons and Tech Events" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <SectionHeader
        eyebrow="Community & Competitions"
        title="Hackathons & Tech Events"
        highlight="Tech Events"
        description="Major hackathons, technical conferences, developer meetups, and engineering challenges I've participated in."
        as="h1"
      />

      {/* Editorial Quote */}
      <blockquote className="max-w-2xl mx-auto mb-12 px-6 py-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center gap-3 text-center">
        <Quote className="w-4 h-4 text-amber-500 shrink-0 rotate-180" />
        <p className="text-sm md:text-base text-zinc-300 italic">
          &ldquo;Innovation distinguishes between a leader and a follower.&rdquo;
          <span className="ml-2 font-mono text-amber-500 not-italic font-medium">— Steve Jobs</span>
        </p>
      </blockquote>

      {events.length === 0 ? (
        <div className="text-center py-16 surface-card">
          <p className="text-lg text-zinc-400">No events added yet.</p>
        </div>
      ) : (
        <RevealContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onOpenGallery={handleOpenGallery}
            />
          ))}
        </RevealContent>
      )}

      <EventGalleryModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
