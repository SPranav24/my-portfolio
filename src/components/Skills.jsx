import { BrainCircuit, Code2, Database, Monitor, Server, Wrench } from "lucide-react";
import { skillGroups } from "../data/skills";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = {
  Code2,
  Server,
  Monitor,
  Database,
  BrainCircuit,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading index="02" eyebrow="Skills" title="Technical skills">
            Grouped by the kind of work they support. These are technologies I have used in coursework and projects, not scored percentages.
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon] ?? Code2;
            return (
              <Reveal key={group.title} delay={index * 0.04}>
                <article className="h-full rounded-[1.4rem] border border-line bg-surface/70 p-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-white/5 text-accent">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold">{group.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-sm text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
