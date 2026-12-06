import { achievements } from "@/data/portfolio";
import { Award, Calendar, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealContent } from "@/components/ui/RevealContent";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <SectionHeader
        eyebrow="Recognition"
        title="My Achievements"
        highlight="Achievements"
        description="Certifications, awards, and technical milestones."
        as="h1"
      />

      {achievements.length === 0 ? (
        <div className="text-center py-16 surface-card">
          <p className="text-lg text-zinc-400">No achievements added yet.</p>
        </div>
      ) : (
        <RevealContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <SpotlightCard key={achievement.id} className="group h-full">
              <CardHeader className="p-6 pb-3 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-500 group-hover:bg-amber-500/15 group-hover:border-amber-500/40 transition-colors">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-zinc-500 tabular-nums">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <Badge variant="outline" className="border-zinc-800 bg-zinc-950/70 text-amber-400 font-mono text-xs tabular-nums">
                    <Calendar className="w-3 h-3 mr-1.5" />
                    {achievement.date}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <CardTitle className="text-zinc-50 text-lg font-semibold leading-snug group-hover:text-amber-500 transition-colors">
                    {achievement.title}
                  </CardTitle>
                  {achievement.issuer && (
                    <p className="text-zinc-400 font-medium text-xs">
                      Issued by <span className="text-zinc-200">{achievement.issuer}</span>
                    </p>
                  )}
                </div>
              </CardHeader>

              <CardContent className="px-6 pb-5 flex-1">
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </CardContent>

              {achievement.link && (
                <CardFooter className="px-6 py-3.5 border-t border-zinc-800/80 mt-auto bg-zinc-950/30">
                  <Link
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      variant: "ghost",
                      size: "sm",
                      className: "w-full justify-between text-zinc-300 hover:text-amber-500 hover:bg-amber-500/5 px-2",
                    })}
                  >
                    <span>View Credential</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </CardFooter>
              )}
            </SpotlightCard>
          ))}
        </RevealContent>
      )}
    </section>
  );
}
