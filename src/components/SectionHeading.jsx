export default function SectionHeading({ index, eyebrow, title, children }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-[0.72rem] tracking-[0.22em] text-cyan uppercase">
        {index} / {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {children ? <p className="mt-4 text-base leading-relaxed text-muted">{children}</p> : null}
    </div>
  );
}
