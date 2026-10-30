import { Link } from "@tanstack/react-router";
import { ArrowLeft, type LucideIcon } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

/**
 * Shared shell for section pages that are stubs while the homepage is the
 * focus. Keeps brand consistency and gives each route its own heading.
 */
export function SectionPage({
  icon: Icon,
  title,
  description,
  ctaLabel,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  ctaLabel: string;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="max-w-xl text-center">
          <span className="bg-gradient-brand-soft mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-border">
            <Icon className="h-9 w-9 text-royal" />
          </span>
          <h1 className="font-display mt-6 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-navy-soft">{description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/signup"
              className="bg-gradient-brand rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet/25 transition-transform hover:scale-[1.03]"
            >
              {ctaLabel}
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-bold text-navy transition-colors hover:bg-sky-soft"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
