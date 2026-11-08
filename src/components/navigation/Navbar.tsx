"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ThemeToggle } from "../ui/ThemeToggle";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#playbook", label: "Playbook" },
  { href: "/beyond", label: "Beyond" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  /** True while the hero block (name + photo) is on screen. */
  const [heroVisible, setHeroVisible] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Watch the homepage hero; pages without one always show the full name.
  useEffect(() => {
    const hero = document.getElementById("hero-identity");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  const title = pathname === "/" && heroVisible ? "My portfolio" : "Aarav's portfolio";

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-flame via-citrus to-violet"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <div
          className={`mx-auto flex h-14 w-full max-w-5xl items-center justify-between rounded-full px-3 pl-5 transition-all duration-500 ${
            scrolled
              ? "border border-border bg-background/70 shadow-[0_14px_40px_-28px_rgba(0,0,0,0.7)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/"
            aria-label={title}
            className="relative flex h-6 items-center overflow-hidden font-display text-[15px] font-semibold tracking-tight text-foreground"
          >
            {/* invisible spacer holds the widest label so the nav never shifts */}
            <span aria-hidden className="invisible whitespace-nowrap">
              Aarav&rsquo;s portfolio
            </span>
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={title}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="absolute inset-y-0 left-0 flex items-center whitespace-nowrap"
              >
                {title}
              </motion.span>
            </AnimatePresence>
          </Link>

          <nav className="flex items-center gap-1">
            <div className="hidden items-center gap-0.5 md:flex">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors duration-300 hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <span aria-hidden className="mx-1 hidden h-5 w-px bg-border md:block" />
            <ThemeToggle />
          </nav>
        </div>
      </motion.header>
    </>
  );
}
