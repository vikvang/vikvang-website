import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Nav from "@/components/nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Name",
  description: "Personal website — builder, thinker, maker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="mx-auto max-w-3xl px-6 py-12 sm:px-8 sm:py-16">
          <Nav />
          <main className="mt-16 sm:mt-24">{children}</main>
          <footer className="mt-24 border-t border-border pt-8 pb-12">
            <p className="text-sm text-muted">
              &copy; {new Date().getFullYear()} Your Name. All rights reserved.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
