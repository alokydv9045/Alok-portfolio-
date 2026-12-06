import { techSkills } from "@/data/portfolio";
import SkillsGrid from "./SkillsGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default async function SkillsSection() {
  const groupedSkills = techSkills.reduce((acc, skill) => {
    const category = skill.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, typeof techSkills>);

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10 scroll-mt-20">
      <SectionHeader
        eyebrow="Capabilities"
        title="Technical Skills"
        highlight="Skills"
        description="Technologies, frameworks, and tools I use to build production software."
        as="h1"
      />

      {techSkills.length === 0 ? (
        <div className="text-center py-16 surface-card">
          <p className="text-lg text-zinc-400">No skills added yet.</p>
        </div>
      ) : (
        <SkillsGrid groupedSkills={groupedSkills} />
      )}
    </section>
  );
}
