import { experiences } from "@/data/portfolio";
import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealContent } from "@/components/ui/RevealContent";
import { TracingBeam } from "@/components/ui/TracingBeam";

export default function ExperienceSection() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <SectionHeader
        eyebrow="Career"
        title="My Experience"
        highlight="Experience"
        description="My professional journey, engineering roles, and startup building."
        as="h1"
      />

      {experiences.length === 0 ? (
        <div className="text-center py-16 surface-card">
          <p className="text-lg text-zinc-400">No experience added yet.</p>
        </div>
      ) : (
        <TracingBeam>
          <RevealContent className="space-y-6 relative before:md:hidden before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-px before:bg-zinc-800">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 bg-zinc-950 text-amber-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase className="w-4 h-4" />
              </div>
              <Card className="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                    <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs">
                      <Calendar className="w-3 h-3 mr-1.5" />
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </Badge>
                    {exp.type && (
                      <Badge variant="secondary" className="bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs">
                        {exp.type}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-zinc-50 text-lg font-semibold">{exp.role}</CardTitle>
                  <p className="text-zinc-400 text-sm font-medium">{exp.company}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
          </RevealContent>
        </TracingBeam>
      )}
    </section>
  );
}
