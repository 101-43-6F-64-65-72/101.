import type { Metadata } from "next";

export const siteName = "101";
export const siteDescription = "A student developer collective building useful digital systems.";

export const defaultTwitter = {
  card: "summary" as const,
};

export function withOpenGraph(
  title: string,
  description: string,
  extra?: Metadata["openGraph"],
): Metadata["openGraph"] {
  return { type: "website", title, description, ...extra };
}
