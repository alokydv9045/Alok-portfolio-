import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventsSection from "@/components/sections/EventsSection";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Hackathons & Tech Events",
  description:
    "Explore Alok Yadav's participation in premier hackathons, tech conferences, developer meetups, and innovation challenges including Smart India Hackathon, AI Day Lucknow, and Smart Cities Expo.",
  keywords: [
    "Alok Yadav hackathons",
    "Alok Yadav events",
    "Smart India Hackathon",
    "AI Day Lucknow",
    "Smart Cities Expo",
    "Inverthon",
    "DAV Day Hackathon",
    "Builder Space IIIT Delhi"
  ],
  alternates: { canonical: "https://alokyadav.me/events" },
  openGraph: {
    title: "Hackathons & Tech Events | Alok Yadav",
    description:
      "Explore hackathons, developer meetups, and tech expos attended by Full Stack Developer Alok Yadav.",
    url: "https://alokyadav.me/events",
    images: [{ url: "https://alokyadav.me/alok-2.jpeg", width: 1200, height: 630, alt: "Alok Yadav Events" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hackathons & Tech Events | Alok Yadav",
    description: "Major hackathons, conferences, and developer meetups attended by Alok Yadav.",
    images: ["https://alokyadav.me/alok-2.jpeg"],
  },
};

export default function EventsPage() {
  return (
    <>
      <ScrollProgressBar />
      <main className="min-h-screen relative pb-20">
        <Navbar />
        <EventsSection />
      </main>
      <Footer />
    </>
  );
}
