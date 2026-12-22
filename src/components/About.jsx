import { GraduationCap } from "lucide-react";
import { personal as profile } from "../data/personal";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  const education = profile.education[0];

  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        <Reveal>
          <SectionHeading index="01" eyebrow="About" title="Engineering with a bias for useful systems">
            {profile.objective}
          </SectionHeading>
          <div className="mt-8 space-y-4 text-base leading-relaxed text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="rounded-[1.6rem] border border-line bg-surface/80 p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line bg-white/5 text-accent">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <p className="font-mono text-[0.72rem] tracking-[0.18em] text-faint uppercase">Education</p>
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-ink">{education.degree}</h3>
            <p className="mt-3 text-muted">{education.school}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line px-4 py-3">
                <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">{education.scoreLabel}</dt>
                <dd className="mt-1 font-display text-2xl font-bold">{education.score}</dd>
              </div>
              <div className="rounded-2xl border border-line px-4 py-3">
                <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">{education.dateLabel}</dt>
                <dd className="mt-1 font-display text-2xl font-bold">{education.date}</dd>
              </div>
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
