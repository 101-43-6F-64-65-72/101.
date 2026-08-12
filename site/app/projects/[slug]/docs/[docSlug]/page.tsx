import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProjectDocsLayout } from "@/components/project-docs-layout";
import { projects } from "@/content/projects";
import { studentCenterDocs } from "@/content/projects/studentcenter/docs";
import { defaultTwitter } from "@/lib/site-metadata";

export function generateStaticParams() {
  return studentCenterDocs.map((doc) => ({ slug: "studentcenter", docSlug: doc.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]/docs/[docSlug]">) {
  const { slug, docSlug } = await params;
  const doc = studentCenterDocs.find((item) => item.slug === docSlug);
  const title = doc ? `StudentCenter: ${doc.title}` : "Documentation";

  return {
    title,
    description: doc?.description,
    alternates: { canonical: `/projects/${slug}/docs/${docSlug}` },
    openGraph: {
      title: doc ? `StudentCenter: ${doc.title}` : "StudentCenter documentation",
      description: doc?.description,
      type: "article",
    },
    twitter: {
      ...defaultTwitter,
      title,
      description: doc?.description,
    },
  };
}

export default async function ProjectDocumentationPage({ params }: PageProps<"/projects/[slug]/docs/[docSlug]">) {
  const { slug, docSlug } = await params;
  if (!projects.some((project) => project.slug === slug) || slug !== "studentcenter") notFound();
  const doc = studentCenterDocs.find((item) => item.slug === docSlug);
  if (!doc) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: doc.title,
          description: doc.description,
          articleSection: doc.group,
        }}
      />
      <ProjectDocsLayout activeSlug={docSlug} doc={doc} />
    </>
  );
}
