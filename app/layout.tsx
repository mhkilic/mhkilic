import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "mhk-web | Personal Portfolio",
  description: "Developer, Musician & Maker — mobile apps, audio tools, and projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        {/* Shared Navigation Bar */}
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            
            <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link href="/" className="transition hover:text-teal-600">
                Home
              </Link>
              <Link href="/projects" className="transition hover:text-teal-600">
                Projects
              </Link>
            </div>
          </nav>
        </header>

        {/* Active Page Content */}
        <div className="flex-1">{children}</div>

        {/* Shared Footer */}
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
          Built with Next.js & Tailwind CSS
        </footer>
      </body>
    </html>
  );
}