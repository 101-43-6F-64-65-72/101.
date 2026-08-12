import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { team } from "@/content/team";
import { defaultTwitter } from "@/lib/site-metadata";

export function generateStaticParams() {
  return team.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">) {
  const { slug } = await params;
  const member = team.find((item) => item.slug === slug);
  if (!member) return { title: "Team member" };

  return {
    title: member.name,
    description: member.bio,
    alternates: { canonical: `/team/${slug}` },
    openGraph: {
      type: "profile",
      title: `${member.name} — 101`,
      description: member.bio,
    },
    twitter: {
      ...defaultTwitter,
      title: `${member.name} — 101`,
      description: member.bio,
    },
  };
}

export default async function TeamProfilePage({ params }: PageProps<"/team/[slug]">) {
  const { slug } = await params;
  const member = team.find((item) => item.slug === slug);
  if (!member) notFound();

  return (
    <section className="py-16 sm:py-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: member.name,
          description: member.bio,
          jobTitle: member.role,
        }}
      />
      <div className="page-grid">
        <article className="col-span-full lg:col-span-8">
          <span
            className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--surface-muted)] font-mono text-xl text-[var(--accent)]"
            aria-hidden="true"
          >
            {member.name
              .split(" ")
              .map((word) => word[0])
              .join("")}
          </span>
          <p className="eyebrow mt-6">{member.role}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">{member.name}</h1>
          <p className="mt-2 text-[var(--muted)]">{member.school}</p>
          <p className="mt-8 max-w-2xl text-xl leading-8 text-[var(--muted)]">{member.bio}</p>
          <h2 className="mt-12 text-xl font-semibold">Technical skills</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {member.skills.map((skill) => (
              <span className="tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
          <h2 className="mt-12 text-xl font-semibold">Project involvement</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {member.projects.map((project) => (
              <Link className="button-secondary" href={`/projects/${project}`} key={project}>
                {project}
              </Link>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
