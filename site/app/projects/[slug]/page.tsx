import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { StudentCenterShowcase } from "@/components/studentcenter-showcase";
import { GenericProjectShowcase } from "@/components/generic-project-showcase";
import { projects } from "@/content/projects";
import { defaultTwitter } from "@/lib/site-metadata";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) { 
  const { slug } = await params; 
  const project = projects.find((item) => item.slug === slug); 
  const title = project?.seo.title ?? "Project";
  const description = project?.seo.description;
  return { 
    title, 
    description, 
    alternates: { canonical: `/projects/${slug}` }, 
    openGraph: { title, description },
    twitter: {
      ...defaultTwitter,
      title,
      description,
    },
  }; 
}
export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) { 
  const { slug } = await params; 
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: project.name,
          description: project.seo.description,
          applicationCategory: project.category,
          operatingSystem: "Web",
        }}
      />
      {slug === "studentcenter" ? <StudentCenterShowcase /> : <GenericProjectShowcase project={project} />}
    </>
  );
}
