import { skills } from "../data/skills";
import { SectionTitle } from "./SectionTitle";

type SkillsProps = {
  title: string;
};

export function Skills({ title }: SkillsProps) {
  return (
    <section
      id="tecnologias"
      className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24"
    >
      <SectionTitle number="02" title={title} />

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div
              key={skill.name}
              className="group flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-cyan-300/50"
            >
              <Icon className="text-2xl text-slate-300 transition group-hover:text-cyan-300" />

              <span className="font-mono text-sm text-slate-200 transition group-hover:text-cyan-300">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}