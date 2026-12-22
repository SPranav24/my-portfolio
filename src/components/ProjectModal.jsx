import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { btnSecondary } from "../lib/classes";
import { GithubIcon } from "./SocialLinks";

function Block({ title, children }) {
  return (
    <section className="mt-6">
      <h4 className="font-display text-lg font-bold">{title}</h4>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6" role="presentation">
      <button type="button" className="absolute inset-0 bg-black/70" aria-label="Close project details" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="relative max-h-[min(90vh,860px)] w-full max-w-3xl overflow-y-auto rounded-[1.6rem] border border-line bg-raised p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.72rem] tracking-[0.16em] text-cyan uppercase">{project.subtitle}</p>
            <h3 id="project-dialog-title" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <Block title="Overview">
          <p className="leading-relaxed text-muted">{project.description}</p>
        </Block>

        <Block title="Problem">
          <p className="leading-relaxed text-muted">{project.problem}</p>
        </Block>

        <Block title="Implementation">
          <ul className="space-y-2">
            {project.implementation.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Key technical features">
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                <span>{feature.replace(/\.$/, "")}</span>
              </li>
            ))}
          </ul>
        </Block>

        {project.architecture ? (
          <Block title="Architecture">
            <ol className="mx-auto max-w-md">
              {project.architecture.map((step, index) => (
                <li key={step} className="flex flex-col items-center">
                  <div className="w-full rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-center text-sm font-medium text-ink">
                    {step}
                  </div>
                  {index < project.architecture.length - 1 ? (
                    <span className="py-1 font-mono text-sm text-cyan" aria-hidden="true">
                      ↓
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </Block>
        ) : null}

        <Block title="Technologies">
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </Block>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer" className={btnSecondary}>
              <GithubIcon />
              GitHub repository
            </a>
          ) : (
            <p className="text-sm text-faint">Repository coming soon</p>
          )}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer" className={btnSecondary}>
              Live demo
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
