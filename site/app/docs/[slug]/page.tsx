import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { docs } from "@/content/docs";
import { defaultTwitter } from "@/lib/site-metadata";

export function generateStaticParams() {
  return docs.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/docs/[slug]">) {
  const { slug } = await params;
  const doc = docs.find((item) => item.slug === slug);
  const title = doc?.title ?? "Documentation";
  const description = doc?.description;

  return {
    title,
    description,
    alternates: { canonical: `/docs/${slug}` },
    openGraph: {
      type: "article",
      title: `${title} — 101`,
      description,
    },
    twitter: {
      ...defaultTwitter,
      title: `${title} — 101`,
      description,
    },
  };
}

export default async function DocPage({ params }: PageProps<"/docs/[slug]">) {
  const { slug } = await params;
  const doc = docs.find((item) => item.slug === slug);
  if (!doc) notFound();

  return (
    <article className="py-16 sm:py-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: doc.title,
          description: doc.description,
          articleSection: doc.category,
        }}
      />
      <div className="page-grid">
        <div className="col-span-full lg:col-span-8">
          <p className="eyebrow">{doc.category}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">{doc.title}</h1>
          <p className="mt-6 text-xl leading-8 text-[var(--muted)]">{doc.description}</p>
          <hr className="my-10" />
          <p className="leading-8 text-[var(--muted)]">
            This documentation route is ready for MDX-backed content in the next phase. The content directory is
            deliberately separate from the page template so new documents do not change core UI architecture.
          </p>
        </div>
      </div>
    </article>
  );
}
