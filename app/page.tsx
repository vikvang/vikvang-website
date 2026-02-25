export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="mb-20 animate-in-delay-1">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Vik Vang
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          Building things at the intersection of software, design, and whatever
          feels right.
        </p>
      </section>

      {/* About */}
      <section className="mb-20 animate-in-delay-2">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-widest text-muted">
          About
        </h2>
        <ul className="space-y-4 text-[15px] leading-relaxed">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
            <span>
              Currently building{" "}
              <a href="#" className="underline font-medium">
                something new
              </a>
              . Previously shipped products across mobile and web.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
            <span>
              I like creating things — software, ideas, experiences. Startups
              are interesting because they make creation scalable.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
            <span>
              I believe in learning by doing. Most of what I know came from
              building, breaking, and rebuilding.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
            <span>
              Based in [your city]. Always open to meeting interesting people.
            </span>
          </li>
        </ul>
      </section>

      {/* Interests */}
      <section className="mb-20 animate-in-delay-3">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-widest text-muted">
          Interests
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-medium">Software & product</h3>
            <p className="mt-1 text-[15px] text-muted leading-relaxed">
              Full-stack development, iOS, AI/ML, developer tools. I care about
              craft and the details that make products feel alive.
            </p>
          </div>
          <div>
            <h3 className="font-medium">Design & aesthetics</h3>
            <p className="mt-1 text-[15px] text-muted leading-relaxed">
              The world needs more beautiful things. Good design is invisible;
              great design is unforgettable.
            </p>
          </div>
          <div>
            <h3 className="font-medium">Health & performance</h3>
            <p className="mt-1 text-[15px] text-muted leading-relaxed">
              Fitness, nutrition, sleep optimization. The body is the
              foundation for everything else.
            </p>
          </div>
          <div>
            <h3 className="font-medium">And more</h3>
            <p className="mt-1 text-[15px] text-muted leading-relaxed">
              Music, architecture, great books, exploring new cities, cooking,
              and whatever rabbit hole I fall into next.
            </p>
          </div>
        </div>
      </section>

      {/* North Star */}
      <section className="mb-20 animate-in-delay-4">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-widest text-muted">
          North Star
        </h2>
        <p className="text-xl font-medium italic leading-relaxed">
          Build things that matter, stay curious, and leave things better than
          you found them.
        </p>
      </section>

      {/* Dreams */}
      <section className="mb-20 animate-in-delay-4">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-widest text-muted">
          Dreams
        </h2>
        <ol className="list-decimal list-inside space-y-3 text-[15px] leading-relaxed">
          <li>Build a product used by millions</li>
          <li>Start a company that solves a real problem</li>
          <li>Write something that helps someone see the world differently</li>
          <li>Create a space — physical or digital — where people come alive</li>
          <li>Never stop learning</li>
        </ol>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-8 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} Vik Vang</p>
      </footer>
    </main>
  );
}
