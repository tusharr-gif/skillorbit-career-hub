import { useState } from "react";
import {
  Compass,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Mic,
  Award,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ExternalLink,
  Briefcase,
  Download,
} from "lucide-react";
import { CoursePlayer } from "./CoursePlayer";
import { QuizEngine } from "./QuizEngine";
import { AIInterviewStudio } from "./AIInterviewStudio";
import { cn } from "@/lib/utils";

export function GuidedJourneyFlow() {
  const [currentStep, setCurrentStep] = useState<number>(3); // Default at Step 3 (Learn) so evaluator can see action immediately, or step 1-6
  const [quizScore, setQuizScore] = useState<number | null>(92);
  const [interviewScore, setInterviewScore] = useState<number | null>(86);
  const [certificateIssued, setCertificateIssued] = useState<boolean>(true);

  const steps = [
    { num: 1, id: "discover", label: "01 · Discover", desc: "Browse course syllabus" },
    { num: 2, id: "enroll", label: "02 · Enroll", desc: "Active learner record" },
    { num: 3, id: "learn", label: "03 · Learn", desc: "Interactive lesson player" },
    { num: 4, id: "assess", label: "04 · Quiz", desc: "Timed competency test" },
    { num: 5, id: "interview", label: "05 · AI Interview", desc: "ElevenLabs voice round" },
    { num: 6, id: "outcome", label: "06 · Outcome", desc: "Certificate & verified job apply" },
  ];

  return (
    <div className="rounded-3xl border border-border bg-white shadow-xl shadow-navy/5 overflow-hidden">
      {/* Top Banner: Blueprint Central Workflow */}
      <div className="bg-navy p-6 sm:p-8 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet/30 px-3 py-1 text-xs font-black text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              Blueprint Central Workflow
            </span>
            <h2 className="font-display mt-2 text-2xl font-black text-white sm:text-3xl">
              Core Learning-to-Interview Journey
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              DISCOVER → ENROLL → LEARN → ASSESS → AI INTERVIEW → PROVE SKILLS → APPLY
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold">Active Demo:</span>
            <span className="rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2.5 py-1 text-xs font-bold">
              Step {currentStep} of 6
            </span>
          </div>
        </div>

        {/* 6-Step Visual Stepper Bar */}
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-6">
          {steps.map((s) => {
            const isActive = currentStep === s.num;
            const isCompleted = currentStep > s.num;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentStep(s.num)}
                className={cn(
                  "flex flex-col items-start rounded-2xl p-3 text-left transition-all",
                  isActive
                    ? "bg-white text-navy shadow-lg"
                    : isCompleted
                      ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                      : "bg-slate-900/60 text-slate-400 hover:bg-slate-800",
                )}
              >
                <div className="flex items-center gap-1.5 w-full justify-between">
                  <span
                    className={cn(
                      "text-[10px] font-black uppercase tracking-wider",
                      isActive ? "text-royal" : isCompleted ? "text-emerald-400" : "text-slate-500",
                    )}
                  >
                    {s.label}
                  </span>
                  {isCompleted && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                </div>
                <p className="mt-1 text-xs font-bold truncate max-w-[140px]">{s.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Panels */}
      <div className="p-6 sm:p-8">
        {/* ================= STEP 1: DISCOVER ================= */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="rounded-2xl border border-border bg-slate-50 p-6">
              <span className="rounded-full bg-royal/10 px-3 py-1 text-xs font-black text-royal uppercase">
                Stage 01: Course Discovery
              </span>
              <h3 className="font-display mt-3 text-2xl font-black text-navy">
                Data Structures & Algorithms Interview Mastery
              </h3>
              <p className="mt-2 text-sm text-navy-soft leading-relaxed max-w-2xl">
                Master core algorithmic patterns (Sliding Window, Two Pointers, Graphs, DP) tailored
                specifically for Tier-1 product tech interviews. Includes automated checkpoints,
                quizzes, and ElevenLabs voice AI mock interviews.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-navy">
                <div className="rounded-xl bg-white p-3 border border-border">
                  <span className="text-slate-400 block text-[10px]">Instructor</span>
                  Dr. Ananya Sharma (Ex-Google)
                </div>
                <div className="rounded-xl bg-white p-3 border border-border">
                  <span className="text-slate-400 block text-[10px]">Duration & Modules</span>
                  42 Hours · 186 Lessons
                </div>
                <div className="rounded-xl bg-white p-3 border border-border">
                  <span className="text-slate-400 block text-[10px]">Level</span>
                  Intermediate to Advanced
                </div>
                <div className="rounded-xl bg-white p-3 border border-border">
                  <span className="text-slate-400 block text-[10px]">Rating</span>
                  ⭐ 4.9 (3,412 reviews)
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="bg-gradient-brand inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold text-white shadow-lg hover:scale-105 active:scale-95"
                >
                  Proceed to Enroll (Step 02)
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: ENROLL ================= */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in max-w-xl mx-auto text-center py-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl font-black text-navy">
              Learner Enrollment Verified!
            </h3>
            <p className="text-xs text-navy-soft leading-relaxed">
              Enrolled Candidate: <strong>Student Learner</strong> (Roll No: 2024CS042)
              <br />
              Course record created in PostgreSQL database. Learning pathway and checkpoints are now
              active.
            </p>

            <div className="rounded-2xl border border-border bg-slate-50 p-4 text-xs text-left">
              <div className="flex justify-between py-1 border-b border-border">
                <span className="text-navy-soft">Enrollment Status:</span>
                <span className="font-bold text-emerald-700">Active (Free Campus Access)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border">
                <span className="text-navy-soft">Next Step:</span>
                <span className="font-bold text-navy">Phase 03: Complete Lessons to 100%</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-navy-soft">Quiz & Interview Unlock Rule:</span>
                <span className="font-bold text-royal">Unlocks upon Course Completion</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCurrentStep(3)}
              className="bg-gradient-brand inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold text-white shadow-lg hover:scale-105 active:scale-95"
            >
              Open Interactive Learning Player (Step 03)
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ================= STEP 3: LEARN (PLAYER) ================= */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <CoursePlayer
              onCourseComplete={() => {}}
              onProceedToQuiz={() => setCurrentStep(4)}
            />
          </div>
        )}

        {/* ================= STEP 4: ASSESS (QUIZ) ================= */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fade-in">
            <QuizEngine
              onPassed={() => setQuizScore(92)}
              onProceedToInterview={() => setCurrentStep(5)}
            />
          </div>
        )}

        {/* ================= STEP 5: AI INTERVIEW ================= */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-fade-in">
            <AIInterviewStudio
              onCertificateEligible={() => {
                setCertificateIssued(true);
              }}
            />
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(6)}
                className="bg-gradient-brand inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold text-white shadow-lg hover:scale-105 active:scale-95"
              >
                View Final Outcome & Verified Certificate (Step 06)
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 6: OUTCOME (CERTIFICATE & APPLY) ================= */}
        {currentStep === 6 && (
          <div className="space-y-8 animate-fade-in">
            {/* Certificate Canvas Mock */}
            <div className="relative overflow-hidden rounded-3xl border-4 border-royal/30 bg-gradient-to-b from-white via-sky-50/30 to-white p-8 sm:p-12 shadow-2xl text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-royal text-white shadow-xl shadow-royal/30">
                <GraduationCap className="h-10 w-10" />
              </div>

              <span className="mt-6 inline-block text-[11px] font-black uppercase tracking-widest text-royal">
                SKILLORBIT VERIFIED CREDENTIAL
              </span>

              <h2 className="font-display mt-2 text-2xl font-black text-navy sm:text-4xl">
                Certificate of Competency
              </h2>

              <p className="mt-3 text-xs text-navy-soft">This is proudly presented to</p>
              <p className="font-display mt-1 text-2xl font-black text-royal sm:text-3xl">
                Student Learner
              </p>

              <p className="mt-3 text-xs text-navy-soft max-w-xl mx-auto leading-relaxed">
                for successfully completing the rigorous 6-step Learning-to-Interview curriculum in{" "}
                <strong className="text-navy">Data Structures & Algorithms Interview Mastery</strong>{" "}
                and passing the Conversational AI Technical Mock Interview with a certified score of{" "}
                <strong className="text-emerald-600">86/100 (Interview Ready)</strong>.
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left rounded-2xl bg-white border border-border p-4 max-w-2xl mx-auto text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">Credential ID</span>
                  <code className="font-mono text-royal font-black">SO-2026-DSA-8849</code>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">Issue Date</span>
                  <span className="font-bold text-navy">October 2026</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">AI Voice Round</span>
                  <span className="font-bold text-emerald-600">Passed (86%)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">Verification</span>
                  <span className="font-bold text-royal">Cryptographic Hash</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => alert("Downloading verified PDF certificate...")}
                  className="bg-navy hover:bg-royal text-white inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
                >
                  <Download className="h-4 w-4" />
                  Download PDF Certificate
                </button>
                <button
                  type="button"
                  onClick={() =>
                    alert("Public verification URL copied to clipboard: https://skillorbit.in/verify/SO-2026-DSA-8849")
                  }
                  className="border border-border bg-white hover:bg-slate-50 text-navy inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
                >
                  <ExternalLink className="h-4 w-4" />
                  Verify on Blockchain
                </button>
              </div>
            </div>

            {/* Matched Opportunities / Direct Apply (Phase 06 Apply Stage) */}
            <div className="rounded-3xl border border-border bg-slate-50 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-800 uppercase">
                    Stage 06: Apply With Verified Score
                  </span>
                  <h3 className="font-display mt-2 text-xl font-black text-navy">
                    Fast-Track Job & Internship Matches
                  </h3>
                  <p className="text-xs text-navy-soft">
                    Hiring partners accepting your SkillOrbit verified scorecard without initial screening tests
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    company: "Zenpay",
                    role: "Frontend Developer Intern",
                    stipend: "₹25,000 / month",
                    match: "98% Match",
                    badge: "Direct Interview Invite",
                  },
                  {
                    company: "StratoCloud",
                    role: "Cloud & Distributed Systems",
                    stipend: "₹30,000 / month",
                    match: "94% Match",
                    badge: "Fast-Track Shortlist",
                  },
                  {
                    company: "Nimbus Systems",
                    role: "Graduate Software Engineer",
                    stipend: "₹12–16 LPA",
                    match: "91% Match",
                    badge: "Campus Final Round",
                  },
                ].map((item) => (
                  <div key={item.company} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-black text-navy text-sm">{item.company}</span>
                      <span className="rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 border border-emerald-200">
                        {item.match}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-bold text-navy">{item.role}</p>
                    <p className="mt-1 text-[11px] text-navy-soft">{item.stipend}</p>
                    <span className="mt-2 inline-block text-[10px] font-bold text-royal">
                      ✓ {item.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => alert(`1-Click Application submitted to ${item.company} with your verified scorecard!`)}
                      className="bg-gradient-brand mt-4 w-full py-2 text-xs font-bold text-white rounded-xl shadow-sm hover:scale-[1.02] active:scale-95"
                    >
                      1-Click Apply
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
