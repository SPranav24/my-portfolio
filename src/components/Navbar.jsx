import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import mark from "../assets/mark.svg";
import { personal as profile } from "../data/personal";
import ResumeButton from "./ResumeButton";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b transition duration-200 ${
        scrolled || open ? "border-line bg-canvas/85 backdrop-blur-xl" : "border-transparent bg-canvas/40 backdrop-blur-md"
      }`}
    >
      <div className="h-0.5 bg-gradient-to-r from-accent via-violet to-cyan" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8" aria-label="Primary">
        <a href="#home" className="inline-flex rounded-full" aria-label={`${profile.name}, home`}>
          <img src={mark} alt="" width="36" height="36" />
        </a>

        <ul className="hidden items-center gap-3 xl:flex">
          {links.map((link) => {
            const id = link.href.slice(1);
            const current = active === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={current ? "true" : undefined}
                  className={`text-sm transition duration-200 ${current ? "text-ink" : "text-faint hover:text-ink"}`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden xl:block">
          <ResumeButton variant="secondary" />
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-line xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-line px-5 py-4 xl:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-3 py-3 text-base text-ink hover:bg-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 px-1">
            <ResumeButton />
          </div>
        </div>
      ) : null}
    </header>
  );
}
