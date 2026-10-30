import { useState } from "react";
import {
  Play,
  PlayCircle,
  CheckCircle2,
  Award,
  ChevronRight,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Code2,
  Mic,
  Video,
  Clock,
  Laptop,
  Check,
  FileCheck,
  ExternalLink,
  AlertCircle,
  XCircle,
} from "lucide-react";
import { QuizEngine, type QuizResultData } from "./QuizEngine";
import { AIInterviewStudio, type InterviewEvaluationResult } from "./AIInterviewStudio";
import { cn } from "@/lib/utils";

type TrackStage = "course" | "quiz" | "interview" | "certificate";

const C_SYLLABUS = [
  { id: "c-1", title: "Introduction to C & GCC Compilation Pipeline", duration: "24 mins", completed: true },
  { id: "c-2", title: "Variables, Data Types & Format Specifiers (%d, %f, %p)", duration: "32 mins", completed: true },
  { id: "c-3", title: "Control Flow: If-Else, Switch Case & Loops", duration: "45 mins", completed: true },
  { id: "c-4", title: "Functions, Pass-by-Value & Stack Frames", duration: "38 mins", completed: true },
  { id: "c-5", title: "Pointers & Memory Addresses (*ptr, &val)", duration: "52 mins", completed: true },
  { id: "c-6", title: "Pointer Arithmetic & Array Equivalence (*(arr + i))", duration: "40 mins", completed: true },
  { id: "c-7", title: "Dynamic Memory: malloc(), calloc(), realloc(), free()", duration: "60 mins", completed: false },
  { id: "c-8", title: "Strings, Null Terminator '\\0' & Buffer Overflows", duration: "35 mins", completed: false },
  { id: "c-9", title: "Structures, Unions & Memory Alignment / Padding", duration: "48 mins", completed: false },
  { id: "c-10", title: "File Handling (fopen, fread, fwrite, fclose)", duration: "42 mins", completed: false },
];

