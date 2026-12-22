import { personal } from "../data/personal";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  const [current, ...earlier] = personal.education;

  return (
    <section id="education" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading index="06" eyebrow="Education" title="Academic record" />
        </Reveal>

        <div className="mt-10 space-y-4">
          <Reveal>
            <article className="overflow-hidden rounded-[1.6rem] border border-line bg-surface/80">
              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                <div>
                  <p className="font-mono text-[0.72rem] tracking-[0.18em] text-cyan uppercase">{current.level}</p>
                  <h3 className="mt-3 font-display text-3xl font-bold leading-tight">{current.shortDegree}</h3>
                  <p className="mt-3 text-lg text-muted">{current.school}</p>
                  {current.period ? <p className="mt-1 text-sm text-faint">{current.period}</p> : null}
                </div>
                <p className="font-display text-5xl font-extrabold tracking-tight text-ink">{current.score}</p>
              </div>
              <dl className="grid border-t border-line sm:grid-cols-2">
                <div className="px-6 py-5 sm:px-8">
                  <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">Program</dt>
                  <dd className="mt-1 text-ink">{current.program}</dd>
                </div>
                <div className="border-t border-line px-6 py-5 sm:border-t-0 sm:border-l sm:px-8">
                  <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">{current.dateLabel}</dt>
                  <dd className="mt-1 text-ink">{current.date}</dd>
                </div>
              </dl>
            </article>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {earlier.map((item, index) => (
              <Reveal key={item.id} delay={0.05 + index * 0.04}>
                <article className="h-full rounded-[1.4rem] border border-line bg-surface/70 p-6">
                  <p className="font-mono text-[0.72rem] tracking-[0.16em] text-cyan uppercase">{item.level}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold">{item.shortDegree}</h3>
                  <p className="mt-2 text-muted">{item.school}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-3">
                    <div>
                      <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">{item.scoreLabel}</dt>
                      <dd className="mt-1 font-display text-2xl font-bold">{item.score}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">{item.dateLabel}</dt>
                      <dd className="mt-1 font-display text-2xl font-bold">{item.date}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
