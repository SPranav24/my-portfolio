import { ArrowUp } from "lucide-react";
import { personal as profile } from "../data/personal";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.roles.join(" · ")}</p>
        </div>
        <SocialLinks />
        <div className="flex items-center gap-4">
          <p className="text-sm text-faint">© {year} {profile.name}</p>
          <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:border-white/40">
            <ArrowUp className="size-4" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
