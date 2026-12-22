import { experience } from "../data/experience";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading index="03" eyebrow="Experience" title="Professional experience" />
        </Reveal>

        <ol className="mt-10 space-y-6">
          {experience.map((role, index) => (
            <Reveal key={role.id} delay={index * 0.05}>
              <li className="rounded-[1.5rem] border border-line bg-surface/75 p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold">{role.role}</h3>
                    <p className="mt-1 text-lg text-ink">{role.company}</p>
                  </div>
                  <p className="font-mono text-xs tracking-[0.14em] text-cyan uppercase">{role.duration}</p>
                </div>
                <p className="mt-4 text-sm font-medium text-muted">Project · {role.project}</p>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{role.description}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {role.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item.replace(/\.$/, "")}</span>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
