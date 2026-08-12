import type { MetadataRoute } from "next";
import { docs } from "@/content/docs";
import { locales } from "@/content/locales/ui";
import { projects } from "@/content/projects";
import { studentCenterDocs } from "@/content/projects/studentcenter/docs";
import { team } from "@/content/team";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: "/", lastModified },
    { url: "/about", lastModified },
    { url: "/contact", lastModified },
    { url: "/docs", lastModified },
    { url: "/projects", lastModified },
    { url: "/search", lastModified },
    { url: "/team", lastModified },
  ];

  for (const locale of locales) {
    entries.push({ url: `/${locale}`, lastModified });
  }

  for (const doc of docs) {
    entries.push({ url: `/docs/${doc.slug}`, lastModified });
  }

  for (const project of projects) {
    entries.push({ url: `/projects/${project.slug}`, lastModified });
    entries.push({ url: `/projects/${project.slug}/gallery`, lastModified });

    if (project.slug === "studentcenter") {
      entries.push({ url: "/projects/studentcenter/presentation", lastModified });
      for (const doc of studentCenterDocs) {
        entries.push({ url: `/projects/studentcenter/docs/${doc.slug}`, lastModified });
      }
    }
  }

  for (const member of team) {
    entries.push({ url: `/team/${member.slug}`, lastModified });
  }

  return entries;
}
