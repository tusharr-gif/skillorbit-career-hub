import { Link } from "@tanstack/react-router";
import { Orbit } from "lucide-react";

const columns = [
  {
    title: "Learn",
    links: [
      { label: "Courses", href: "/courses" },
      { label: "Practice", href: "/practice" },
      { label: "Quizzes", href: "/practice" },
      { label: "AI Mock Interviews", href: "/opportunities" },
    ],
  },
  {
    title: "Opportunities",
    links: [
      { label: "Internships", href: "/internships" },
      { label: "Hackathons", href: "/hackathons" },
      { label: "Jobs", href: "/jobs" },
      { label: "All Opportunities", href: "/opportunities" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/opportunities" },
      { label: "Careers", href: "/jobs" },
      { label: "Hire from SkillOrbit", href: "/jobs" },
      { label: "Contact Support", href: "/opportunities" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-xl text-white">
                <Orbit className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-navy">
                Skill<span className="text-gradient-brand">Orbit</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-soft">
              The student career development platform — learn, practice, compete and get hired,
              all in one place.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-extrabold tracking-widest text-navy uppercase">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm font-semibold text-navy-soft transition-colors hover:text-royal"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs font-semibold text-navy-soft">
            © 2026 SkillOrbit. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs font-semibold text-navy-soft hover:text-royal">
              Privacy Policy
            </a>
            <a href="#" className="text-xs font-semibold text-navy-soft hover:text-royal">
              Terms of Service
            </a>
            <a href="#" className="text-xs font-semibold text-navy-soft hover:text-royal">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
