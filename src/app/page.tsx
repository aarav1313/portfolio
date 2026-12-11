"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Marquee } from "@/components/ui/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkCard } from "@/components/work/WorkCard";
import { TimelineItem } from "@/components/experience/TimelineItem";
import { FADE_IN, STAGGER_CHILDREN } from "@/lib/motion";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";

const ROTATING = ["products", "apps", "games"];

function RotatingWord() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 1300);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.span layout className="relative inline-block overflow-hidden align-bottom">
      {/* slot hugs the current word and animates its width, so no gap is left behind */}
      <span aria-hidden className="invisible font-editorial italic">
        {ROTATING[i]}
      </span>
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={ROTATING[i]}
          initial={{ y: "0.85em", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-0.85em", opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="absolute inset-0 whitespace-nowrap font-editorial italic text-flame"
        >
          {ROTATING[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

const PLAYBOOK = [
  {
    title: "Product Thinking",
    desc: "Finding the real problem under the asked-for feature, then scoping something that can actually ship this month.",
    span: "md:col-span-3",
    tint: "var(--flame)",
    meta: "Discovery → Roadmap",
  },
  {
    title: "AI Systems",
    desc: "LLM integration, RAG pipelines, prompt engineering, and agents that survive contact with production data.",
    span: "md:col-span-3",
    tint: "var(--violet)",
    meta: "Agents → Eval → RCA",
  },
  {
    title: "Mobile Dev",
    desc: "Cross-platform apps built and shipped to both stores, solo.",
    span: "md:col-span-2",
    tint: "var(--mint)",
    meta: "iOS · Android",
  },
  {
    title: "Data & Analytics",
    desc: "SQL, Mixpanel, Metabase. Instrumenting the thing so the next decision isn't a guess.",
    span: "md:col-span-2",
    tint: "var(--citrus)",
    meta: "SQL · Mixpanel",
  },
  {
    title: "Story & Craft",
    desc: "Scripting, shooting, cutting. A product nobody can describe doesn't get used.",
    span: "md:col-span-2",
    tint: "var(--flame)",
    meta: "Film · Brand",
  },
];

export default function Home() {
  return (
    <>
      {/* ───────────────────────── 1 · HERO ───────────────────────── */}
      <Section className="relative flex min-h-[92vh] items-center pt-32 pb-10">
        <Container>
          <motion.div
            id="hero-identity"
            className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16"
            initial="initial"
            animate="animate"
            variants={STAGGER_CHILDREN}
          >
            {/* ── left: the words ── */}
            <div className="min-w-0">
              <motion.h1
                variants={FADE_IN}
                className="mb-7 min-w-0 font-display text-[3rem] font-bold leading-[0.92] tracking-[-0.03em] text-foreground sm:text-6xl md:text-7xl lg:text-[5rem]"
              >
                Aarav
                <br />
                Singh Negi
              </motion.h1>

              <motion.p
                variants={FADE_IN}
                className="mb-6 font-display text-2xl font-medium leading-[1.25] tracking-tight text-muted-foreground sm:text-3xl md:text-[2.25rem] lg:text-[1.75rem] xl:text-[2.05rem]"
              >
                I design and ship{" "}
                <span className="whitespace-nowrap">
                  <RotatingWord /> that scale<span className="text-flame">.</span>
                </span>
              </motion.p>

              <motion.p
                variants={FADE_IN}
                className="mb-10 max-w-md text-base leading-relaxed text-muted-foreground"
              >
                Product management, GenAI systems, mobile apps and data plumbing — usually all
                on the same Tuesday.
              </motion.p>

              <motion.div variants={FADE_IN} className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_40px_-18px_rgba(0,0,0,0.6)]"
                >
                  See the work
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-[15px] font-medium text-foreground backdrop-blur-sm transition-all duration-300 hover:border-foreground/35"
                >
                  Get in touch
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <Link
                  href="/beyond"
                  className="group inline-flex h-12 items-center gap-2 rounded-full px-5 text-[15px] font-medium text-muted-foreground transition-colors duration-300 hover:bg-muted hover:text-foreground"
                >
                  Beyond the work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* ── right: portrait + quick facts ── */}
            <motion.div variants={FADE_IN} className="relative w-full lg:justify-self-end">
              <div className="relative mx-auto w-full max-w-[20rem] lg:mx-0 lg:ml-auto">
                <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-border shadow-[0_30px_70px_-38px_rgba(0,0,0,0.75)]">
                  <Image
                    src="/dp.jpg"
                    alt="Aarav Singh Negi"
                    fill
                    priority
                    sizes="320px"
                    className="object-cover"
                  />
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border">
                  {[
                    { k: "Based in", v: "Bengaluru" },
                    { k: "Focus", v: "AI Product" },
                    { k: "Status", v: "Open to work" },
                  ].map((item) => (
                    <div key={item.k} className="bg-card px-2 py-3.5 text-center">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                        {item.k}
                      </dt>
                      <dd className="mt-1 whitespace-nowrap text-xs font-medium text-foreground">
                        {item.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* ───────────────── 2 · TICKER ───────────────── */}
      <div className="relative z-10 my-4 -rotate-[1.2deg] border-y border-border bg-foreground py-3 text-background">
        <Marquee
          duration={42}
          items={[
            "PRODUCT MANAGEMENT",
            "GENERATIVE AI",
            "AGENTS IN PRODUCTION",
            "CROSS-PLATFORM APPS",
            "UNITY GAMES",
            "GROWTH EXPERIMENTS",
            "FILM & BRAND",
            "SQL · MIXPANEL · METABASE",
          ]}
          className="font-mono text-[11px] uppercase tracking-[0.3em]"
        />
      </div>

      {/* ───────────────── 3 · WORK ───────────────── */}
      <Section id="work" className="scroll-mt-24 pt-6">
        <Container>
          <SectionHeading
            index="01"
            kicker="Top Projects"
            title={
              <>
                Things I built,
                <br />
                <span className="font-editorial italic text-muted-foreground">
                  start to finish
                </span>
              </>
            }
            description="Cross platform mobile apps I've developed end-to-end"
          />

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {projects.map((project, i) => (
              <WorkCard
                key={project.slug}
                index={i}
                title={project.title}
                kicker={project.kicker}
                outcome={project.outcome}
                tags={project.tags}
                image={project.image}
                imagePosition={project.imagePosition}
                imageFit={project.imageFit}
                status={project.status}
                accentKey={project.accent}
                link={`/work/${project.slug}`}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────────── 4 · EXPERIENCE ───────────────── */}
      <Section id="experience" className="scroll-mt-24">
        <Container>
          <SectionHeading
            index="02"
            kicker="Experience"
            title={
              <>
                Rooms I&rsquo;ve been in,
                <br />
                <span className="font-editorial italic text-muted-foreground">
                  problems I was handed
                </span>
              </>
            }
          />

          <div className="relative mx-auto w-full max-w-3xl">
            {experience.map((exp, i) => (
              <TimelineItem
                key={exp.slug}
                company={exp.company}
                role={exp.role}
                period={exp.period}
                blurb={exp.blurb}
                impact={exp.impact}
                logo={exp.logo}
                slug={exp.slug}
                accentKey={exp.accent}
                invertLogoOnDark={exp.invertLogoOnDark}
                isLast={i === experience.length - 1}
                delay={i * 0.06}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────────── 5 · PLAYBOOK ───────────────── */}
      <Section id="playbook" className="scroll-mt-24">
        <Container>
          <SectionHeading
            index="03"
            kicker="Core Capabilities"
            title={
              <>
                The playbook
                <span className="text-flame">.</span>
              </>
            }
            description="Five things I reach for, roughly in the order I reach for them."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {PLAYBOOK.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_52px_-34px_rgba(0,0,0,0.55)] md:p-8 ${item.span}`}
              >
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
                  style={{ background: item.tint }}
                />
                <span
                  aria-hidden
                  className="absolute left-0 top-8 h-10 w-[3px] origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100"
                  style={{ background: item.tint }}
                />

                <p
                  className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: item.tint }}
                >
                  {item.meta}
                </p>
                <h3 className="mb-3 font-display text-xl font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────────── 6 · BEYOND TEASER ───────────────── */}
      <Section className="pt-4">
        <Container>
          <Link
            href="/beyond"
            className="group relative block overflow-hidden rounded-[2rem] border border-border bg-card p-9 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_64px_-36px_rgba(0,0,0,0.6)] md:p-14"
          >
            <div aria-hidden className="absolute inset-0 bg-dots opacity-60" />
            <div
              aria-hidden
              className="absolute -left-20 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-45"
              style={{ background: "var(--citrus)" }}
            />
            <div
              aria-hidden
              className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-45"
              style={{ background: "var(--violet)" }}
            />

            <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="label mb-4">Off the clock</p>
                <h3 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">
                  Not everything I love
                  <br />
                  <span className="font-editorial italic text-muted-foreground">
                    lives inside projects.
                  </span>
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Boxing, basketball, football, a GarageBand habit that got out of hand, and far
                  too many films logged on Letterboxd.
                </p>
              </div>

              <span className="inline-flex h-14 shrink-0 items-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-medium text-background transition-transform duration-400 group-hover:scale-[1.03]">
                Beyond the work
                <ArrowRight className="h-4 w-4 transition-transform duration-400 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </Container>
      </Section>

      {/* ───────────────── 7 · CONTACT ───────────────── */}
      <Section
        id="contact"
        className="relative mt-10 scroll-mt-24 overflow-hidden border-t border-border bg-foreground py-20 text-background md:py-28"
      >
        <div aria-hidden className="absolute inset-0 bg-dots opacity-[0.12]" />
        <Container className="relative">
          <div className="flex flex-col items-center gap-10 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-60">
              04 — Contact
            </p>

            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl">
              Let&rsquo;s build something
              <br />
              <span className="font-editorial italic font-normal">meaningful.</span>
            </h2>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="mailto:aarav13hgmr@gmail.com"
                className="group inline-flex items-center gap-2.5 rounded-full bg-background px-7 py-3.5 text-[15px] font-medium text-foreground transition-transform duration-300 hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" />
                Send an email
              </a>
              <a
                href="https://www.linkedin.com/in/aarav-singh-negi-4216a61a8/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-background/25 px-7 py-3.5 text-[15px] font-medium transition-colors duration-300 hover:border-background/70"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Container>

        <div className="relative mt-16 border-y border-background/15 py-3 md:mt-20">
          <Marquee
            duration={30}
            reverse
            separator="●"
            items={["LET'S TALK", "AARAV13HGMR@GMAIL.COM", "BENGALURU, IN", "OPEN TO WORK"]}
            className="font-display text-2xl font-semibold uppercase tracking-tight opacity-70 md:text-4xl"
          />
        </div>

        <Container className="relative">
          <p className="mt-10 text-center font-mono text-[10px] uppercase tracking-[0.18em] opacity-50">
            © {new Date().getFullYear()} Aarav Singh Negi — built from scratch, naturally
          </p>
        </Container>
      </Section>
    </>
  );
}
