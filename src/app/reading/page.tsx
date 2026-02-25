import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reading — Your Name",
  description: "Books and articles that shaped my thinking.",
};

const books = [
  {
    title: "Zero to One",
    author: "Peter Thiel",
    note: "The best book on startups. Every contrarian truth starts here.",
    year: "2025",
  },
  {
    title: "The Beginning of Infinity",
    author: "David Deutsch",
    note: "Reframed how I think about progress, knowledge, and optimism.",
    year: "2025",
  },
  {
    title: "Siddhartha",
    author: "Hermann Hesse",
    note: "A reminder that wisdom can't be taught — only experienced.",
    year: "2025",
  },
  {
    title: "The Hard Thing About Hard Things",
    author: "Ben Horowitz",
    note: "The most honest book about what building a company actually feels like.",
    year: "2024",
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    note: "Timeless. I re-read this every year.",
    year: "2024",
  },
  {
    title: "Why We Sleep",
    author: "Matthew Walker",
    note: "Changed my relationship with sleep forever.",
    year: "2024",
  },
  {
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    note: "A distillation of the best mental models for wealth and happiness.",
    year: "2024",
  },
];

export default function ReadingPage() {
  return (
    <div className="space-y-12">
      <section className="animate-fade-in">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Reading
        </h1>
        <p className="mt-3 text-muted">
          Books and ideas that shaped my thinking. Updated as I go.
        </p>
      </section>

      <section className="animate-fade-in stagger-1 space-y-6">
        {books.map((book) => (
          <div
            key={book.title}
            className="border-b border-border pb-5 last:border-0"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-medium">{book.title}</h2>
              <span className="shrink-0 text-xs text-muted">{book.year}</span>
            </div>
            <p className="text-sm text-muted">{book.author}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {book.note}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
