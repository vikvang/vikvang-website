import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Writing — Your Name",
  description: "Thoughts on building, technology, and life.",
};

const posts = [
  {
    slug: "#",
    title: "Why I dropped everything to build this",
    date: "2026-02-01",
    description:
      "The story behind leaving a comfortable path to pursue something uncertain but meaningful.",
  },
  {
    slug: "#",
    title: "How to design your career like a startup",
    date: "2025-12-15",
    description:
      "Treating your career as a series of experiments rather than a linear path.",
  },
  {
    slug: "#",
    title: "The case for building in public",
    date: "2025-10-20",
    description:
      "Why sharing your process — including the failures — creates compounding returns.",
  },
  {
    slug: "#",
    title: "Notes on speed",
    date: "2025-08-05",
    description:
      "Speed is a habit. Some thoughts on moving fast without breaking things.",
  },
  {
    slug: "#",
    title: "What I learned reading 50 books this year",
    date: "2025-06-10",
    description:
      "A synthesis of the most impactful ideas from a year of deliberate reading.",
  },
];

export default function WritingPage() {
  return (
    <div className="space-y-12">
      <section className="animate-fade-in">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Writing
        </h1>
        <p className="mt-3 text-muted">
          Long-form thoughts on building, learning, and life.
        </p>
      </section>

      <section className="animate-fade-in stagger-1 space-y-8">
        {posts.map((post) => (
          <article
            key={post.title}
            className="group border-b border-border pb-6 last:border-0"
          >
            <Link href={post.slug} className="block">
              <time className="text-xs text-muted">{post.date}</time>
              <h2 className="mt-1 text-lg font-medium group-hover:underline underline-offset-4">
                {post.title}
              </h2>
              <p className="mt-1 text-sm text-muted">{post.description}</p>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
