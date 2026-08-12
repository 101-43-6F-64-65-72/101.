import { ProjectPresentation } from "@/components/project-presentation";
import { defaultTwitter } from "@/lib/site-metadata";
export const metadata = { title: "StudentCenter presentation", description: "A presentation mode for StudentCenter based on documented project evidence.", alternates: { canonical: "/projects/studentcenter/presentation" }, openGraph: { title: "StudentCenter presentation", description: "A presentation mode for StudentCenter based on documented project evidence.", type: "website" }, twitter: { ...defaultTwitter, title: "StudentCenter presentation", description: "A presentation mode for StudentCenter based on documented project evidence." } };
export default function StudentCenterPresentationPage() { return <ProjectPresentation />; }
