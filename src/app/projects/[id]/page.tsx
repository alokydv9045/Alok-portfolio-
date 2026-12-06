import { projects } from "@/data/portfolio";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch, CheckCircle2, ArrowUpRight } from "lucide-react";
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
import Script from "next/script";

const siteUrl = "https://alokyadav.me";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find(p => p.id === id);
  if (!project) return { title: "Project Not Found" };

  const description = project.description.slice(0, 160);
  const image = project.imageUrl || `${siteUrl}/portfolio-screenshot.png`;
  const url = `${siteUrl}/projects/${id}`;

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    keywords: [
      project.title,
      ...project.techStack,
      "Alok Yadav",
      "Full Stack Developer",
      "Portfolio Project",
    ],
    openGraph: {
      title: `${project.title} | Alok Yadav`,
      description,
      url,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Alok Yadav`,
      description,
      images: [image],
    },
  };
}



export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  const projectData = project as any;

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: "WebApplication",
    author: {
      "@type": "Person",
      name: "Alok Yadav",
      url: siteUrl,
    },
    url: project.liveLink || `${siteUrl}/projects/${project.id}`,
    image: project.imageUrl || `${siteUrl}/portfolio-screenshot.png`,
    keywords: project.techStack.join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": `${siteUrl}/projects`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": project.title,
        "item": `${siteUrl}/projects/${project.id}`
      }
    ]
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-50 selection:bg-amber-500/20 selection:text-amber-200 relative overflow-hidden">
      <ScrollProgressBar />
      <ArchitecturalGridBg />
      <Script
        id={`schema-project-${project.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <Script
        id={`schema-breadcrumb-${project.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main className="pt-14 pb-32 px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-10">

          {/* Back Button */}
          <Link
            href="/#projects"
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: "text-zinc-400 hover:text-amber-500 px-0 group",
            })}
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>

          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-50">
              <BlurText text={project.title} />
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-zinc-900 border border-zinc-800 text-amber-400 text-xs sm:text-sm px-3 py-1 font-normal"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          {project.imageUrl && (
            <SpotlightCard className="p-0 overflow-hidden">
              <div className="relative w-full h-[280px] sm:h-[420px] md:h-[480px] overflow-hidden bg-zinc-950 group">
                <Image
                  src={project.imageUrl}
                  alt={`${project.title} - Built by Alok Yadav`}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
              </div>
            </SpotlightCard>
          )}

          {/* Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8 pt-2">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              <SpotlightCard className="p-6 sm:p-8 space-y-4 h-auto">
                <h2 className="text-2xl font-bold text-zinc-50 flex items-center gap-3">
                  <span className="w-6 h-1 bg-amber-500 rounded-full" />
                  Overview
                </h2>
                <Separator className="bg-zinc-800/80" />
                <div className="text-zinc-300 leading-relaxed text-base sm:text-lg space-y-4">
                  {projectData.detailedOverview ? (
                    <div className="whitespace-pre-line">{projectData.detailedOverview}</div>
                  ) : (
                    <>
                      <p>{project.description}</p>
                      <p>
                        This project was built with a strong focus on scalability, clean architecture, and modern UI/UX principles. It leverages {project.techStack.slice(0, 3).join(", ")} and other cutting-edge technologies to deliver a robust solution. The system is designed to be highly responsive, accessible, and performant across all devices, ensuring an optimal user experience.
                      </p>
                    </>
                  )}
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6 sm:p-8 space-y-4 h-auto">
                <h2 className="text-2xl font-bold text-zinc-50 flex items-center gap-3">
                  <span className="w-6 h-1 bg-amber-500 rounded-full" />
                  Key Features
                </h2>
                <Separator className="bg-zinc-800/80" />
                <ul className="space-y-3.5 text-zinc-300 text-base">
                  {(projectData.keyFeatures && projectData.keyFeatures.length > 0
                    ? projectData.keyFeatures
                    : [
                        "Responsive and modern UI design",
                        "Optimized performance with Server-Side Rendering",
                        "Secure and scalable database architecture",
                        "Seamless cross-platform functionality",
                      ]
                  ).map((feature: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>

            {/* Right Column - Links & Meta */}
            <div className="space-y-6">
              <SpotlightCard className="p-6 sm:p-7 space-y-5 sticky top-24">
                <h3 className="text-lg font-semibold text-zinc-50">Project Links</h3>
                <Separator className="bg-zinc-800/80" />
                <div className="space-y-3">
                  {project.liveLink ? (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonVariants({
                        className: "w-full justify-between bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold h-11 px-4 rounded-xl",
                      })}
                    >
                      <span className="flex items-center gap-2.5">
                        <ExternalLink className="w-4 h-4" /> Live Demo
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <div className="p-3.5 bg-zinc-950/60 text-zinc-500 rounded-xl cursor-not-allowed flex items-center gap-3 border border-zinc-800/80 text-sm">
                      <ExternalLink className="w-4 h-4 opacity-50" /> Live Demo (Private)
                    </div>
                  )}

                  {project.githubLink ? (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonVariants({
                        variant: "outline",
                        className: "w-full justify-between border-zinc-800 bg-zinc-950/60 text-zinc-100 hover:border-amber-500/50 hover:text-amber-400 h-11 px-4 rounded-xl",
                      })}
                    >
                      <span className="flex items-center gap-2.5">
                        <GitBranch className="w-4 h-4" /> Source Code
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <div className="p-3.5 bg-zinc-950/60 text-zinc-500 rounded-xl cursor-not-allowed flex items-center gap-3 border border-zinc-800/80 text-sm">
                      <GitBranch className="w-4 h-4 opacity-50" /> Source Code (Private)
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
