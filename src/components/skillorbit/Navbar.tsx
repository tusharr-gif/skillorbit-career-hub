import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Menu,
  X,
  Search,
  Flame,
  Bell,
  Shield,
  Trophy,
  Briefcase,
  GraduationCap,
  Code2,
  Mic,
  Award,
  Sparkles,
  Zap,
} from "lucide-react";
import { AdminPanelModal } from "./AdminPanelModal";
import { cn } from "@/lib/utils";

const unstopNavTabs = [
  { label: "Dashboard", href: "/" },
  { label: "L&P", href: "/lp" },
  { label: "Compete", href: "/hackathons" },
  { label: "Internships", href: "/internships" },
  { label: "Jobs", href: "/jobs" },
  { label: "AI Interview", href: "/interview" },
  { label: "Leaderboard", href: "/leaderboard" },
];

const unstopCategoryStrip = [
  { label: "All Opportunities", href: "/opportunities", icon: Sparkles, tint: "bg-blue-50 text-royal" },
  { label: "L&P (Learn & Practice)", href: "/lp", icon: Code2, tint: "bg-blue-50 text-royal" },
  { label: "Hackathons", href: "/hackathons", icon: Trophy, tint: "bg-purple-50 text-violet" },
  { label: "Paid Internships", href: "/internships", icon: Briefcase, tint: "bg-emerald-50 text-emerald-700" },
  { label: "Campus Jobs", href: "/jobs", icon: Zap, tint: "bg-amber-50 text-amber-800" },
  { label: "Quizzes & Tests", href: "/assessments", icon: Award, tint: "bg-sky-50 text-royal" },
  { label: "AI Mock Voice", href: "/interview", icon: Mic, tint: "bg-violet-50 text-violet" },
  { label: "Leaderboard", href: "/leaderboard", icon: Trophy, tint: "bg-amber-50 text-amber-800" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/90 shadow-sm">
        {/* Top Unstop-style Navigation Bar */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 gap-4">
          {/* Logo & Search Bar */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C4980] text-white shadow-md shadow-blue-900/20 font-black text-lg">
                U
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl font-black tracking-tight text-[#1C4980]">
                  Skill<span className="text-[#0073E6]">Orbit</span>
                  <span className="ml-1 inline-block h-2 w-2 rounded-full bg-[#FFC500]" />
                </span>
                <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">
                  Career Ecosystem
                </span>
              </div>
            </Link>

            {/* Unstop Global Search Bar */}
            <div className="hidden lg:flex items-center relative w-64 xl:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Hackathons, Internships, Jobs..."
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0073E6]/25 transition-all"
              />
            </div>
          </div>

          {/* Center Navigation Links (Unstop Categories: Learn, Practice, Compete, Jobs, etc.) */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {unstopNavTabs.map((tab) => (
              <Link
                key={tab.label}
                to={tab.href}
                className="rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#1C4980]"
              >
                {tab.label}
              </Link>
            ))}
          </div>

          {/* Right Controls: Streak, Notifications, Student Profile & Admin Switch */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Admin Switcher */}
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Shield className="h-3.5 w-3.5 text-slate-500" />
              <span>Admin Mode</span>
            </button>

            {/* Streak Badge with Unstop Yellow */}
            <div className="flex items-center gap-1.5 rounded-full border border-amber-300 bg-[#FFC500]/15 px-3 py-1 text-xs font-black text-amber-900 shadow-sm">
              <Flame className="h-3.5 w-3.5 fill-[#FFC500] text-amber-600" />
              <span>18d Streak</span>
            </div>

            {/* Notifications Bell */}
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-full border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 shadow-sm"
              onClick={() =>
                alert("3 updates: Zenpay application shortlisted, DSA Quiz graded (92%), Hackathon kickoff tomorrow.")
              }
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black text-white">
                3
              </span>
            </button>

            {/* Student Profile Pill */}
            <Link
              to="/"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pr-3 pl-1 shadow-sm hover:border-[#1C4980]/40 transition-all"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C4980] text-xs font-black text-white">
                ST
              </span>
              <div className="text-left leading-none">
                <p className="text-xs font-black text-slate-900">Student Profile</p>
                <p className="text-[9px] font-bold text-[#0073E6]">PICT Pune · SY CS</p>
              </div>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Unstop Sub-Header Category Strip (Iconic horizontal quick navigation) */}
        <div className="border-t border-slate-100 bg-[#F8FAFC] px-3 sm:px-6 lg:px-8 py-2 overflow-x-auto scrollbar-none">
          <div className="mx-auto flex max-w-7xl items-center gap-2">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider shrink-0 mr-1 hidden sm:inline">
              Explore Unstop:
            </span>
            {unstopCategoryStrip.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="whitespace-nowrap flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-2xs hover:border-[#0073E6] hover:text-[#0073E6] transition-all"
              >
                <span className={cn("p-1 rounded-full", item.tint)}>
                  <item.icon className="h-3 w-3" />
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div
          className={cn(
            "grid overflow-hidden border-t border-slate-200 transition-all duration-300 md:hidden bg-white",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] border-t-0 opacity-0",
          )}
        >
          <div className="min-h-0">
            <div className="flex flex-col gap-1 px-4 py-3">
              <div className="mb-2 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C4980] text-xs font-black text-white">
                    ST
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Student Profile</p>
                    <p className="text-[10px] text-slate-500">PICT Pune · SY CS (Sem 4)</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-[#FFC500]/20 px-2.5 py-0.5 text-xs font-black text-amber-900">
                  <Flame className="h-3 w-3 fill-[#FFC500] text-amber-600" />
                  18d
                </span>
              </div>

              {unstopNavTabs.map((tab) => (
                <Link
                  key={tab.label}
                  to={tab.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-[#1C4980]"
                >
                  {tab.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setAdminOpen(true);
                }}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-100 py-2 text-xs font-bold text-slate-800"
              >
                Open Admin Moderation Panel
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Admin Panel Modal */}
      <AdminPanelModal isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
}
