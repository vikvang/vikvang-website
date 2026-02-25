import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Deep Dives — Your Name",
  description: "In-depth explorations of topics I care about.",
};

const dives = [
  {
    slug: "#",
    title: "The future of personal health infrastructure",
    date: "2026-01-15",
    description:
      "A deep look at how continuous monitoring, AI, and preventive medicine will reshape healthcare from the ground up.",
    tags: ["health", "technology"],
  },
  {
    slug: "#",
    title: "Why most education systems fail — and what to build instead",
    date: "2025-11-01",
    description:
      "An exploration of self-directed learning, apprenticeships, and what the best builders have in common.",
    tags: ["education", "building"],
  },
  {
    slug: "#",
    title: "Taste as a competitive advantage",
    date: "2025-09-10",
    description:
      "How aesthetic sensibility compounds over time and why the best companies are obsessed with design.",
    tags: ["design", "startups"],
  },
  {
    slug: "#",
    title: "Consciousness, computation, and the hard problem",
    date: "2025-07-20",
    description:
      "Notes from reading everything I could find on the intersection of neuroscience, philosophy, and AI.",
    tags: ["neuroscience", "philosophy"],
  },
];

export default function DeepDivesPage() {
  return (
    <div className="space-y-12">
      <section className="animate-fade-in">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Deep Dives
        </h1>
        <p className="mt-3 text-muted">
          Longer explorations into topics I obsess over.
        </p>
      </section>

      <section className="animate-fade-in stagger-1 space-y-8">
        {dives.map((dive) => (
          <article
            key={dive.title}
            className="group border-b border-border pb-6 last:border-0"
          >
            <Link href={dive.slug} className="block">
              <time className="text-xs text-muted">{dive.date}</time>
              <h2 className="mt-1 text-lg font-medium group-hover:underline underline-offset-4">
                {dive.title}
              </h2>
              <p className="mt-1 text-sm text-muted">{dive.description}</p>
              <div className="mt-3 flex gap-2">
                {dive.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
