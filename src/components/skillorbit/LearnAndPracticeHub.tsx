import { useState } from "react";
import {
  Code2,
  GraduationCap,
  Sparkles,
  Flame,
  CheckCircle2,
  BookOpen,
  Laptop,
  Terminal,
  Zap,
  ArrowRight,
  PlayCircle,
  Trophy,
} from "lucide-react";
import { CourseCategories } from "./CourseCategories";
import { FeaturedCourses } from "./FeaturedCourses";
import { UnstopPrepZone } from "./UnstopPrepZone";
import { CodingSprintModal } from "./CodingSprintModal";
import { CLanguageLearningTrack } from "./CLanguageLearningTrack";
import { cn } from "@/lib/utils";

type LPMode = "all" | "learn" | "practice";

export function LearnAndPracticeHub() {
  const [activeMode, setActiveMode] = useState<LPMode>("all");
  const [isIdeModalOpen, setIsIdeModalOpen] = useState(false);
  const [showCTrack, setShowCTrack] = useState(true);

  return (
    <div className="space-y-10 pb-16">
      {/* ================= HERO BANNER ================= */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-[#1C4980] via-[#163a66] to-slate-900 p-6 sm:p-10 text-white shadow-xl">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#0073E6]/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#FFC500]/20 blur-3xl"
        />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-black backdrop-blur-md text-[#FFC500] border border-white/15">
            <Sparkles className="h-3.5 w-3.5" />
            <span>UNIFIED HUB · LEARN & PRACTICE</span>
          </div>

          <h1 className="font-display mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            L&P — Learn & Practice
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
            Master engineering concepts with structured courses, then directly validate your skills
            with the 100-Day Coding Sprint, hands-on algorithm challenges, and live multi-language IDE.
          </p>

          {/* KPI Strip */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 max-w-2xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <span className="text-[10px] uppercase font-bold text-slate-300">Curated Courses</span>
              <p className="font-display text-xl font-black text-white mt-0.5">700+</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <span className="text-[10px] uppercase font-bold text-slate-300">Sprint Progress</span>
              <p className="font-display text-xl font-black text-[#FFC500] mt-0.5">Day 18 / 100</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <span className="text-[10px] uppercase font-bold text-slate-300">Problems Solved</span>
              <p className="font-display text-xl font-black text-emerald-400 mt-0.5">34 Solved</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <span className="text-[10px] uppercase font-bold text-slate-300">Coding Streak</span>
              <p className="font-display text-xl font-black text-amber-300 mt-0.5 flex items-center gap-1">
                <Flame className="h-4 w-4 fill-amber-400 text-amber-500" />
                18 Days
              </p>
            </div>
          </div>

          {/* Quick launch interactive IDE & C Track CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setShowCTrack(true);
                const el = document.getElementById("c-track-container");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#FFC500] px-5 py-2.5 text-xs font-black text-slate-900 shadow-md hover:bg-[#e6b200] active:scale-95 transition-all"
            >
              <PlayCircle className="h-4 w-4 text-slate-900" />
              <span>C Language Master Track (Video ➔ Quiz ➔ AI Interview)</span>
            </button>

            <button
              type="button"
              onClick={() => setIsIdeModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2.5 text-xs font-black text-white shadow-md active:scale-95 transition-all"
            >
              <Terminal className="h-4 w-4 text-[#FFC500]" />
              <span>Launch Multi-Language Coding IDE</span>
            </button>
          </div>
        </div>
      </section>

      {/* ================= FEATURED C TRACK BANNER & EMBEDDED PLAYER ================= */}
      <section id="c-track-container" className="space-y-6">
        <div className="rounded-3xl border-2 border-[#1C4980]/30 bg-gradient-to-r from-blue-50/80 via-indigo-50/40 to-white p-6 sm:p-8 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#1C4980] px-3 py-1 text-xs font-black text-white">
                  ⭐ FEATURED C TRACK
                </span>
                <span className="rounded-full bg-[#FFC500]/30 px-2.5 py-0.5 text-xs font-black text-amber-900 border border-[#FFC500]/50">
                  Course ➔ Quiz ➔ AI Mock Interview
                </span>
              </div>

              <h2 className="font-display mt-3 text-2xl sm:text-3xl font-black text-[#1C4980]">
                C Programming Tutorial for Beginners — Full Course
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Watch the complete official video tutorial (<code>https://youtu.be/irqbmMNs2Bo</code>),
                then take the 5-question C Language qualification quiz, and directly face an AI
                Technical Mock Interview on C pointers, memory allocation (<code>malloc/free</code>), and struct alignment.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  1. YouTube Video Embedded
                </span>
                <span className="text-slate-300">➔</span>
                <span className="flex items-center gap-1.5 text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                  2. C Assessment Quiz
                </span>
                <span className="text-slate-300">➔</span>
                <span className="flex items-center gap-1.5 text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-purple-600" />
                  3. ElevenLabs AI Voice Interview
                </span>
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => setShowCTrack((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1C4980] px-6 py-3.5 text-xs font-black text-white shadow-lg hover:bg-[#163a66] active:scale-95 transition-all"
              >
                <PlayCircle className="h-4 w-4 fill-white" />
                <span>{showCTrack ? "Hide C Track Player" : "Open C Track Player"}</span>
              </button>
              <span className="text-[11px] text-slate-500 text-center font-semibold">
                Free · Verifiable Certificate Included
              </span>
            </div>
          </div>
        </div>

        {/* Embedded Interactive C Track Player (Course -> Quiz -> AI Interview) */}
        {showCTrack && (
          <div className="animate-fade-in">
            <CLanguageLearningTrack onClose={() => setShowCTrack(false)} />
          </div>
        )}
      </section>

      {/* ================= SUB-NAVIGATION SWITCHER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-black text-slate-900">Explore L&P Modules</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Switch between comprehensive courses and interactive coding challenges
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1 shadow-inner self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveMode("all")}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all",
              activeMode === "all"
                ? "bg-[#1C4980] text-white shadow-sm font-extrabold"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>All L&P</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMode("learn")}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all",
              activeMode === "learn"
                ? "bg-[#1C4980] text-white shadow-sm font-extrabold"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>📚 Learn (Courses)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMode("practice")}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all",
              activeMode === "practice"
                ? "bg-[#1C4980] text-white shadow-sm font-extrabold"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>💻 Practice (Sprint & IDE)</span>
          </button>
        </div>
      </div>

      {/* ================= SECTION 1: PRACTICE ZONE ================= */}
      {(activeMode === "all" || activeMode === "practice") && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
                <Code2 className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-black text-slate-900">
                Practice Arena — 100-Day Coding Sprint
              </h3>
            </div>
            <span className="text-xs font-bold text-[#0073E6]">Daily Challenge Live</span>
          </div>

          <UnstopPrepZone />
        </div>
      )}

      {/* ================= SECTION 2: LEARN ZONE ================= */}
      {(activeMode === "all" || activeMode === "learn") && (
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-[#1C4980]">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-black text-slate-900">
                Learn Academy — Curated Curriculum & Lessons
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-500">Industry-Aligned Projects</span>
          </div>

          <CourseCategories />
          <FeaturedCourses />
        </div>
      )}

      {/* Standalone IDE Modal */}
      <CodingSprintModal
        isOpen={isIdeModalOpen}
        onClose={() => setIsIdeModalOpen(false)}
        initialProblemTitle="L&P Coding Playground — Freeform Practice"
        initialDifficulty="Medium"
      />
    </div>
  );
}
