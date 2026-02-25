import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ProjectImageGallery } from "@/components/work/ProjectImageGallery";
import { getProjectBySlug, getAllProjectSlugs } from "@/data/projects";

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

  const paragraphs = project.content.trim().split("\n\n").filter(Boolean);

  return (
    <>
      <Section className="pt-28 pb-6">
        <Container>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 lg:items-start">
            <div className="flex-1 min-w-0 max-w-3xl">
              <div className="flex items-end gap-2 flex-wrap mb-8">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl text-foreground">
                  {project.title}
                </h1>
                {project.status && (
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground mb-1">
                    {project.status}
                  </span>
                )}
              </div>

              <div className="prose prose-neutral dark:prose-invert max-w-none">
                {paragraphs.map((para, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed mb-6">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {project.image && (
              <div className="shrink-0 flex justify-center lg:justify-end">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-2xl overflow-hidden bg-card shadow-lg">
                  <Image
                    src={project.image}
                    alt={`${project.title} logo`}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, (max-width: 1024px) 256px, 288px"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {project.uiImages.length > 0 && (
        <Section className="border-t border-border bg-muted/30 pt-8 pb-16 md:pt-10 md:pb-24">
          <Container className="max-w-6xl">
            <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-8">
              App screens
            </p>
            <ProjectImageGallery
              images={project.uiImages}
              titles={project.uiImageTitles}
              projectTitle={project.title}
            />
          </Container>
        </Section>
      )}
    </>
  );
}
