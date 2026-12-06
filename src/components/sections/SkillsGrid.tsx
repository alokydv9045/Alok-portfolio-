"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TechSkill } from "@/data/portfolio";
import {
  Code2, Database, Server, Layout, Box, Blocks, Triangle, FileCode2,
  FileJson, Palette, Wind, LayoutGrid, MonitorSmartphone, PenTool,
  ServerCog, Zap, Network, ShieldCheck, Boxes, Leaf, Table, Gauge,
  GitBranch, Ship, Terminal, RefreshCcw, CloudUpload, BrainCircuit,
  Cpu, Mic, MessageSquareText, Settings, Send, PlayCircle, Image as ImageIcon, Flame
} from "lucide-react";

const getSkillIcon = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("react")) return { Icon: Blocks, color: "text-sky-400" };
  if (n.includes("next")) return { Icon: Triangle, color: "text-zinc-100" };
  if (n.includes("typescript")) return { Icon: FileCode2, color: "text-blue-400" };
  if (n.includes("javascript") || n.includes("js")) return { Icon: FileJson, color: "text-amber-400" };
  if (n.includes("html")) return { Icon: Layout, color: "text-orange-400" };
  if (n.includes("tailwind")) return { Icon: Wind, color: "text-teal-400" };
  if (n.includes("css")) return { Icon: Palette, color: "text-blue-400" };
  if (n.includes("bootstrap")) return { Icon: LayoutGrid, color: "text-violet-400" };
  if (n.includes("responsive")) return { Icon: MonitorSmartphone, color: "text-sky-400" };
  if (n.includes("ui/ux") || n.includes("design")) return { Icon: PenTool, color: "text-pink-400" };
  if (n.includes("node")) return { Icon: ServerCog, color: "text-emerald-400" };
  if (n.includes("express")) return { Icon: Zap, color: "text-zinc-300" };
  if (n.includes("api") || n.includes("rest")) return { Icon: Network, color: "text-emerald-400" };
  if (n.includes("auth")) return { Icon: ShieldCheck, color: "text-amber-400" };
  if (n.includes("microservices")) return { Icon: Boxes, color: "text-blue-400" };
  if (n.includes("architecture")) return { Icon: Server, color: "text-indigo-400" };
  if (n.includes("mongo")) return { Icon: Leaf, color: "text-emerald-400" };
  if (n.includes("sql") || n.includes("postgres")) return { Icon: Database, color: "text-sky-400" };
  if (n.includes("database")) return { Icon: Table, color: "text-zinc-300" };
  if (n.includes("query") || n.includes("optimization")) return { Icon: Gauge, color: "text-amber-400" };
  if (n.includes("github actions")) return { Icon: PlayCircle, color: "text-blue-400" };
  if (n.includes("github") || n.includes("git")) return { Icon: GitBranch, color: "text-orange-400" };
  if (n.includes("docker")) return { Icon: Ship, color: "text-sky-400" };
  if (n.includes("vercel")) return { Icon: Triangle, color: "text-zinc-100" };
  if (n.includes("linux")) return { Icon: Terminal, color: "text-amber-300" };
  if (n.includes("ci/cd") || n.includes("pipeline")) return { Icon: RefreshCcw, color: "text-emerald-400" };
  if (n.includes("cloud") || n.includes("netlify")) return { Icon: CloudUpload, color: "text-teal-400" };
  if (n.includes("artificial intelligence") || n.includes("ai")) return { Icon: BrainCircuit, color: "text-amber-400" };
  if (n.includes("machine learning") || n.includes("ml")) return { Icon: Cpu, color: "text-indigo-400" };
  if (n.includes("voice")) return { Icon: Mic, color: "text-sky-400" };
  if (n.includes("prompt")) return { Icon: MessageSquareText, color: "text-emerald-400" };
  if (n.includes("automation")) return { Icon: Settings, color: "text-zinc-400" };
  if (n.includes("vs code")) return { Icon: Code2, color: "text-sky-400" };
  if (n.includes("postman")) return { Icon: Send, color: "text-orange-400" };
  if (n.includes("figma")) return { Icon: PenTool, color: "text-rose-400" };
  if (n.includes("cloudinary")) return { Icon: ImageIcon, color: "text-blue-400" };
  if (n.includes("firebase")) return { Icon: Flame, color: "text-amber-400" };
  return { Icon: Box, color: "text-zinc-400" };
};

export default function SkillsGrid({ groupedSkills }: { groupedSkills: Record<string, TechSkill[]> }) {
  const categories = Object.keys(groupedSkills);

  return (
    <Tabs defaultValue="all" className="w-full">
      <div className="flex justify-center mb-8 overflow-x-auto no-scrollbar">
        <TabsList className="bg-zinc-900 border border-zinc-800 p-1 h-auto flex-wrap justify-center">
          <TabsTrigger value="all" className="data-[state=active]:bg-amber-500 data-[state=active]:text-zinc-950 font-medium text-xs sm:text-sm">
            All
          </TabsTrigger>
          {categories.map((cat) => (
            <TabsTrigger
              key={cat}
              value={cat}
              className="data-[state=active]:bg-amber-500 data-[state=active]:text-zinc-950 font-medium text-xs sm:text-sm"
            >
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="all" className="mt-0">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(groupedSkills).map(([category, skills]) => (
            <Card key={category} className="bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col h-full">
              <CardHeader className="pb-3 border-b border-zinc-800/80">
                <CardTitle className="text-base font-semibold text-zinc-100">{category}</CardTitle>
              </CardHeader>
              <CardContent className="p-5 flex-1">
                <div className="grid grid-cols-2 gap-2.5">
                  {skills.map((skill) => {
                    const { Icon, color } = getSkillIcon(skill.name);
                    return (
                      <Badge
                        key={skill.id}
                        variant="outline"
                        className="border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:text-zinc-50 hover:border-zinc-700 transition-colors flex items-center gap-2 py-2 px-2.5 justify-start w-full"
                      >
                        <Icon className={`w-3.5 h-3.5 shrink-0 ${color}`} />
                        <span className="truncate text-xs">{skill.name}</span>
                      </Badge>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      {categories.map((cat) => (
        <TabsContent key={cat} value={cat} className="mt-0">
          <Card className="bg-zinc-900/60 border-zinc-800 max-w-3xl mx-auto">
            <CardHeader className="pb-3 border-b border-zinc-800/80">
              <CardTitle className="text-lg font-semibold text-zinc-100">{cat}</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {groupedSkills[cat].map((skill) => {
                  const { Icon, color } = getSkillIcon(skill.name);
                  return (
                    <Badge
                      key={skill.id}
                      variant="outline"
                      className="border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:text-zinc-50 hover:border-amber-500/40 transition-colors flex items-center gap-2.5 py-2.5 px-3 justify-start w-full"
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${color}`} />
                      <span className="truncate text-xs sm:text-sm">{skill.name}</span>
                    </Badge>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}
