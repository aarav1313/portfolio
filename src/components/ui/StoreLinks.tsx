import type { ProjectLink, ProjectLinkKind } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M16.37 12.78c.02 2.5 2.19 3.33 2.21 3.34-.02.06-.35 1.2-1.15 2.37-.69 1.02-1.4 2.03-2.53 2.05-1.11.02-1.47-.66-2.74-.66-1.27 0-1.67.64-2.72.68-1.09.04-1.92-1.1-2.62-2.11-1.42-2.07-2.51-5.84-1.05-8.39.73-1.26 2.03-2.06 3.44-2.08 1.07-.02 2.08.72 2.74.72.65 0 1.88-.89 3.17-.76.54.02 2.06.22 3.03 1.65-.08.05-1.81 1.06-1.78 3.19M14.3 4.9c.58-.7.97-1.68.86-2.65-.84.03-1.85.56-2.45 1.26-.53.62-1 1.61-.87 2.56.93.07 1.88-.47 2.46-1.17" />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M3.9 2.3a1 1 0 0 0-.5.88v17.64a1 1 0 0 0 .5.88l9.47-9.7L3.9 2.3Z" />
      <path d="m15.1 9.45-2.56 2.55 2.56 2.55 3.47-1.94c.9-.5.9-1.72 0-2.22L15.1 9.45Z" />
      <path d="m4.7 1.72 9.1 5.1-2.3 2.35L4.7 1.72Z" opacity=".85" />
      <path d="m4.7 22.28 6.8-7.45 2.3 2.35-9.1 5.1Z" opacity=".7" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const ICONS: Record<ProjectLinkKind, React.ComponentType<{ className?: string }>> = {
  appstore: AppleIcon,
  playstore: PlayIcon,
  instagram: InstagramIcon,
  web: ArrowUpRight,
};

const SUBLABEL: Record<ProjectLinkKind, string> = {
  appstore: "Download on the",
  playstore: "Get it on",
  instagram: "Follow on",
  web: "Visit",
};

export function StoreLinks({ links }: { links: ProjectLink[] }) {
  if (!links?.length) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link) => {
        const Icon = ICONS[link.kind] ?? ICONS.web;
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-[0_14px_30px_-18px_rgba(0,0,0,0.6)]"
          >
            <Icon className="h-6 w-6 shrink-0 text-foreground transition-transform duration-300 group-hover:scale-110" />
            <span className="flex flex-col leading-tight">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                {SUBLABEL[link.kind]}
              </span>
              <span className="text-sm font-semibold text-foreground">{link.label}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </a>
        );
      })}
    </div>
  );
}