export function CLanguageLearningTrack({ onClose }: { onClose?: () => void }) {
  const [stage, setStage] = useState<TrackStage>("course");
  const [syllabus, setSyllabus] = useState(C_SYLLABUS);
  const [quizResult, setQuizResult] = useState<QuizResultData | null>(null);
  const [interviewResult, setInterviewResult] = useState<InterviewEvaluationResult | null>(null);

  const completedCount = syllabus.filter((s) => s.completed).length;
  const progressPercent = Math.round((completedCount / syllabus.length) * 100);

  const toggleLesson = (id: string) => {
    setSyllabus((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)),
    );
  };

  const markAllComplete = () => {
    setSyllabus((prev) => prev.map((item) => ({ ...item, completed: true })));
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden animate-fade-in">
      {/* ================= STEPPER HEADER ================= */}
      <div className="border-b border-slate-800 bg-[#1C4980] px-4 py-4 sm:px-8 text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#FFC500] px-2.5 py-0.5 text-[10px] font-black text-slate-900 uppercase tracking-wider">
                Certified Track
              </span>
              <span className="text-xs text-blue-100 font-semibold">C Programming Language & Systems</span>
            </div>
            <h2 className="font-display mt-1 text-xl font-black text-white sm:text-2xl">
              C Language Mastery ➔ Quiz ➔ AI Voice Interview
            </h2>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="self-end rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 lg:self-center"
            >
              ✕ Close Track
            </button>
          )}
        </div>

        {/* Horizontal Pipeline Steps */}
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-xs font-bold sm:gap-4">
          <button
            type="button"
            onClick={() => setStage("course")}
            className={cn(
              "flex items-center gap-2 rounded-xl p-2.5 text-left transition-all",
              stage === "course"
                ? "bg-white text-[#1C4980] shadow-md font-black"
                : "text-blue-100 hover:bg-white/10",
            )}
          >
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-lg text-xs font-black shrink-0",
                stage === "course" ? "bg-[#1C4980] text-white" : "bg-white/20 text-white",
              )}
            >
              1
            </span>
            <div className="leading-tight truncate">
              <p className="truncate">Watch C Course</p>
              <p className="text-[10px] font-normal opacity-80">YouTube Full Course</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setStage("quiz")}
            className={cn(
              "flex items-center gap-2 rounded-xl p-2.5 text-left transition-all",
              stage === "quiz"
                ? "bg-white text-[#1C4980] shadow-md font-black"
                : "text-blue-100 hover:bg-white/10",
            )}
          >
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-lg text-xs font-black shrink-0",
                stage === "quiz" ? "bg-[#1C4980] text-white" : "bg-white/20 text-white",
              )}
            >
              2
            </span>
            <div className="leading-tight truncate">
              <p className="truncate">C Language Quiz</p>
              <p className="text-[10px] font-normal opacity-80">5 Topic Questions</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setStage("interview")}
            className={cn(
              "flex items-center gap-2 rounded-xl p-2.5 text-left transition-all",
              stage === "interview"
                ? "bg-white text-[#1C4980] shadow-md font-black"
                : "text-blue-100 hover:bg-white/10",
            )}
          >
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-lg text-xs font-black shrink-0",
                stage === "interview" ? "bg-[#1C4980] text-white" : "bg-white/20 text-white",
              )}
            >
              3
            </span>
            <div className="leading-tight truncate">
              <p className="truncate">C AI Mock Voice</p>
              <p className="text-[10px] font-normal opacity-80">ElevenLabs Audio</p>
            </div>
          </button>
        </div>
      </div>

      {/* ================= STAGE 1: WATCH C COURSE VIDEO ================= */}
      {stage === "course" && (
        <div className="p-4 sm:p-8 animate-fade-in">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            {/* Left: Video Player Area */}
            <div>
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-xl border border-slate-200">
                <iframe
                  src="https://www.youtube.com/embed/irqbmMNs2Bo?autoplay=0&rel=0&modestbranding=1"
                  title="C Programming Tutorial for Beginners — Full Course"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              {/* Video Info Card */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <h3 className="font-display text-base font-black text-slate-900">
                    C Programming Tutorial for Beginners — Full Course
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Official integrated video lecture · 10 core chapters · Zero to Advanced
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://youtu.be/irqbmMNs2Bo?si=d2BBrK1vHjrPuVAE"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#1C4980] hover:text-[#1C4980]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </div>

              {/* Course Action Strip */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-[#1C4980]/5 border border-[#1C4980]/20 p-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-[#1C4980]">
                      Ready for the Next Step?
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      Step 1 of 3
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Once you finish the video, test your understanding in the C Language Quiz to
                    unlock the AI Mock Interview.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={markAllComplete}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
                  >
                    ✓ Mark Course Complete
                  </button>

                  <button
                    type="button"
                    onClick={() => setStage("quiz")}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1C4980] px-5 py-2.5 text-xs font-black text-white shadow-md hover:bg-[#163a66] active:scale-95 transition-all"
                  >
                    <span>Proceed to C Quiz</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Chapter Syllabus Checklist */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-5">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <h4 className="font-display text-sm font-black text-slate-900">
                      Curriculum Syllabus (10 Modules)
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {completedCount} of {syllabus.length} lessons marked complete ({progressPercent}%)
                    </p>
                  </div>
                  <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Lesson Checkpoints */}
                <div className="mt-3 space-y-2 max-h-[420px] overflow-y-auto pr-1">
                  {syllabus.map((lesson) => (
                    <div
                      key={lesson.id}
                      onClick={() => toggleLesson(lesson.id)}
                      className={cn(
                        "flex items-center justify-between rounded-xl p-3 text-xs border cursor-pointer transition-all",
                        lesson.completed
                          ? "border-emerald-200 bg-emerald-50/40 text-emerald-900"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#1C4980]/40",
                      )}
                    >
                      <div className="flex items-center gap-2.5 truncate pr-2">
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-md border text-[10px] shrink-0",
                            lesson.completed
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : "border-slate-300 bg-white text-transparent",
                          )}
                        >
                          ✓
                        </span>
                        <span className="font-semibold truncate">{lesson.title}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        {lesson.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Quick-Launch Quiz CTA */}
              <div className="mt-4 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStage("quiz")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0073E6] py-3 text-xs font-black text-white hover:bg-blue-600 transition-all shadow-md"
                >
                  <FileCheck className="h-4 w-4" />
                  <span>Start Step 2: Take C Assessment Quiz</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 2: C LANGUAGE QUIZ ================= */}
      {stage === "quiz" && (
        <div className="p-4 sm:p-8 animate-fade-in space-y-6">
          <div className="flex items-center justify-between rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C4980] text-white">
                <FileCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-sm font-black text-slate-900">
                  Step 2: C Programming Assessment Quiz
                </h3>
                <p className="text-xs text-slate-600">
                  Topic: Pointers, Memory Allocation (malloc/free), Arrays, and Preprocessor
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setStage("interview");
                setTimeout(() => {
                  const el = document.getElementById("c-interview-stage");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-700 hover:bg-violet-800 px-4 py-2 text-xs font-black text-white shadow-md transition-all"
            >
              <Mic className="h-3.5 w-3.5" />
              <span>Direct to C AI Interview ➔</span>
            </button>
          </div>

          <QuizEngine
            topic="c-language"
            onPassed={(res) => {
              setQuizResult(res);
            }}
            onProceedToInterview={(res) => {
              if (res) {
                setQuizResult(res);
              }
              setStage("interview");
              setTimeout(() => {
                const el = document.getElementById("c-interview-stage");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
          />
        </div>
      )}

      {/* ================= STAGE 3: C LANGUAGE AI VOICE INTERVIEW ================= */}
      {stage === "interview" && (
        <div id="c-interview-stage" className="p-4 sm:p-8 animate-fade-in space-y-6">
          <div className="flex items-center justify-between rounded-2xl border border-purple-200 bg-purple-50/70 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-700 text-white">
                <Mic className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-sm font-black text-slate-900">
                  Step 3: AI Mock Interview on C Language & Low-Level Systems
                </h3>
                <p className="text-xs text-slate-600">
                  Powered by ElevenLabs Voice AI · Focus: C Memory Model, Segmentation Faults, Pointers & Structs
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStage("certificate")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-purple-700 px-4 py-2 text-xs font-bold text-white hover:bg-purple-800 cursor-pointer"
            >
              <span>View Track Evaluation Status</span>
              <Award className="h-3.5 w-3.5" />
            </button>
          </div>

          <AIInterviewStudio
            initialCourse="C Programming Language & Systems Mastery"
            initialTopic="c-language"
            onInterviewComplete={(res) => {
              setInterviewResult(res);
            }}
            onCertificateEligible={(res) => {
              setInterviewResult(res);
              setStage("certificate");
            }}
          />
        </div>
      )}

      {/* ================= STAGE 4: CERTIFICATE & BADGE ================= */}
      {stage === "certificate" && (() => {
        const isEligible = Boolean(quizResult?.passed && interviewResult?.passed);
        return (
          <div className="p-6 sm:p-10 animate-fade-in text-center max-w-2xl mx-auto space-y-6">
            <div
              className={cn(
                "mx-auto flex h-20 w-20 items-center justify-center rounded-3xl shadow-xl",
                isEligible
                  ? "bg-amber-100 text-amber-600 shadow-amber-500/20"
                  : "bg-rose-100 text-rose-600 shadow-rose-500/20",
              )}
            >
              {isEligible ? <Award className="h-10 w-10" /> : <AlertCircle className="h-10 w-10" />}
            </div>

            <div>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-black",
                  isEligible
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800",
                )}
              >
                {isEligible
                  ? "✓ Full Learning Loop Completed · Certified"
                  : "⚠️ Certification Requirements Not Yet Met"}
              </span>
              <h2 className="font-display mt-3 text-3xl font-black text-slate-900">
                {isEligible
                  ? "C Language & Systems Competency Certified!"
                  : "C Track Assessment Incomplete"}
              </h2>
              <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto">
                {isEligible
                  ? `You successfully watched the tutorial, scored ${quizResult?.percentage}% on the quiz, and demonstrated competency with ${interviewResult?.score}/100 in the AI voice interview.`
                  : "To earn the certified credential, you must score at least 60% in both the C Assessment Quiz and the AI Voice Mock Interview."}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left text-xs space-y-3">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-bold">Course Completed:</span>
                <span className="font-bold text-slate-900">C Programming Tutorial (irqbmMNs2Bo)</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-bold">Quiz Performance:</span>
                {quizResult ? (
                  <span
                    className={cn(
                      "font-bold",
                      quizResult.passed ? "text-emerald-600" : "text-rose-600",
                    )}
                  >
                    {quizResult.passed ? "Passed" : "Failed"} ({quizResult.correctCount}/{quizResult.totalQuestions} Correct · {quizResult.percentage}%)
                  </span>
                ) : (
                  <span className="font-bold text-slate-500">Not Completed (0%)</span>
                )}
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-bold">AI Interview Result:</span>
                {interviewResult ? (
                  <span
                    className={cn(
                      "font-bold",
                      interviewResult.passed ? "text-[#1C4980]" : "text-rose-600",
                    )}
                  >
                    {interviewResult.passed
                      ? `Certified Score: ${interviewResult.score}/100 (Campus Ready)`
                      : `Score: ${interviewResult.score}/100 (Failed · Minimum 60% Required)`}
                  </span>
                ) : (
                  <span className="font-bold text-slate-500">Not Attempted / Pending</span>
                )}
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Certification Status:</span>
                {isEligible ? (
                  <code className="font-mono text-emerald-700 font-black">
                    SO-2026-C-LANG-9912 (Active)
                  </code>
                ) : (
                  <span className="font-bold text-rose-600">Locked (Retake required)</span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {(!quizResult || !quizResult.passed) && (
                <button
                  type="button"
                  onClick={() => setStage("quiz")}
                  className="rounded-xl bg-[#1C4980] px-4 py-2.5 text-xs font-black text-white hover:bg-[#163a66] shadow-md cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 inline mr-1" />
                  Retake C Quiz
                </button>
              )}

              {(!interviewResult || !interviewResult.passed) && (
                <button
                  type="button"
                  onClick={() => setStage("interview")}
                  className="rounded-xl bg-purple-700 px-4 py-2.5 text-xs font-black text-white hover:bg-purple-800 shadow-md cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 inline mr-1" />
                  Retake AI Voice Interview
                </button>
              )}

              <button
                type="button"
                onClick={() => setStage("course")}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Review C Course
              </button>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-black text-white hover:bg-slate-800 shadow-md cursor-pointer"
                >
                  Back to L&P Hub
                </button>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
