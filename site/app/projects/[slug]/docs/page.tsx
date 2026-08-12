import { redirect } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() { return [{ slug: "studentcenter" }]; }
export default async function ProjectDocsIndex({ params }: PageProps<"/projects/[slug]/docs">) { const { slug } = await params; redirect(`/projects/${slug}/docs/overview`); }
