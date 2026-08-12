import { docs } from "@/content/docs";
import { projects } from "@/content/projects";
import { studentCenterDocs } from "@/content/projects/studentcenter/docs";
import { team } from "@/content/team";
export type SearchEntry = { title: string; category: string; description: string; route: string };
export const searchIndex: SearchEntry[] = [
  ...projects.map((project) => ({ title: project.name, category: "Project", description: project.description, route: `/projects/${project.slug}` })),
  ...docs.map((doc) => ({ title: doc.title, category: "Documentation", description: doc.description, route: `/docs/${doc.slug}` })),
  ...studentCenterDocs.map((doc) => ({ title: `StudentCenter: ${doc.title}`, category: `StudentCenter · ${doc.group}`, description: doc.description, route: `/projects/studentcenter/docs/${doc.slug}` })),
  ...team.map((member) => ({ title: member.name, category: "Team member", description: `${member.role} · ${member.bio}`, route: `/team/${member.slug}` })),
];
