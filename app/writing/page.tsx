import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing — Vik Vang",
  description: "Thoughts, essays, and notes.",
};

const posts = [
  {
    title: "On building things nobody asked for",
    date: "2026-02-20",
    description:
      "Why the best products often start as something no one requested.",
    slug: "#",
  },
  {
    title: "Lessons from shipping fast",
    date: "2026-01-15",
    description:
      "What I learned from compressing a 3-month timeline into 3 weeks.",
    slug: "#",
  },
  {
    title: "The case for taste in engineering",
    date: "2025-12-01",
    description:
      "Technical skill is table stakes. Taste is the differentiator.",
    slug: "#",
  },
  {
    title: "How I think about side projects",
    date: "2025-10-10",
    description:
      "A framework for deciding what to build and when to walk away.",
    slug: "#",
  },
];

export default function WritingPage() {
  return (
    <main>
      <section className="mb-16 animate-in-delay-1">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Writing
        </h1>
        <p className="mt-3 text-muted text-[15px] leading-relaxed">
          Occasional thoughts on building, learning, and everything in between.
        </p>
      </section>

      <section className="animate-in-delay-2">
        <div className="space-y-1">
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.slug}
              className="group flex flex-col gap-1 rounded-lg px-3 py-4 -mx-3 transition-colors hover:bg-foreground/[0.03]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-medium group-hover:underline">
                  {post.title}
                </h3>
                <time className="shrink-0 text-sm text-muted tabular-nums">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </div>
              <p className="text-sm text-muted">{post.description}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
