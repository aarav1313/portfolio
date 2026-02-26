"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { WorkCard } from "@/components/work/WorkCard";
import { TimelineItem } from "@/components/experience/TimelineItem";
import { FADE_IN, STAGGER_CHILDREN } from "@/lib/motion";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* 1) HERO */}
      <Section className="min-h-[85vh] flex items-center pt-32 pb-16">
        <Container>
          <motion.div
            className="max-w-4xl"
            initial="initial"
            animate="animate"
            variants={STAGGER_CHILDREN}
          >
            <motion.div
              variants={FADE_IN}
              className="mb-6 flex flex-wrap items-center gap-6 sm:flex-nowrap sm:gap-8 md:gap-10 lg:gap-12"
            >
              <h1 className="min-w-0 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05]">
                Aarav Singh Negi
              </h1>
              <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-full border border-border shadow-md sm:h-48 sm:w-48 md:h-56 md:w-56 lg:h-64 lg:w-64">
                <Image src="/dp.png" alt="Aarav Singh Negi" fill sizes="(max-width: 640px) 176px, (max-width: 768px) 192px, (max-width: 1024px) 224px, 256px" className="object-cover" />
              </div>
            </motion.div>
            <motion.p
              variants={FADE_IN}
              className="mb-10 max-w-2xl text-xl font-medium tracking-tight text-muted-foreground sm:text-2xl md:text-3xl"
            >
              I design and ship{" "}
              <span className="text-foreground">AI-driven products that scale.</span>
            </motion.p>
            <motion.p
              variants={FADE_IN}
              className="mb-10 max-w-xl text-lg text-muted-foreground font-medium sm:text-xl"
            >
              Product Management • GenAI • Mobile Apps • Data Systems
            </motion.p>

            <motion.div variants={FADE_IN} className="flex flex-wrap gap-4">
              <Button size="lg" onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}>
                View Work
              </Button>
              <Button size="lg" variant="secondary" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Get in Touch
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* 2) SELECTED WORK */}
      <Section id="work" className="bg-muted/30">
        <Container>
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Top Projects
            </h2>
              <p className="mt-4 text-muted-foreground max-w-xl">
    <span className="block">Cross platform mobile apps I've developed end-to-end using GenAI tools</span>
  </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <WorkCard
                key={project.slug}
                title={project.title}
                outcome={project.outcome}
                tags={project.tags}
                image={project.image}
                imagePosition={project.imagePosition}
                status={project.status}
                link={`/work/${project.slug}`}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* 3) EXPERIENCE */}
      <Section id="experience">
        <Container>
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Experience
            </h2>
          </div>

          <div className="relative mx-auto w-full max-w-3xl">
            {experience.map((exp, i) => (
              <TimelineItem
                key={exp.slug}
                company={exp.company}
                role={exp.role}
                impact={exp.impact}
                logo={exp.logo}
                slug={exp.slug}
                delay={(i + 1) * 0.1}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* 4) SKILLS / CAPABILITIES */}
      <Section className="bg-muted/30">
        <Container>
          <div className="mb-12 md:mb-16 text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Core Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border max-w-4xl mx-auto rounded-xl overflow-hidden border border-border">
            {[
              {
                title: "Product Thinking",
                desc: "User-centric problem solving, scoping, and roadmap prioritization.",
              },
              {
                title: "AI Systems",
                desc: "LLM integration, prompt engineering, and synthetic data pipelines.",
              },
              {
                title: "Mobile Development",
                desc: "Cross-platform engineering with React Native and modern frontends.",
              },
              {
                title: "Data & Analytics",
                desc: "Metrics definition, SQL analysis, and product instrumentation.",
              },
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-8 md:p-10 hover:bg-muted/50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">{skill.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{skill.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center rounded-2xl border border-border bg-muted/40 dark:bg-muted/30 px-8 py-10 md:px-12 md:py-12">
            <p className="text-muted-foreground font-medium mb-5">Not everything I love lives inside projects.</p>
            <Link
              href="/beyond"
              className="inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 shadow-[0_0_30px_-5px_rgba(0,0,0,0.25),0_0_60px_-15px_rgba(0,0,0,0.15)] dark:shadow-[0_0_30px_-5px_rgba(255,255,255,0.08),0_0_60px_-15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_40px_-5px_rgba(0,0,0,0.3),0_0_70px_-10px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.12),0_0_70px_-10px_rgba(255,255,255,0.08)] hover:scale-[1.02] active:scale-[0.98]"
            >
              Beyond the work →
            </Link>
          </div>
        </Container>
      </Section>

      {/* 5) CONTACT */}
      <Section id="contact" className="min-h-[40vh] flex items-center border-t border-border bg-foreground text-background dark:bg-card dark:text-foreground">
        <Container>
          <div className="flex flex-col items-center text-center space-y-8 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Let's build something meaningful.
            </h2>

            <div className="flex flex-col sm:flex-row gap-6 mt-8">
              <a
                href="mailto:aarav13hgmr@gmail.com"
                className="group flex items-center gap-2 text-lg font-medium border-b border-background/20 pb-1 hover:border-background transition-colors dark:border-foreground/20 dark:hover:border-foreground"
              >
                Send an Email
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://www.linkedin.com/in/aarav-singh-negi-4216a61a8/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 text-lg font-medium border-b border-background/20 pb-1 hover:border-background transition-colors dark:border-foreground/20 dark:hover:border-foreground"
              >
                LinkedIn Profile
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <p className="text-sm opacity-60 mt-16 space-y-1">
              <a href="mailto:aarav13hgmr@gmail.com" className="hover:underline block">aarav13hgmr@gmail.com</a>
              © {new Date().getFullYear()} Aarav Singh Negi. All rights reserved.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
