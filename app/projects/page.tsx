import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Vik Vang",
  description: "Things I've built.",
};

const projects = [
  {
    title: "Project Alpha",
    description:
      "A brief description of what this project does and why it matters.",
    tags: ["React", "TypeScript", "AI"],
    link: "#",
  },
  {
    title: "Project Beta",
    description:
      "Another project with a short explanation of the problem it solves.",
    tags: ["Swift", "iOS", "SwiftUI"],
    link: "#",
  },
  {
    title: "Project Gamma",
    description:
      "Something creative — could be a tool, an app, or an experiment.",
    tags: ["Python", "FastAPI", "ML"],
    link: "#",
  },
];

export default function ProjectsPage() {
  return (
    <main>
      <section className="mb-16 animate-in-delay-1">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Projects
        </h1>
        <p className="mt-3 text-muted text-[15px] leading-relaxed">
          A selection of things I&apos;ve built, shipped, or am currently working on.
        </p>
      </section>

      <section className="animate-in-delay-2">
        <div className="space-y-8">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              className="group block rounded-lg border border-border p-5 transition-colors hover:border-foreground/20"
            >
              <h3 className="font-medium group-hover:underline">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-foreground/[0.05] px-2.5 py-0.5 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
