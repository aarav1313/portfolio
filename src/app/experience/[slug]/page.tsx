import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getExperienceBySlug, getAllExperienceSlugs } from "@/data/experience";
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

  const paragraphs = company.content.trim().split("\n\n").filter(Boolean);

  const renderContent = () => {
    const nodes: React.ReactNode[] = [];
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        nodes.push(
          <ul key={nodes.length} className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6 pl-2">
            {listItems.map((item, j) => (
              <li key={j}>{item}</li>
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
          <h3 key={nodes.length} className="text-lg font-semibold text-foreground mt-8 mb-3">
            {para}
          </h3>
        );
      } else if (para.startsWith("• ")) {
        listItems.push(para.slice(2).trim());
      } else {
        flushList();
        nodes.push(
          <p key={nodes.length} className="text-muted-foreground leading-relaxed mb-6">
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
      <Section className="pt-28 pb-16">
        <Container>
          <Link
            href="/#experience"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to experience
          </Link>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 lg:items-start max-w-4xl">
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
                <div className="relative w-24 h-24 shrink-0">
                  <Image
                    src={company.logo}
                    alt={company.company}
                    fill
                    className="object-contain"
                    sizes="96px"
                  />
                </div>
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
                    {company.company}
                  </h1>
                  <p className="text-lg text-muted-foreground font-medium mt-1">{company.role}</p>
                </div>
              </div>

              <div className="prose prose-neutral dark:prose-invert max-w-none">
                {renderContent()}
              </div>

              {company.images && company.images.length > 0 && (
                <div className="mt-12 pt-12 border-t border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Campaign media</h3>
                  <ImageGallery images={company.images} title={company.company} />
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
