import { educations } from "@/data/portfolio";
import { GraduationCap, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealContent } from "@/components/ui/RevealContent";
import { TracingBeam } from "@/components/ui/TracingBeam";

export default function EducationSection() {
  return (
    <section id="education" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <SectionHeader
        eyebrow="Academics"
        title="My Education"
        highlight="Education"
        description="My academic journey and foundational qualifications."
        as="h1"
      />

      {educations.length === 0 ? (
        <div className="text-center py-16 surface-card">
          <p className="text-lg text-zinc-400">No education added yet.</p>
        </div>
      ) : (
        <TracingBeam>
          <RevealContent className="space-y-6 relative before:md:hidden before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-px before:bg-zinc-800">
          {educations.map((edu) => (
            <div key={edu.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 bg-zinc-950 text-amber-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <GraduationCap className="w-4 h-4" />
              </div>
              <Card className="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs">
                      <Calendar className="w-3 h-3 mr-1.5" />
                      {edu.startDate} – {edu.endDate || "Present"}
                    </Badge>
                  </div>
                  <CardTitle className="text-zinc-50 text-lg font-semibold">{edu.degree}</CardTitle>
                  <p className="text-zinc-400 text-sm font-medium">{edu.institution}</p>
                </CardHeader>
                <CardContent>
                  {edu.grade && (
                    <p className="text-amber-500 font-medium mb-1.5 text-xs font-mono">Grade: {edu.grade}</p>
                  )}
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    {edu.description}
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
