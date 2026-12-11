import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StoreLinks } from "@/components/ui/StoreLinks";
import { ProjectImageGallery } from "@/components/work/ProjectImageGallery";
import { getProjectBySlug, getAllProjectSlugs } from "@/data/projects";
import { accent } from "@/lib/accents";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const a = accent(project.accent);
  const paragraphs = project.content.trim().split("\n\n").filter(Boolean);

  return (
    <>
      <Section className="relative overflow-hidden pt-32 pb-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full opacity-25 blur-[90px]"
          style={{ background: a.css }}
        />

        <Container className="relative">
          <Link
            href="/#work"
            className="group mb-12 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to projects
          </Link>

          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
            <div className="min-w-0 flex-1">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span
                  className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
                  style={{
                    background: `color-mix(in srgb, ${a.css} 14%, transparent)`,
                    color: a.css,
                  }}
                >
                  {project.kicker}
                </span>
                {project.status && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    <span
                      className="h-1.5 w-1.5 animate-pulse rounded-full"
                      style={{ background: a.css }}
                    />
                    {project.status}
                  </span>
                )}
              </div>

              <h1 className="font-display text-[2.75rem] font-bold leading-[0.95] tracking-[-0.03em] text-foreground sm:text-6xl md:text-7xl">
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                {project.outcome}
              </p>

              {project.links && project.links.length > 0 && (
                <div className="mt-8">
                  <StoreLinks links={project.links} />
                </div>
              )}

              {project.stats && project.stats.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
                  {project.stats.map((s) => (
                    <div key={s.label}>
                      <p
                        className="font-display text-3xl font-bold tracking-tight md:text-4xl"
                        style={{ color: a.css }}
                      >
                        {s.value}
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {project.image && (
              <div className="shrink-0 lg:pt-6">
                <div
                  className="relative h-56 w-56 overflow-hidden rounded-[2rem] border border-border md:h-72 md:w-72"
                  style={{
                    background: `color-mix(in srgb, ${a.css} 10%, var(--card))`,
                  }}
                >
                  <div aria-hidden className="absolute inset-0 bg-dots opacity-60" />
                  <Image
                    src={project.imageSquare ?? project.image}
                    alt={`${project.title} logo`}
                    fill
                    className={
                      project.imageFit === "cover"
                        ? "object-cover"
                        : "relative object-contain p-7"
                    }
                    sizes="(max-width: 768px) 224px, 288px"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-border pt-12 pb-16">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-14">
            <p className="label md:w-32 md:pt-2">The story</p>
            <div className="max-w-2xl">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={`leading-relaxed text-muted-foreground ${
                    i === 0 ? "text-lg text-foreground/85" : "text-base"
                  } mb-6`}
                >
                  {para}
                </p>
              ))}

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {project.video && (
        <Section className="border-t border-border pt-12 pb-4 md:pt-14">
          <Container className="max-w-6xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="label">{project.video.label ?? "Trailer"}</span>
              <span aria-hidden className="h-px flex-1 bg-border" />
            </div>
            <div
              className="relative overflow-hidden rounded-[1.75rem] border border-border bg-black shadow-[0_34px_80px_-44px_rgba(0,0,0,0.8)]"
              style={{ aspectRatio: "16 / 9" }}
            >
              {/* preload="none" so a 29MB file only downloads if someone presses play */}
              <video
                className="h-full w-full"
                src={project.video.src}
                poster={project.video.poster}
                controls
                playsInline
                preload="none"
              />
            </div>
          </Container>
        </Section>
      )}

      {project.uiImages.length > 0 && (
        <Section className="border-t border-border bg-muted/30 pt-12 pb-20 md:pt-14 md:pb-28">
          <Container className="max-w-6xl">
            <div className="mb-10 flex items-center gap-3">
              <span className="label">{project.galleryLabel ?? "App screens"}</span>
              <span aria-hidden className="h-px flex-1 bg-border" />
            </div>
            <ProjectImageGallery
              images={project.uiImages}
              titles={project.uiImageTitles}
              projectTitle={project.title}
              aspect={project.galleryAspect}
              layout={project.galleryLayout}
            />
          </Container>
        </Section>
      )}
    </>
  );
}
