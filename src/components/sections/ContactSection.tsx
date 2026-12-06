import { Mail, MapPin } from "lucide-react";
import { LinkedinIcon } from "@/components/icons";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealContent } from "@/components/ui/RevealContent";

export default function ContactSection() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <SectionHeader
        eyebrow="Contact"
        title="Get in Touch"
        highlight="Touch"
        description="Have a project in mind or looking to collaborate? I'd love to hear from you."
        as="h1"
      />

      <RevealContent className="grid md:grid-cols-3 gap-6">
        <a href="mailto:alokyadav83956@gmail.com" className="block group">
          <Card className="bg-zinc-900/60 border-zinc-800 group-hover:border-amber-500/40 transition-colors text-center h-full cursor-pointer">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-500 mx-auto mb-5 group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-50 mb-1.5">Email</h3>
              <p className="text-sm text-zinc-400 group-hover:text-amber-500 transition-colors break-all">
                alokyadav83956@gmail.com
              </p>
            </CardContent>
          </Card>
        </a>

        <a href="https://maps.google.com/?q=Bareilly,+Uttar+Pradesh,+India" target="_blank" rel="noopener noreferrer" className="block group">
          <Card className="bg-zinc-900/60 border-zinc-800 group-hover:border-amber-500/40 transition-colors text-center h-full cursor-pointer">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-500 mx-auto mb-5 group-hover:scale-105 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-50 mb-1.5">Location</h3>
              <p className="text-sm text-zinc-400 group-hover:text-amber-500 transition-colors">
                Bareilly, Uttar Pradesh, India
              </p>
            </CardContent>
          </Card>
        </a>

        <a href="https://www.linkedin.com/in/alok-yadav-906920292/" target="_blank" rel="noopener noreferrer" className="block group">
          <Card className="bg-zinc-900/60 border-zinc-800 group-hover:border-amber-500/40 transition-colors text-center h-full cursor-pointer">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-500 mx-auto mb-5 group-hover:scale-105 transition-transform">
                <LinkedinIcon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-50 mb-1.5">LinkedIn</h3>
              <p className="text-sm text-zinc-400 group-hover:text-amber-500 transition-colors">
                Connect with me
              </p>
            </CardContent>
          </Card>
        </a>
      </RevealContent>
    </section>
  );
}
