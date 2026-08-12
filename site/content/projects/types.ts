export type ProjectLink = { label: string; href: string | null };
export type ProjectGalleryItem = { id: string; src: string; alt: string; kind: "ui" | "architecture" | "database" | "workflow" | "photo" | "presentation"; title?: string; description?: string; source?: string; caption?: string };
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  summary: string;
  status: string;
  category: string;
  featured: boolean;
  cover: string | null;
  stack: readonly string[];
  team: readonly string[];
  links: { live: ProjectLink; repository: ProjectLink; documentation: ProjectLink; gallery: ProjectLink };
  metrics: readonly string[];
  documentation: { available: boolean; route: string | null };
  gallery: readonly ProjectGalleryItem[];
  seo: { title: string; description: string };
  // Extended properties for showcase
  overview?: { label: string; value: string; }[];
  features?: string[];
  technologies?: string[];
  technicalHighlights?: string[];
  workflows?: string[][];
};
