import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import { btnSecondary } from "../lib/classes";
import ProjectModal from "./ProjectModal";
import { GithubIcon } from "./SocialLinks";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading index="04" eyebrow="Projects" title="Featured projects">
            Four projects that show how I approach backend systems, applied AI, and full-stack software.
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col rounded-[1.5rem] border border-line bg-surface/75 p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[0.72rem] tracking-[0.16em] text-faint uppercase">
                    0{index + 1} / {project.subtitle}
                  </p>
                  <span className="h-1.5 w-10 rounded-full" style={{ background: project.accent }} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight">{project.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button type="button" className={btnSecondary} onClick={() => setSelected(project)}>
                    Project details
                  </button>
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-accent"
                    >
                      <GithubIcon />
                      GitHub
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-sm text-faint">Repository coming soon</span>
                  )}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-ink transition hover:text-accent"
                    >
                      Live demo
                    </a>
                  ) : null}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected ? <ProjectModal project={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
}
