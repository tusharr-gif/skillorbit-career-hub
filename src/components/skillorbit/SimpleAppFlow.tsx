import { useState } from "react";
import {
  BookOpen,
  HelpCircle,
  Mic,
  Award,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Code2,
  Play,
  Layers,
  GraduationCap,
  Calendar,
  Clock,
  User,
  ShieldCheck,
  Check,
} from "lucide-react";
import { CoursePlayer } from "./CoursePlayer";
import { QuizEngine, type QuizResultData } from "./QuizEngine";
import { AIInterviewStudio, type InterviewEvaluationResult } from "./AIInterviewStudio";
import { ProgressCard, type ProgressCardData } from "./ProgressCard";
import { cn } from "@/lib/utils";

export type FlowStep = 1 | 2 | 3 | 4;

interface SimpleAppFlowProps {
  initialStep?: FlowStep;
}

export function SimpleAppFlow({ initialStep = 1 }: SimpleAppFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>(initialStep);
  const [selectedTrack, setSelectedTrack] = useState<"dsa" | "c-language">("dsa");

  // Step state tracking
  const [courseCompleted, setCourseCompleted] = useState<boolean>(true);
  const [courseProgressPercent, setCourseProgressPercent] = useState<number>(100);
  const [testResult, setTestResult] = useState<QuizResultData | null>({
    correctCount: 5,
    totalQuestions: 5,
    percentage: 100,
    passed: true,
  });
  const [interviewResult, setInterviewResult] = useState<InterviewEvaluationResult | null>({
    score: 88,
    passed: true,
    attemptedCount: 4,
    totalQuestions: 4,
    evaluatedQuestions: [],
    rubric: [
      { dim: "Technical Depth", score: 92, desc: "Algorithmic clarity and edge case reasoning" },
      { dim: "Verbal Communication", score: 86, desc: "Structured answers with STAR method" },
      { dim: "System Architecture", score: 85, desc: "Tradeoff awareness and complexity analysis" },
      { dim: "Code Optimization", score: 89, desc: "Memory efficiency and clean abstraction" },
    ],
  });

  const steps = [
    {
      num: 1 as FlowStep,
      id: "course",
      title: "1. Course",
      subtitle: "Learn & Study Lessons",
      icon: BookOpen,
      badge: "Step 01",
    },
    {
      num: 2 as FlowStep,
      id: "test",
      title: "2. Test",
      subtitle: "Timed Assessment Quiz",
      icon: HelpCircle,
      badge: "Step 02",
    },
    {
      num: 3 as FlowStep,
      id: "interview",
      title: "3. Interview",
      subtitle: "AI Recruiter Voice Round",
      icon: Mic,
      badge: "Step 03",
    },
    {
      num: 4 as FlowStep,
      id: "progress-card",
      title: "4. Progress Card",
      subtitle: "Verified Card Generation",
      icon: Award,
      badge: "Step 04",
    },
  ];

  // Course Details
  const trackInfo = {
    dsa: {
      title: "Data Structures & Software Engineering Mastery",
      category: "Computer Science Core",
      totalLessons: 10,
      hours: "32.5 Hours",
      instructor: "Dr. Ananya Sharma",
    },
    "c-language": {
      title: "C Programming: Pointers, Memory & Systems",
      category: "Systems & Low-Level",
      totalLessons: 10,
      hours: "28.0 Hours",
      instructor: "Prof. R. K. Gupta",
    },
  }[selectedTrack];

  const handleTestPassed = (res: QuizResultData) => {
    setTestResult(res);
  };

  const handleProceedToInterview = (res?: QuizResultData) => {
    if (res) setTestResult(res);
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleInterviewComplete = (res: InterviewEvaluationResult) => {
    setInterviewResult(res);
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetFlow = () => {
    setCurrentStep(1);
    setCourseProgressPercent(0);
    setCourseCompleted(false);
    setTestResult(null);
    setInterviewResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Compile progress card data
  const progressCardData: Partial<ProgressCardData> = {
    studentName: "Aman Sharma",
    rollNo: "2024CS042",
    degree: "B.Tech Computer Science & Engineering (SY)",
    semester: "Semester 4",
    courseTitle: trackInfo.title,
    courseTrack: selectedTrack,
    courseCompleted: true,
    courseProgressPercent: courseProgressPercent || 100,
    completedLessonsCount: trackInfo.totalLessons,
    totalLessonsCount: trackInfo.totalLessons,
    hoursSpent: trackInfo.hours,
    testScore: testResult ? testResult.percentage : 90,
    testTotal: 100,
    testPassed: testResult ? testResult.passed : true,
    interviewScore: interviewResult ? interviewResult.score : 88,
    interviewPassed: interviewResult ? interviewResult.passed : true,
    rubric: interviewResult?.rubric,
    completionDate: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  };

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* ================= FLOW HEADER & STEPPER ================= */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        {/* Top Gradient Banner */}
        <div className="bg-[#1C4980] px-4 py-6 sm:px-8 sm:py-7 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC500] px-3 py-0.5 text-xs font-black text-slate-900 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Simplified 4-Step Flow
                </span>
                <span className="text-xs font-semibold text-blue-200 hidden sm:inline">
                  Course ➔ Test ➔ Interview ➔ Progress Card
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-black mt-2 tracking-tight">
                Student Learning & Verification Journey
              </h1>
              <p className="text-xs sm:text-sm text-blue-100 max-w-2xl mt-1">
                Follow this simple 4-step path: complete your course lessons, take the timed assessment, clear the AI recruiter interview, and generate your official verified progress card.
              </p>
            </div>

            {/* Track Switcher */}
            <div className="flex flex-col sm:items-end gap-1.5 shrink-0 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20">
              <span className="text-[10px] font-black uppercase tracking-wider text-blue-200">
                Active Track
              </span>
              <div className="flex items-center gap-1.5 bg-blue-950/50 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSelectedTrack("dsa")}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer",
                    selectedTrack === "dsa"
                      ? "bg-[#0073E6] text-white shadow"
                      : "text-blue-200 hover:text-white",
                  )}
                >
                  DSA Track
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTrack("c-language")}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer",
                    selectedTrack === "c-language"
                      ? "bg-[#0073E6] text-white shadow"
                      : "text-blue-200 hover:text-white",
                  )}
                >
                  C Language Track
                </button>
              </div>
            </div>
          </div>

          {/* Clean 4-Step Interactive Stepper Bar */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {steps.map((s) => {
              const Icon = s.icon;
              const isActive = currentStep === s.num;
              const isPassed = currentStep > s.num;

              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrentStep(s.num)}
                  className={cn(
                    "flex flex-col items-start rounded-2xl p-3.5 text-left transition-all border cursor-pointer",
                    isActive
                      ? "bg-white text-slate-900 border-[#FFC500] shadow-lg ring-2 ring-[#FFC500]"
                      : isPassed
                        ? "bg-blue-900/40 text-blue-100 border-blue-400/30 hover:bg-blue-900/70"
                        : "bg-blue-950/40 text-blue-300/80 border-white/10 hover:bg-blue-900/30",
                  )}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span
                      className={cn(
                        "text-[10px] font-black uppercase tracking-wider",
                        isActive
                          ? "text-[#1C4980]"
                          : isPassed
                            ? "text-emerald-300"
                            : "text-blue-300",
                      )}
                    >
                      {s.badge}
                    </span>
                    {isPassed ? (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                        ✓
                      </span>
                    ) : isActive ? (
                      <span className="flex h-2.5 w-2.5 rounded-full bg-[#FFC500] animate-ping" />
                    ) : null}
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-[#0073E6]" : isPassed ? "text-emerald-400" : "text-blue-300",
                      )}
                    />
                    <p className="text-sm font-black truncate">{s.title}</p>
                  </div>

                  <p
                    className={cn(
                      "text-[11px] mt-0.5 truncate w-full",
                      isActive ? "text-slate-500 font-medium" : "text-blue-200/80",
                    )}
                  >
                    {s.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Stepper Status Strip */}
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 sm:px-8 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">Current Step:</span>
            <span className="rounded-md bg-[#1C4980] text-white px-2 py-0.5 font-bold text-[11px]">
              Step {currentStep} of 4: {steps[currentStep - 1]?.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Demo Fast Forward */}
            <span className="text-slate-400 text-[11px] font-semibold hidden sm:inline">
              Need to test quickly?
            </span>
            <button
              type="button"
              onClick={() => {
                setCourseProgressPercent(100);
                setCourseCompleted(true);
                setCurrentStep(4);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-black text-[#0073E6] hover:underline cursor-pointer"
            >
              <Award className="h-3.5 w-3.5" />
              Jump to Progress Card
            </button>
            <span className="text-slate-300">|</span>
            <button
              type="button"
              onClick={handleResetFlow}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Flow
            </button>
          </div>
        </div>
      </section>

      {/* ================= STEP CONTENT SWITCHER ================= */}
      <main className="space-y-6">
        {/* ================= STEP 1: COURSE ================= */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            {/* Step 1 Introduction Card */}
            <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50/70 via-sky-50/50 to-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 text-blue-900 px-2.5 py-0.5 text-xs font-black uppercase">
                  Step 1: Course Learning
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">
                  {trackInfo.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Watch course lessons, explore interactive code samples, and mark lessons complete.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCourseProgressPercent(100);
                    setCourseCompleted(true);
                    setCurrentStep(2);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-[#1C4980] hover:bg-blue-900 text-white inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-black shadow-lg transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <span>Proceed to Step 2: Test</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Course Player Container */}
            <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <CoursePlayer
                onProceedToQuiz={() => {
                  setCourseProgressPercent(100);
                  setCourseCompleted(true);
                  setCurrentStep(2);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </div>
          </div>
        )}

        {/* ================= STEP 2: TEST ================= */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            {/* Step 2 Introduction Card */}
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/70 via-orange-50/50 to-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-xs font-black uppercase">
                  Step 2: Assessment Test
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">
                  Timed Course Competency Test
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Answer the multiple-choice questions based on the course syllabus. Minimum 60% required to proceed.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3.5 py-2.5 text-xs font-bold rounded-xl cursor-pointer"
                >
                  ← Back to Course
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTestResult({
                      correctCount: 5,
                      totalQuestions: 5,
                      percentage: 100,
                      passed: true,
                    });
                    setCurrentStep(3);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-[#1C4980] hover:bg-blue-900 text-white inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black shadow-md cursor-pointer"
                >
                  <span>Skip to Step 3: Interview</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quiz Engine */}
            <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <QuizEngine
                topic={selectedTrack}
                onPassed={handleTestPassed}
                onProceedToInterview={handleProceedToInterview}
              />
            </div>
          </div>
        )}

        {/* ================= STEP 3: INTERVIEW ================= */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            {/* Step 3 Introduction Card */}
            <div className="rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50/70 via-violet-50/50 to-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 text-purple-900 px-2.5 py-0.5 text-xs font-black uppercase">
                  Step 3: AI Interview
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">
                  AI Recruiter Voice & Technical Interview
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Speak into your mic or choose sample responses to answer technical questions evaluated by AI.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3.5 py-2.5 text-xs font-bold rounded-xl cursor-pointer"
                >
                  ← Back to Test
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleInterviewComplete({
                      score: 90,
                      passed: true,
                      attemptedCount: 4,
                      totalQuestions: 4,
                      evaluatedQuestions: [],
                      rubric: [
                        { dim: "Technical Depth", score: 92, desc: "Algorithmic clarity" },
                        { dim: "Verbal Communication", score: 88, desc: "STAR method structured answers" },
                        { dim: "System Architecture", score: 89, desc: "Strong tradeoffs analysis" },
                      ],
                    });
                  }}
                  className="bg-[#FFC500] hover:bg-amber-400 text-slate-900 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black shadow-md cursor-pointer"
                >
                  <Award className="h-4 w-4" />
                  <span>Generate Progress Card Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* AI Interview Studio */}
            <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <AIInterviewStudio
                initialCourse={trackInfo.title}
                initialTopic={selectedTrack}
                onCertificateEligible={handleInterviewComplete}
                onInterviewComplete={handleInterviewComplete}
              />
            </div>
          </div>
        )}

        {/* ================= STEP 4: PROGRESS CARD ================= */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fade-in">
            <ProgressCard
              data={progressCardData}
              onRetakeFlow={handleResetFlow}
              onGoToStep={(step) => {
                setCurrentStep(step);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}
