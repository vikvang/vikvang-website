export default function Home() {
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Your Name
        </h1>
        <div className="mt-4 flex items-center gap-2 text-lg text-muted">
          <span>musings on</span>
          <span className="relative h-7 overflow-hidden">
            <span className="animate-rotate-words flex flex-col">
              <span className="h-7 leading-7">building things</span>
              <span className="h-7 leading-7">design</span>
              <span className="h-7 leading-7">technology</span>
              <span className="h-7 leading-7">health</span>
              <span className="h-7 leading-7">life</span>
            </span>
          </span>
        </div>
      </section>

      {/* North Star */}
      <section className="animate-fade-in stagger-1">
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
          North Star
        </h2>
        <p className="mt-3 text-xl font-medium leading-relaxed">
          Build beautiful things &mdash; physical &amp; digital &mdash; that
          change the world.
        </p>
      </section>

      {/* About */}
      <section className="animate-fade-in stagger-2">
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
          About
        </h2>
        <div className="mt-4 space-y-3 text-base leading-relaxed">
          <p>
            Hi, I&apos;m <span className="font-medium">Your Name</span>.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-muted">
            <li>
              Currently building{" "}
              <a href="#" className="text-foreground underline underline-offset-4 hover:text-accent">
                Something Cool
              </a>
              , a company doing interesting things.
            </li>
            <li>
              Previously worked on{" "}
              <a href="#" className="text-foreground underline underline-offset-4 hover:text-accent">
                Another Thing
              </a>{" "}
              and{" "}
              <a href="#" className="text-foreground underline underline-offset-4 hover:text-accent">
                Yet Another
              </a>
              .
            </li>
            <li>
              I studied computer science at a university. I like creating things
              &mdash; writing, software, startups.
            </li>
            <li>
              I see startups as the art form of capitalism, and life as the
              ultimate art form.
            </li>
          </ul>
        </div>
      </section>

      {/* Passions / Interests */}
      <section className="animate-fade-in stagger-3">
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
          Passions
        </h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {[
            {
              title: "Design & beautiful products",
              description:
                "The world needs more beautiful things. There's alpha in taste.",
            },
            {
              title: "Health & longevity",
              description:
                "Health is a tool to enhance human capabilities. Optimizing for athleticism as the balance between aesthetics and functionality.",
            },
            {
              title: "Neuroscience & intelligence",
              description:
                "Computation, consciousness, and philosophy — where they all intersect.",
            },
            {
              title: "Education & talent",
              description:
                "To change history, we should change how people learn. Especially early development where critical behaviors solidify.",
            },
          ].map((passion) => (
            <div key={passion.title}>
              <h3 className="font-medium">{passion.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {passion.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dreams */}
      <section className="animate-fade-in stagger-4">
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
          Dreams
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed">
          <li>Build a company that matters</li>
          <li>Help 10 people build 10 great companies</li>
          <li>Write something that outlasts me</li>
          <li>Build a city</li>
          <li>Never stop learning</li>
        </ol>
      </section>

      {/* How I Learn */}
      <section className="animate-fade-in stagger-5">
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
          How I Learn
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Building things. Asking questions. Debating answers. Observing the
          world. I believe self-directed learning trumps formal education. The
          limit of human ability is higher than we think.
        </p>
      </section>

      {/* Newsletter CTA */}
      <section className="animate-fade-in stagger-6 rounded-lg border border-border p-6">
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
          Newsletter
        </h2>
        <p className="mt-3 text-base leading-relaxed">
          Subscribe for occasional thoughts on building, learning, and life.
        </p>
        <form className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 rounded-md border border-border bg-transparent px-4 py-2 text-sm outline-none placeholder:text-muted focus:border-foreground"
          />
          <button
            type="submit"
            className="rounded-md bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
