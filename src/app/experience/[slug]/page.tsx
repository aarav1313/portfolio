import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getExperienceBySlug, getAllExperienceSlugs } from "@/data/experience";
import { accent } from "@/lib/accents";
import { ImageGallery } from "@/components/ui/ImageGallery";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllExperienceSlugs().map((slug) => ({ slug }));
}

export default async function CompanyPage({ params }: PageProps) {
  const { slug } = await params;
  const company = getExperienceBySlug(slug);
  if (!company) notFound();

  const a = accent(company.accent);
  const paragraphs = company.content.trim().split("\n\n").filter(Boolean);

  const renderContent = () => {
    const nodes: React.ReactNode[] = [];
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        nodes.push(
          <ul key={nodes.length} className="mb-6 space-y-3.5">
            {listItems.map((item, j) => (
              <li key={j} className="flex gap-3.5 leading-relaxed text-muted-foreground">
                <span
                  aria-hidden
                  className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: a.css }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
        listItems = [];
      }
    };

    for (let i = 0; i < paragraphs.length; i++) {
      const para = paragraphs[i];
      if (para === "Key Contributions") {
        flushList();
        nodes.push(
          <h3
            key={nodes.length}
            className="mt-10 mb-5 font-display text-xl font-semibold tracking-tight text-foreground"
          >
            {para}
          </h3>
        );
      } else if (para.startsWith("• ")) {
        listItems.push(para.slice(2).trim());
      } else {
        flushList();
        nodes.push(
          <p key={nodes.length} className="mb-6 leading-relaxed text-muted-foreground">
            {para}
          </p>
        );
      }
    }
    flushList();
    return nodes;
  };

  return (
    <>
      <Section className="relative overflow-hidden pt-32 pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[26rem] w-[48rem] -translate-x-1/2 rounded-full opacity-20 blur-[90px]"
          style={{ background: a.css }}
        />

        <Container className="relative">
          <Link
            href="/#experience"
            className="group mb-12 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to experience
          </Link>

          <div className="max-w-3xl">
            <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center">
              <div
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-3xl border border-border"
                style={{ background: `color-mix(in srgb, ${a.css} 10%, var(--card))` }}
              >
                <Image
                  src={company.logo}
                  alt={company.company}
                  fill
                  className={`object-contain p-4 ${company.invertLogoOnDark ? "dark:invert" : ""}`}
                  sizes="96px"
                />
              </div>
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]"
                    style={{
                      background: `color-mix(in srgb, ${a.css} 14%, transparent)`,
                      color: a.css,
                    }}
                  >
                    {company.role}
                  </span>
                  {company.period && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {company.period}
                    </span>
                  )}
                </div>
                <h1 className="font-display text-4xl font-bold tracking-[-0.02em] text-foreground sm:text-5xl">
                  {company.company}
                </h1>
                {company.blurb && (
                  <p className="mt-2 text-sm text-muted-foreground">{company.blurb}</p>
                )}
              </div>
            </div>

            <div className="max-w-none">{renderContent()}</div>

            {company.images && company.images.length > 0 && (
              <div className="mt-14 border-t border-border pt-12">
                <div className="mb-8 flex items-center gap-3">
                  <span className="label">Campaign media</span>
                  <span aria-hidden className="h-px flex-1 bg-border" />
                </div>
                <ImageGallery images={company.images} title={company.company} />
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}
