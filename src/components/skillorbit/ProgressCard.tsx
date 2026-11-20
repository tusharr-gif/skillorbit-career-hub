import { useState } from "react";
import {
  Award,
  CheckCircle2,
  Download,
  Share2,
  Printer,
  Sparkles,
  RotateCcw,
  BookOpen,
  HelpCircle,
  Mic,
  Star,
  ShieldCheck,
  TrendingUp,
  ExternalLink,
  Copy,
  Check,
  GraduationCap,
  QrCode,
  Calendar,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProgressCardData {
  studentName: string;
  rollNo: string;
  degree: string;
  semester: string;
  courseTitle: string;
  courseTrack: "dsa" | "c-language";
  courseCompleted: boolean;
  courseProgressPercent: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  hoursSpent: string;
  testScore: number;
  testTotal: number;
  testPassed: boolean;
  interviewScore: number;
  interviewPassed: boolean;
  interviewFeedback?: string;
  rubric?: { dim: string; score: number; desc: string }[];
  completionDate: string;
  credentialId: string;
}

interface ProgressCardProps {
  data?: Partial<ProgressCardData>;
  onRetakeFlow?: () => void;
  onGoToStep?: (step: 1 | 2 | 3 | 4) => void;
}

export function ProgressCard({ data, onRetakeFlow, onGoToStep }: ProgressCardProps) {
  const [copied, setCopied] = useState(false);

  // Default values populated from real or mock data
  const student = {
    studentName: data?.studentName || "Aman Sharma",
    rollNo: data?.rollNo || "2024CS042",
    degree: data?.degree || "B.Tech Computer Science & Engineering (SY)",
    semester: data?.semester || "Semester 4",
    courseTitle:
      data?.courseTitle ||
      (data?.courseTrack === "c-language"
        ? "C Programming: Memory, Pointers & System Fundamentals"
        : "Data Structures & Software Engineering Mastery"),
    courseTrack: data?.courseTrack || "dsa",
    courseCompleted: data?.courseCompleted ?? true,
    courseProgressPercent: data?.courseProgressPercent ?? 100,
    completedLessonsCount: data?.completedLessonsCount ?? 10,
    totalLessonsCount: data?.totalLessonsCount ?? 10,
    hoursSpent: data?.hoursSpent || "32.5 Hours",
    testScore: data?.testScore ?? 92,
    testTotal: data?.testTotal ?? 100,
    testPassed: data?.testPassed ?? true,
    interviewScore: data?.interviewScore ?? 88,
    interviewPassed: data?.interviewPassed ?? true,
    interviewFeedback:
      data?.interviewFeedback ||
      "Demonstrated exemplary algorithmic intuition and clear technical communication using the STAR format. High grasp of memory safety and computational complexity.",
    rubric: data?.rubric || [
      { dim: "Technical Depth", score: 92, desc: "Accurate algorithmic logic & edge-case handling" },
      { dim: "Verbal Communication", score: 86, desc: "Structured explanation and concise answers" },
      { dim: "Problem Diagnosis", score: 90, desc: "Systematic troubleshooting & debugging approach" },
      { dim: "System Architecture", score: 84, desc: "Clear understanding of tradeoffs and design" },
    ],
    completionDate:
      data?.completionDate ||
      new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    credentialId: data?.credentialId || `SO-2026-PC-${Math.floor(100000 + Math.random() * 900000)}`,
  };

  // Overall composite score calculation
  const compositeScore = Math.round(
    student.courseProgressPercent * 0.2 +
      student.testScore * 0.4 +
      student.interviewScore * 0.4,
  );

  const getGrade = (score: number) => {
    if (score >= 90) return { letter: "A+", label: "Elite Distinction", color: "text-emerald-700 bg-emerald-50 border-emerald-300" };
    if (score >= 80) return { letter: "A", label: "Excellent Proficiency", color: "text-blue-700 bg-blue-50 border-blue-300" };
    if (score >= 70) return { letter: "B+", label: "Good Competency", color: "text-indigo-700 bg-indigo-50 border-indigo-300" };
    if (score >= 60) return { letter: "B", label: "Qualified", color: "text-amber-700 bg-amber-50 border-amber-300" };
    return { letter: "C", label: "Needs Retake", color: "text-rose-700 bg-rose-50 border-rose-300" };
  };

  const gradeInfo = getGrade(compositeScore);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm print:hidden">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-black text-emerald-800">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Stage 4 of 4: Completed
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
            Student Verified Progress Card
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Generated automatically after completing Course ➔ Assessment Test ➔ AI Interview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C4980] hover:bg-blue-900 text-white px-4 py-2.5 text-xs font-black shadow-md transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span className="text-emerald-700">Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 text-slate-500" />
                Share
              </>
            )}
          </button>

          {onRetakeFlow && (
            <button
              type="button"
              onClick={onRetakeFlow}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
              Retake Flow
            </button>
          )}
        </div>
      </div>

      {/* ================= OFFICIAL PRINTABLE PROGRESS CARD ================= */}
      <div
        id="printable-progress-card"
        className="relative overflow-hidden rounded-3xl border-2 border-slate-300 bg-white shadow-2xl transition-all"
      >
        {/* Decorative Top Accent Bar */}
        <div className="h-3.5 w-full bg-gradient-to-r from-[#1C4980] via-[#0073E6] to-[#FFC500]" />

        {/* Card Header */}
        <div className="border-b border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Institution / Platform Branding */}
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1C4980] text-white shadow-lg shadow-blue-900/20 font-black text-2xl">
                SO
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-black tracking-tight text-[#1C4980]">
                    Skill<span className="text-[#0073E6]">Orbit</span>
                  </span>
                  <span className="rounded-full bg-blue-100 border border-blue-200 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-blue-800">
                    Verified
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-500">
                  Student Technical Competency & Academic Progress Card
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  Autonomous Evaluation System · Semester Project Standard
                </p>
              </div>
            </div>

            {/* Credential & Date Badge */}
            <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-700">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span>Issued: {student.completionDate}</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-500">
                <span>ID: {student.credentialId}</span>
              </div>
              <div className="inline-flex items-center gap-1 rounded-md bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[11px] font-bold">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                Digitally Authenticated
              </div>
            </div>
          </div>

          {/* Student Profile Identity Grid */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Student Name
              </span>
              <p className="font-display text-sm font-black text-slate-900 mt-0.5">
                {student.studentName}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Roll Number
              </span>
              <p className="font-mono text-sm font-black text-[#1C4980] mt-0.5">
                {student.rollNo}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Department / Class
              </span>
              <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                {student.degree}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Course Track
              </span>
              <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                {student.courseTitle}
              </p>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Overall Performance Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl bg-gradient-to-br from-[#1C4980] to-[#0A2540] p-6 text-white shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-300" />
                Overall Performance Assessment
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black">
                {gradeInfo.label}
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/90 max-w-xl">
                The student has successfully cleared all three phases: interactive course lessons, timed assessment test, and the conversational AI mock interview round.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 min-w-[100px]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 block">
                  Grade
                </span>
                <span className="font-display text-4xl font-black text-amber-300">
                  {gradeInfo.letter}
                </span>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 min-w-[110px]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 block">
                  Composite
                </span>
                <span className="font-display text-4xl font-black text-white">
                  {compositeScore}
                  <span className="text-lg font-bold text-blue-200">/100</span>
                </span>
              </div>
            </div>
          </div>

          {/* Three Sequential Steps Breakdown Grid */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-3">
              Step-by-Step Evaluation Breakdown
            </h4>

            <div className="grid gap-4 md:grid-cols-3">
              {/* Step 1: Course Completion */}
              <div
                onClick={() => onGoToStep?.(1)}
                className="group relative rounded-2xl border-2 border-slate-200 bg-slate-50/60 p-5 transition-all hover:border-[#0073E6] hover:bg-white cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 text-blue-800 px-2.5 py-0.5 text-[10px] font-black uppercase">
                    Step 1 · Course
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>

                <div className="mt-4">
                  <span className="text-[11px] font-bold text-slate-500">Coursework Completed</span>
                  <p className="font-display text-2xl font-black text-slate-900">
                    {student.courseProgressPercent}%
                  </p>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1">
                    <span>Lessons Finished:</span>
                    <strong className="text-slate-800">
                      {student.completedLessonsCount} / {student.totalLessonsCount}
                    </strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1">
                    <span>Time Spent:</span>
                    <strong className="text-slate-800">{student.hoursSpent}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Course Status:</span>
                    <strong className="text-emerald-700">Fully Completed</strong>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] font-bold text-[#0073E6] group-hover:underline flex items-center justify-between">
                  <span>Review Course Lessons</span>
                  <span>➔</span>
                </div>
              </div>

              {/* Step 2: Assessment Test */}
              <div
                onClick={() => onGoToStep?.(2)}
                className="group relative rounded-2xl border-2 border-slate-200 bg-slate-50/60 p-5 transition-all hover:border-[#0073E6] hover:bg-white cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-[10px] font-black uppercase">
                    Step 2 · Test
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>

                <div className="mt-4">
                  <span className="text-[11px] font-bold text-slate-500">Timed Quiz Score</span>
                  <p className="font-display text-2xl font-black text-slate-900">
                    {student.testScore}%
                  </p>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1">
                    <span>Test Result:</span>
                    <strong className="text-emerald-700 font-black">Passed with Distinction</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1">
                    <span>Time Allowed:</span>
                    <strong className="text-slate-800">5 Mins Timed</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Batch Percentile:</span>
                    <strong className="text-purple-700 font-bold">Top 5%</strong>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] font-bold text-[#0073E6] group-hover:underline flex items-center justify-between">
                  <span>Review Test Answers</span>
                  <span>➔</span>
                </div>
              </div>

              {/* Step 3: AI Interview */}
              <div
                onClick={() => onGoToStep?.(3)}
                className="group relative rounded-2xl border-2 border-slate-200 bg-slate-50/60 p-5 transition-all hover:border-[#0073E6] hover:bg-white cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 text-purple-900 px-2.5 py-0.5 text-[10px] font-black uppercase">
                    Step 3 · Interview
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>

                <div className="mt-4">
                  <span className="text-[11px] font-bold text-slate-500">AI Recruiter Score</span>
                  <p className="font-display text-2xl font-black text-slate-900">
                    {student.interviewScore}%
                  </p>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1">
                    <span>Interview Format:</span>
                    <strong className="text-slate-800">Voice + Technical Q&A</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1">
                    <span>Recommendation:</span>
                    <strong className="text-emerald-700 font-bold">Hire / Ready</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Communication:</span>
                    <strong className="text-slate-800">STAR Verified</strong>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] font-bold text-[#0073E6] group-hover:underline flex items-center justify-between">
                  <span>Review Interview Logs</span>
                  <span>➔</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Recruiter Detailed Qualitative Feedback */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <h5 className="font-display text-xs font-black uppercase tracking-wider text-slate-900">
                AI Recruiter Qualitative Assessment
              </h5>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic bg-white p-3.5 rounded-xl border border-slate-200">
              "{student.interviewFeedback}"
            </p>

            {/* Rubric Matrix */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {student.rubric.map((r) => (
                <div key={r.dim} className="rounded-xl bg-white border border-slate-200 p-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 truncate">{r.dim}</span>
                    <span className="font-black text-emerald-700">{r.score}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600"
                      style={{ width: `${r.score}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[10px] text-slate-400 line-clamp-1">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Skills & Competencies */}
          <div>
            <h5 className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-2">
              Verified Technical Competencies
            </h5>
            <div className="flex flex-wrap gap-2">
              {(student.courseTrack === "c-language"
                ? [
                    "C Programming & GCC",
                    "Pointers & Memory Addresses",
                    "Dynamic Memory (malloc/free)",
                    "Data Structures in C",
                    "Memory Leak Prevention",
                    "AI Voice Interviewed",
                    "Technical SDE Standard",
                  ]
                : [
                    "Data Structures & Algorithms",
                    "Graph Traversals (BFS/DFS)",
                    "Dynamic Programming",
                    "Sliding Window Pattern",
                    "Time & Space Complexity",
                    "AI Voice Interviewed",
                    "Technical SDE Standard",
                  ]
              ).map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-bold text-[#1C4980]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0073E6]" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Official Verification Seal & Signatures Footer */}
          <div className="pt-6 border-t-2 border-dashed border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* QR Code Graphic Mock */}
              <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-slate-300 bg-white p-1 shadow-sm">
                <QrCode className="h-12 w-12 text-slate-800" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  Credential Verification
                </span>
                <span className="font-mono text-xs font-bold text-slate-700 block">
                  {student.credentialId}
                </span>
                <span className="text-[10px] text-slate-500">
                  Scan or verify online at skillorbit.internal/verify
                </span>
              </div>
            </div>

            {/* Signature Block */}
            <div className="flex items-center gap-8 text-center">
              <div>
                <div className="h-8 border-b border-slate-400 flex items-end justify-center px-6">
                  <span className="font-serif italic font-bold text-sm text-slate-800">
                    Prof. A. K. Sharma
                  </span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 mt-1 block">
                  Academic Evaluator
                </span>
              </div>

              <div>
                <div className="h-8 border-b border-slate-400 flex items-end justify-center px-6">
                  <span className="font-serif italic font-bold text-sm text-slate-800">
                    SkillOrbit AI Core
                  </span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 mt-1 block">
                  Automated Examiner
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
