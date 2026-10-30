import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Orbit } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Practice", href: "/practice" },
  { label: "Internships", href: "/internships" },
  { label: "Hackathons", href: "/hackathons" },
  { label: "Jobs", href: "/jobs" },
  { label: "Opportunities", href: "/opportunities" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-nav sticky top-0 z-50 border-b border-border/70">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md shadow-royal/25">
            <Orbit className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-navy">
            Skill<span className="text-gradient-brand">Orbit</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-navy-soft transition-colors hover:bg-sky-soft hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-sky-soft"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-gradient-brand rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet/25 transition-transform hover:scale-[1.03] active:scale-95"
          >
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy transition-colors hover:bg-sky-soft lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "grid overflow-hidden border-t border-border/70 transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] border-t-0 opacity-0",
        )}
      >
        <div className="min-h-0">
          <div className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-soft transition-colors hover:bg-sky-soft hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-3 px-3 pb-2">
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-border px-4 py-2.5 text-center text-sm font-semibold text-navy"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setOpen(false)}
                className="bg-gradient-brand flex-1 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
