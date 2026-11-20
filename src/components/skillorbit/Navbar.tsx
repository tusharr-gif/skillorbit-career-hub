import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Menu,
  X,
  Flame,
  Bell,
  Shield,
  BookOpen,
  HelpCircle,
  Mic,
  Award,
  Sparkles,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { AdminPanelModal } from "./AdminPanelModal";
import { cn } from "@/lib/utils";

const simpleFlowTabs = [
  { label: "1. Course", href: "/courses", icon: BookOpen, tag: "Learn" },
  { label: "2. Test", href: "/assessments", icon: HelpCircle, tag: "Quiz" },
  { label: "3. AI Interview", href: "/interview", icon: Mic, tag: "Voice" },
  { label: "4. Progress Card", href: "/dashboard", icon: Award, tag: "Report" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/90 shadow-sm w-full">
        {/* Main Clean Navigation Bar */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 gap-2 sm:gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C4980] text-white shadow-md shadow-blue-900/20 font-black text-lg">
                SO
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl font-black tracking-tight text-[#1C4980]">
                  Skill<span className="text-[#0073E6]">Orbit</span>
                  <span className="ml-1 inline-block h-2 w-2 rounded-full bg-[#FFC500]" />
                </span>
                <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">
                  Learning ➔ Certification Flow
                </span>
              </div>
            </Link>
          </div>

          {/* Center 4-Step Simplified Flow Stepper Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            {simpleFlowTabs.map((tab, idx) => {
              const Icon = tab.icon;
              const isCurrent = currentPath === tab.href;

              return (
                <div key={tab.label} className="flex items-center">
                  <Link
                    to={tab.href}
                    className={cn(
                      "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition-all",
                      isCurrent
                        ? "bg-[#1C4980] text-white shadow-sm ring-2 ring-[#0073E6]/30"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#1C4980]",
                    )}
                  >
                    <Icon className={cn("h-3.5 w-3.5", isCurrent ? "text-[#FFC500]" : "text-slate-400")} />
                    <span>{tab.label}</span>
                  </Link>

                  {idx < simpleFlowTabs.length - 1 && (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-300 mx-0.5 shrink-0" />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Controls: Streak, Student Profile & Admin Switch */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Admin Switcher */}
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
            >
              <Shield className="h-3.5 w-3.5 text-slate-500" />
              <span>Admin</span>
            </button>

            {/* Streak Badge */}
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-amber-300 bg-[#FFC500]/15 px-2.5 py-1 text-xs font-black text-amber-900 shadow-sm shrink-0">
              <Flame className="h-3.5 w-3.5 fill-[#FFC500] text-amber-600" />
              <span>18d</span>
            </div>

            {/* Student Profile Pill */}
            <Link
              to="/dashboard"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pr-3 pl-1 shadow-sm hover:border-[#1C4980]/40 transition-all shrink-0 cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C4980] text-xs font-black text-white shrink-0">
                AS
              </span>
              <div className="hidden lg:block text-left leading-none">
                <p className="text-xs font-black text-slate-900">Aman Sharma</p>
                <p className="text-[9px] font-bold text-[#0073E6]">SY CSE · Sem 4</p>
              </div>
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 md:hidden shrink-0"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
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
            <div className="flex flex-col gap-1.5 px-4 py-3">
              <div className="mb-2 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C4980] text-xs font-black text-white">
                    AS
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Aman Sharma</p>
                    <p className="text-[10px] text-slate-500">B.Tech Computer Science (SY)</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-[#FFC500]/20 px-2.5 py-0.5 text-xs font-black text-amber-900">
                  <Flame className="h-3 w-3 fill-[#FFC500] text-amber-600" />
                  18d
                </span>
              </div>

              <div className="space-y-1">
                {simpleFlowTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Link
                      key={tab.label}
                      to={tab.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-black text-slate-700 hover:bg-slate-50 hover:text-[#1C4980]"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-[#0073E6]" />
                        <span>{tab.label}</span>
                      </div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {tab.tag}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setAdminOpen(true);
                }}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-100 py-2 text-xs font-bold text-slate-800"
              >
                Open Admin Panel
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
