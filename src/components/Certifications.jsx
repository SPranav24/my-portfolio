import { useState } from "react";
import { Award, Trophy, Users } from "lucide-react";
import { achievements } from "../data/achievements";
import { certifications } from "../data/certifications";
import { btnSecondary } from "../lib/classes";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = { Award, Trophy, Users };

async function openCertificate(path) {
  const response = await fetch(path, { cache: "no-store" });
  const type = response.headers.get("content-type") || "";
  const buffer = await response.arrayBuffer();
  const signature = new TextDecoder().decode(buffer.slice(0, 5));
  const isPdf = response.ok && !type.includes("text/html") && signature === "%PDF-";
  const isImage = response.ok && type.startsWith("image/");
  if (!isPdf && !isImage) {
    return "Certificate file not found. Add it under public/ and set certificateFile in src/data/certifications.js.";
  }
  const url = URL.createObjectURL(new Blob([buffer], { type: isPdf ? "application/pdf" : type }));
  window.open(url, "_blank", "noopener,noreferrer");
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return "";
}

function CertificationCard({ item }) {
  const [note, setNote] = useState("");
  const title = item.passed ? item.name : item.preparationTitle;

  async function onView() {
    setNote("");
    try {
      const message = await openCertificate(item.certificateFile);
      if (message) setNote(message);
    } catch {
      setNote("Could not open the certificate file.");
    }
  }

  return (
    <article className="rounded-[1.5rem] border border-line bg-surface/80 p-6 sm:p-8">
      <p className="font-mono text-[0.72rem] tracking-[0.18em] text-cyan uppercase">
        {item.passed ? "Certified" : "In progress"}
      </p>
      <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{title}</h3>
      <p className="mt-2 text-muted">{item.issuer}</p>
      {item.detail ? <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p> : null}
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {item.issueDate ? (
          <div>
            <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">Issue date</dt>
            <dd className="mt-1 text-ink">{item.issueDate}</dd>
          </div>
        ) : null}
        {item.credentialId ? (
          <div>
            <dt className="font-mono text-[0.68rem] tracking-wider text-faint uppercase">Credential ID</dt>
            <dd className="mt-1 text-ink">{item.credentialId}</dd>
          </div>
        ) : null}
      </dl>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {item.verificationUrl ? (
          <a href={item.verificationUrl} target="_blank" rel="noreferrer" className={btnSecondary}>
            Verify credential
          </a>
        ) : null}
        {item.certificateUrl ? (
          <a href={item.certificateUrl} target="_blank" rel="noreferrer" className={btnSecondary}>
            View certificate
          </a>
        ) : null}
        {item.certificateFile ? (
          <button type="button" className={btnSecondary} onClick={onView}>
            Open certificate file
          </button>
        ) : null}
      </div>
      {note ? (
        <p role="status" className="mt-4 max-w-xl text-sm leading-relaxed text-cyan">
          {note}
        </p>
      ) : null}
    </article>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading index="05" eyebrow="Credentials" title="Certifications and achievements" />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {certifications.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05} className={index === 0 ? "lg:col-span-2" : ""}>
              <CertificationCard item={item} />
            </Reveal>
          ))}
        </div>

        <h3 className="mt-12 font-display text-xl font-bold">Achievements</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {achievements.map((item, index) => {
            const Icon = icons[item.icon] ?? Award;
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <li className="h-full rounded-[1.4rem] border border-line bg-surface/70 p-5">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line bg-white/5 text-violet">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 font-display text-lg font-bold">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
