import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { personal as profile } from "../data/personal";
import { btnPrimary } from "../lib/classes";
import HeroVisual from "./HeroVisual";
import ResumeButton from "./ResumeButton";
import SocialLinks from "./SocialLinks";

function RoleCycler({ roles }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduce, roles.length]);

  return (
    <span className="inline-grid align-bottom">
      {roles.map((role) => (
        <span key={role} className="invisible col-start-1 row-start-1 font-display text-2xl font-bold sm:text-3xl">
          {role}
        </span>
      ))}
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          className="col-start-1 row-start-1 bg-gradient-to-r from-accent via-violet to-cyan bg-clip-text font-display text-2xl font-bold text-transparent sm:text-3xl"
          initial={reduce ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: -16, opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
  };
  const item = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" className="scroll-mt-24 px-5 pt-12 pb-20 sm:px-8 sm:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1.5 text-sm text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            {profile.availability}
          </motion.p>

          <motion.h1 variants={item} className="mt-6 font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance text-ink sm:text-6xl">
            Hi, I&apos;m <span className="block">{profile.givenName}</span>
          </motion.h1>

          <motion.div variants={item} className="mt-4">
            <p className="sr-only">{profile.roles.join(", ")}</p>
            <RoleCycler roles={profile.roles} />
          </motion.div>

          <motion.p variants={item} className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
            {profile.headline}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {profile.introduction}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#projects" className={btnPrimary}>
              View Projects
            </a>
            <ResumeButton variant="secondary" />
          </motion.div>

          <motion.div variants={item} className="mt-8">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>
    </section>
  );
}
