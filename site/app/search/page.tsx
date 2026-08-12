import { SearchPageClient } from "@/components/search-page";
import { defaultTwitter, withOpenGraph } from "@/lib/site-metadata";

export const metadata = {
  title: "Search",
  description: "Search projects, documentation, and team profiles across the 101 platform.",
  alternates: { canonical: "/search" },
  openGraph: withOpenGraph("Search — 101", "Search projects, documentation, and team profiles across the 101 platform."),
  twitter: {
    ...defaultTwitter,
    title: "Search — 101",
    description: "Search projects, documentation, and team profiles across the 101 platform.",
  },
};

export default function SearchPage() {
  return <SearchPageClient />;
}
