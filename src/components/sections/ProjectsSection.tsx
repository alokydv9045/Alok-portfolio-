import { projects } from "@/data/portfolio";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, GitBranch, ArrowUpRight, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealContent } from "@/components/ui/RevealContent";

export default function ProjectsSection() {
  const sortedProjects = [...projects].sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <SectionHeader
        eyebrow="Work"
        title="Featured Projects"
        highlight="Projects"
        description="A selection of my recent work in web development, SaaS platforms, and intelligent software systems."
        as="h1"
      />

      {sortedProjects.length === 0 ? (
        <div className="text-center py-16 surface-card">
          <p className="text-lg text-zinc-400">No projects added yet.</p>
        </div>
      ) : (
        <RevealContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project, index) => (
            <SpotlightCard key={project.id} className="group h-full">
              {project.imageUrl && (
                <Link
                  href={`/projects/${project.id}`}
                  className="relative w-full aspect-video overflow-hidden block bg-zinc-950 border-b border-zinc-800"
                >
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                    <span className="px-2 py-0.5 rounded-md bg-zinc-950/85 border border-zinc-800 text-[11px] font-mono text-zinc-400 tabular-nums backdrop-blur-sm">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    {project.featured && (
                      <Badge variant="outline" className="bg-zinc-950/85 border-amber-500/30 text-amber-400 text-[11px] backdrop-blur-sm">
                        <Star className="w-3 h-3 mr-1 fill-amber-400" />
                        Featured
                      </Badge>
                    )}
                  </div>
                </Link>
              )}

              <CardHeader className="p-5 pb-2 space-y-1.5">
                <Link href={`/projects/${project.id}`} className="flex items-center justify-between gap-2 group/title">
                  <CardTitle className="text-zinc-50 text-lg font-semibold group-hover/title:text-amber-500 transition-colors line-clamp-1">
                    {project.title}
                  </CardTitle>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover/title:text-amber-500 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all shrink-0" />
                </Link>
                <CardDescription className="text-zinc-400 line-clamp-2 text-sm leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="px-5 py-3 flex-1">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-zinc-950/70 text-zinc-300 border border-zinc-800 text-xs font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 4 && (
                    <Badge variant="outline" className="border-zinc-800 text-zinc-500 text-xs font-mono">
                      +{project.techStack.length - 4}
                    </Badge>
                  )}
                </div>
              </CardContent>

              <CardFooter className="px-5 py-3 border-t border-zinc-800/80 mt-auto bg-zinc-950/30 flex items-center justify-between gap-2">
                <Link
                  href={`/projects/${project.id}`}
                  className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                    className: "text-zinc-300 hover:text-amber-500 px-2 text-xs",
                  })}
                >
                  Case Study <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </Link>
                <div className="flex items-center gap-1">
                  {project.liveLink && (
                    <Link
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className={buttonVariants({ variant: "ghost", size: "icon-sm", className: "text-zinc-400 hover:text-amber-500" })}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {project.githubLink && (
                    <Link
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code`}
                      className={buttonVariants({ variant: "ghost", size: "icon-sm", className: "text-zinc-400 hover:text-zinc-50" })}
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </CardFooter>
            </SpotlightCard>
          ))}
        </RevealContent>
      )}
    </section>
  );
}
