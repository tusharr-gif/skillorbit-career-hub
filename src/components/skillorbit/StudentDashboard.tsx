import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Download,
  ExternalLink,
  Flame,
  GraduationCap,
  Laptop,
  Mic,
  PlayCircle,
  Rocket,
  Search,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import {
  activityFeed,
  dashboardStats,
  enrolledCourses,
  upcomingEvents,
  internships,
  hackathons,
  featuredCourses,
} from "@/data/skillorbit-data";
import { GuidedJourneyFlow } from "./GuidedJourneyFlow";
import { QuizEngine } from "./QuizEngine";
import { AIInterviewStudio } from "./AIInterviewStudio";
import { UnstopPrepZone } from "./UnstopPrepZone";
import { LearnAndPracticeHub } from "./LearnAndPracticeHub";
import { cn } from "@/lib/utils";

type TabKey =
  | "pathway"
  | "overview"
  | "lp"
  | "interview"
  | "assessments"
  | "applications"
  | "certificates";

export function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [interviewRole, setInterviewRole] = useState("Frontend Engineer");
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [activeLessonModal, setActiveLessonModal] = useState<string | null>(null);

  // Extended mock student courses
  const studentCourses = [
    {
      id: "sc-1",
      title: "Data Structures & Algorithms Interview Mastery",
      category: "Programming & Tech",
      instructor: "Dr. Ananya Sharma",
      progress: 78,
      completedLessons: 145,
      totalLessons: 186,
      hoursSpent: "32.5 hrs",
      currentModule: "Graphs — BFS & DFS Traversal Algorithms",
      lastActive: "Today, 2:15 PM",
      grade: "A+",
      status: "In Progress",
    },
    {
      id: "sc-2",
      title: "Machine Learning A–Z: Python & Scikit-Learn",
      category: "Data Science & AI",
      instructor: "Rohan Mehta",
      progress: 54,
      completedLessons: 83,
      totalLessons: 154,
      hoursSpent: "19.8 hrs",
      currentModule: "Model Evaluation Metrics & Cross Validation",
      lastActive: "Yesterday",
      grade: "A",
      status: "In Progress",
    },
    {
      id: "sc-3",
      title: "UI/UX Design Systems & Figma Foundations",
      category: "Design & UX",
      instructor: "Priya Nair",
      progress: 92,
      completedLessons: 44,
      totalLessons: 48,
      hoursSpent: "14.2 hrs",
      currentModule: "Usability Testing Lab & Micro-interactions",
      lastActive: "3 days ago",
      grade: "A+",
      status: "Nearly Finished",
    },
    {
      id: "sc-4",
      title: "Full-Stack Web Development with React 19 & Node.js",
      category: "Programming & Tech",
      instructor: "Karan Patel",
      progress: 100,
      completedLessons: 160,
      totalLessons: 160,
      hoursSpent: "42.0 hrs",
      currentModule: "Course Completed · Certificate Issued",
      lastActive: "Completed Oct 24",
      grade: "A+",
      status: "Completed",
    },
  ];

  // Coding challenges mock
  const practiceProblems = [
    {
      id: "p1",
      title: "Find All Anagrams in a String",
      difficulty: "Medium",
      topic: "Sliding Window / Hash Table",
      acceptance: "54.8%",
      solved: true,
      time: "15 mins",
    },
    {
      id: "p2",
      title: "Course Schedule (Cycle in Directed Graph)",
      difficulty: "Medium",
      topic: "Topological Sort / Graphs",
      acceptance: "48.2%",
      solved: true,
      time: "22 mins",
    },
    {
      id: "p3",
      title: "Serialize and Deserialize Binary Tree",
      difficulty: "Hard",
      topic: "Trees / BFS",
      acceptance: "39.1%",
      solved: false,
      time: "Daily Challenge",
    },
    {
      id: "p4",
      title: "Minimum Window Substring",
      difficulty: "Hard",
      topic: "Two Pointers / Strings",
      acceptance: "42.0%",
      solved: false,
      time: "Recommended",
    },
  ];

  // Student applications tracker
  const applications = [
    {
      id: "app-1",
      role: "Frontend Developer Intern",
      company: "Zenpay Technologies",
      type: "Internship · Remote",
      stipend: "₹25,000 / month",
      appliedOn: "24 Oct 2026",
      status: "Shortlisted for Interview",
      statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      nextStep: "Technical Round on Nov 12, 3:00 PM",
    },
    {
      id: "app-2",
      role: "Cloud Systems & DevOps Intern",
      company: "StratoCloud Labs",
      type: "Internship · Hybrid (Bengaluru)",
      stipend: "₹30,000 / month",
      appliedOn: "27 Oct 2026",
      status: "Resume Under Review",
      statusColor: "bg-amber-50 text-amber-700 border-amber-200",
      nextStep: "Shortlisting results expected in 2 days",
    },
    {
      id: "app-3",
      role: "Junior Software Engineer",
      company: "Nimbus Systems",
      type: "Full-time (Campus Eligible)",
      stipend: "₹12–16 LPA",
      appliedOn: "18 Oct 2026",
      status: "Assessment Cleared (Score 94%)",
      statusColor: "bg-royal/10 text-royal border-royal/20",
      nextStep: "Final HR round scheduled",
    },
  ];

  // Certificates mock
  const certificates = [
    {
      id: "cert-1",
      title: "Full-Stack Web Development with React 19 & Node.js",
      issuer: "SkillOrbit Learning Guild & Tech Alliance",
      issueDate: "October 2026",
      credentialId: "SO-2026-REACT-8849",
      skills: ["React 19", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs"],
      verified: true,
    },
    {
      id: "cert-2",
      title: "National Student Code Sprint 2026 — Rank 14",
      issuer: "SkillOrbit Competitive Programming Division",
      issueDate: "September 2026",
      credentialId: "SO-2026-SPRINT-014",
      skills: ["Data Structures", "Algorithms", "Graph Theory", "Dynamic Programming"],
      verified: true,
    },
  ];

  return (
    <div className="bg-slate-50/70 pb-20">
      {/* Top Banner / Student Greeting Header */}
      <section className="relative overflow-hidden border-b border-border bg-white pt-8 pb-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-royal/10 via-violet/10 to-transparent blur-3xl"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Student Info Card */}
            <div className="flex items-start gap-4 sm:items-center">
              <div className="relative">
                <span className="bg-gradient-brand flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-black text-white shadow-lg shadow-royal/20">
                  ST
                </span>
                <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[10px] text-white">
                  ✓
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-black tracking-tight text-navy sm:text-3xl">
                    Welcome back, Student!
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    Student Active
                  </span>
                </div>

                <p className="mt-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-navy-soft sm:text-sm">
                  <span>B.Tech Computer Science & Engineering (SY)</span>
                  <span className="hidden sm:inline">·</span>
                  <span>Semester 4</span>
                  <span className="hidden sm:inline">·</span>
                  <span className="text-royal">Roll No: 2024CS042</span>
                </p>
              </div>
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTab("interview")}
                className="bg-gradient-brand inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-violet/20 transition-transform hover:scale-[1.02] active:scale-95"
              >
                <Mic className="h-4 w-4" />
                Start AI Mock Interview
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("lp")}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-xs font-bold text-navy shadow-sm transition-colors hover:bg-sky-soft hover:border-royal/30"
              >
                <Code2 className="h-4 w-4 text-royal" />
                Daily Coding Problem
              </button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {/* Streak */}
            <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/70 to-orange-50/40 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black tracking-wider text-amber-700 uppercase">
                  Streak
                </span>
                <Flame className="h-4 w-4 text-orange-500 fill-orange-500 animate-bounce" />
              </div>
              <p className="font-display mt-2 text-2xl font-black text-navy">18 Days</p>
              <p className="mt-0.5 text-[11px] font-bold text-amber-700">Top 5% in college</p>
            </div>

            {/* Hours */}
            <div className="rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/70 to-sky-50/40 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black tracking-wider text-royal uppercase">
                  Hours Learned
                </span>
                <Clock className="h-4 w-4 text-royal" />
              </div>
              <p className="font-display mt-2 text-2xl font-black text-navy">126 hrs</p>
              <p className="mt-0.5 text-[11px] font-bold text-royal">+14.2 hrs this week</p>
            </div>

            {/* Rank */}
            <div className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-purple-50/70 to-violet-50/40 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black tracking-wider text-violet uppercase">
                  Batch Rank
                </span>
                <Trophy className="h-4 w-4 text-violet fill-violet/20" />
              </div>
              <p className="font-display mt-2 text-2xl font-black text-navy">#7 / 420</p>
              <p className="mt-0.5 text-[11px] font-bold text-violet">Top 2% Department</p>
            </div>

            {/* XP Score */}
            <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 to-teal-50/40 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black tracking-wider text-emerald-700 uppercase">
                  Skill Points
                </span>
                <Zap className="h-4 w-4 text-emerald-600 fill-emerald-500" />
              </div>
              <p className="font-display mt-2 text-2xl font-black text-navy">850 XP</p>
              <p className="mt-0.5 text-[11px] font-bold text-emerald-700">Level 4: Cadet</p>
            </div>

            {/* Badges & Certs */}
            <div className="col-span-2 rounded-2xl border border-border bg-white p-4 shadow-sm sm:col-span-4 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black tracking-wider text-navy-soft uppercase">
                  Credentials
                </span>
                <Award className="h-4 w-4 text-royal" />
              </div>
              <p className="font-display mt-2 text-2xl font-black text-navy">12 Badges</p>
              <p className="mt-0.5 text-[11px] font-bold text-navy-soft">2 Certificates Verified</p>
            </div>
          </div>

          {/* Navigation Tabs Bar */}
          <div className="mt-8 w-full overflow-x-auto pb-2 scrollbar-none">
            <div className="inline-flex min-w-max items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-slate-100/90 p-1.5 shadow-inner">
              {[
                { id: "pathway", label: "Core Journey (6 Stages)", icon: Rocket, iconColor: "text-violet-600" },
                { id: "overview", label: "Overview & Activity", icon: TrendingUp, iconColor: "text-blue-600" },
                { id: "lp", label: "L&P (Learn & Practice)", icon: Code2, iconColor: "text-emerald-600" },
                { id: "interview", label: "AI Mock Interview", icon: Mic, iconColor: "text-purple-600" },
                { id: "assessments", label: "Quizzes & Tests", icon: Award, iconColor: "text-amber-600" },
                { id: "applications", label: "Applications Tracker", icon: Target, iconColor: "text-sky-600" },
                { id: "certificates", label: "Certificates & Badges", icon: Trophy, iconColor: "text-amber-500" },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as TabKey)}
                    className={cn(
                      "inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-all sm:text-sm",
                      isActive
                        ? "bg-white text-navy shadow-sm font-black"
                        : "text-slate-600 hover:text-navy hover:bg-white/60",
                    )}
                  >
                    <Icon className={cn("h-4 w-4 shrink-0 transition-transform", isActive ? cn(tab.iconColor, "scale-110") : "text-slate-400")} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Tab Panels Content */}
      <main className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= TAB 0: CORE JOURNEY ================= */}
        {activeTab === "pathway" && (
          <div className="space-y-6 animate-fade-in">
            <GuidedJourneyFlow />
          </div>
        )}

        {/* ================= TAB 1: OVERVIEW ================= */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in">
            {/* Guided Learning-to-Interview Journey Callout (Blueprint Section 3) */}
            <div className="rounded-3xl border border-violet-300/40 bg-gradient-to-r from-slate-900 via-royal to-navy p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-black text-white">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  Blueprint Central Architecture Flow
                </span>
                <h3 className="font-display mt-2 text-2xl font-black text-white">
                  The 6-Step Learning-to-Interview Pathway
                </h3>
                <p className="mt-1 text-xs text-slate-200 max-w-xl">
                  DISCOVER → ENROLL → LEARN → ASSESS → AI INTERVIEW → PROVE SKILLS → APPLY
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("pathway")}
                className="bg-white text-navy hover:bg-slate-100 font-extrabold text-xs rounded-xl px-5 py-3 shadow-lg hover:scale-105 active:scale-95 transition-all shrink-0 inline-flex items-center gap-2"
              >
                Launch 6-Step Workflow
                <ArrowRight className="h-4 w-4 text-royal" />
              </button>
            </div>

            {/* Continue Learning + Upcoming Deadlines Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Continue Learning Section */}
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm lg:col-span-2">
                <div className="flex items-center justify-between border-b border-border/60 pb-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-navy">Continue Learning</h2>
                    <p className="text-xs text-navy-soft">Pick up right where you left off</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("lp")}
                    className="text-xs font-bold text-royal hover:underline"
                  >
                    View All in L&P →
                  </button>
                </div>

                <div className="mt-4 space-y-4">
                  {studentCourses.slice(0, 3).map((course) => (
                    <div
                      key={course.id}
                      className="group rounded-2xl border border-border/80 bg-slate-50/50 p-4 transition-all hover:border-royal/40 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-royal/10 px-2 py-0.5 text-[10px] font-extrabold text-royal">
                              {course.category}
                            </span>
                            <span className="text-[11px] font-semibold text-navy-soft">
                              {course.completedLessons}/{course.totalLessons} lessons
                            </span>
                          </div>
                          <h3 className="mt-1 text-sm font-bold text-navy">{course.title}</h3>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-navy-soft">
                            <PlayCircle className="h-3.5 w-3.5 text-royal" />
                            Next:{" "}
                            <span className="font-semibold text-navy">{course.currentModule}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                          <span className="text-sm font-black text-royal">{course.progress}%</span>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveLessonModal(course.title);
                            }}
                            className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-transform hover:scale-105 active:scale-95"
                          >
                            Resume
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                        <div
                          className="bg-gradient-brand h-full rounded-full transition-all duration-500"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Events & Deadlines */}
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-navy">Upcoming Events</h2>
                <p className="text-xs text-navy-soft">Interview rounds & hackathon timelines</p>

                <ul className="mt-5 space-y-4">
                  {upcomingEvents.map((event) => (
                    <li
                      key={event.id}
                      className="flex items-start gap-3.5 rounded-2xl border border-border/60 bg-sky-soft/40 p-3.5"
                    >
                      <span className="bg-lavender flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-violet">
                        <event.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold leading-snug text-navy">{event.title}</p>
                        <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-navy-soft">
                          <Calendar className="h-3 w-3 text-royal" />
                          {event.time}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* AI Mock Interview Callout Box */}
                <div className="mt-6 rounded-2xl border border-violet/20 bg-gradient-to-br from-violet/5 via-lavender/30 to-royal/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-violet">
                      <Sparkles className="h-4 w-4" />
                      ElevenLabs Voice AI
                    </span>
                    <span className="rounded-full bg-violet/15 px-2 py-0.5 text-[10px] font-extrabold text-violet">
                      Ready
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-navy">
                    Technical Mock: Frontend SDE-1 ready for review.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("interview")}
                    className="mt-3 w-full rounded-xl bg-navy py-2 text-center text-xs font-bold text-white transition-colors hover:bg-royal"
                  >
                    Open Interview Room
                  </button>
                </div>
              </div>
            </div>

            {/* Daily Coding Problem & Activity Feed Row */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Practice Problem of the day */}
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                      ⚡ Problem of the Day
                    </span>
                    <h3 className="font-display mt-2 text-lg font-bold text-navy">
                      Find All Anagrams in a String
                    </h3>
                  </div>
                  <span className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-700">
                    Medium
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-navy-soft">
                  Given two strings <code className="text-royal">s</code> and{" "}
                  <code className="text-royal">p</code>, return an array of all the start indices
                  of <code className="text-royal">p</code>'s anagrams in{" "}
                  <code className="text-royal">s</code>. Solve using sliding window algorithm in
                  O(N) time complexity.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                  <div className="flex items-center gap-3 text-xs font-semibold text-navy-soft">
                    <span>Tags: Sliding Window, Hash Table</span>
                    <span>·</span>
                    <span className="text-emerald-600 font-bold">Earn +30 XP</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("lp")}
                    className="bg-navy inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-royal"
                  >
                    <Code2 className="h-4 w-4" />
                    Solve Challenge
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-navy">Recent Activity</h3>
                <ul className="mt-4 space-y-3">
                  {activityFeed.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs font-semibold text-navy"
                    >
                      <span className="pr-2">{item.text}</span>
                      <span className={`font-black ${item.tone}`}>{item.score}</span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs font-semibold text-navy">
                    <span className="pr-2">Applied to Zenpay Frontend Intern</span>
                    <span className="font-black text-emerald-600">Shortlisted</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: L&P (LEARN & PRACTICE) ================= */}
        {activeTab === "lp" && (
          <div className="space-y-6 animate-fade-in">
            <LearnAndPracticeHub />
          </div>
        )}

        {/* ================= TAB 3: AI MOCK INTERVIEW ================= */}
        {activeTab === "interview" && (
          <div className="space-y-6 animate-fade-in">
            <AIInterviewStudio onCertificateEligible={() => setActiveTab("certificates")} />
          </div>
        )}

        {/* ================= TAB: ASSESSMENTS ================= */}
        {activeTab === "assessments" && (
          <div className="space-y-6 animate-fade-in">
            <QuizEngine onProceedToInterview={() => setActiveTab("interview")} />
          </div>
        )}

        {/* ================= TAB 5: APPLICATIONS TRACKER ================= */}
        {activeTab === "applications" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-black text-navy">
                  Internships & Jobs Applications
                </h2>
                <p className="text-xs text-navy-soft">
                  Status of companies you applied to via SkillOrbit verified campus network
                </p>
              </div>

              <div className="flex gap-2">
                <Link
                  to="/internships"
                  className="rounded-xl border border-border bg-white px-3 py-2 text-xs font-bold text-navy hover:bg-sky-soft"
                >
                  Explore Internships
                </Link>
                <Link
                  to="/hackathons"
                  className="bg-gradient-brand rounded-xl px-3 py-2 text-xs font-bold text-white"
                >
                  Explore Hackathons
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-3xl border border-border bg-white p-6 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-black text-navy text-base">
                          {app.company}
                        </span>
                        <span className="text-xs text-navy-soft">·</span>
                        <span className="text-xs font-semibold text-navy-soft">{app.type}</span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold text-navy">{app.role}</h3>
                      <p className="mt-1 text-xs text-navy-soft">
                        Stipend / CTC: <span className="font-bold text-navy">{app.stipend}</span> ·
                        Applied on {app.appliedOn}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <span
                        className={cn(
                          "inline-block rounded-full border px-3 py-1 text-xs font-black",
                          app.statusColor,
                        )}
                      >
                        {app.status}
                      </span>
                      <p className="mt-1.5 text-xs font-bold text-navy-soft">{app.nextStep}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 6: CERTIFICATES & BADGES ================= */}
        {activeTab === "certificates" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="font-display text-2xl font-black text-navy">
                Verified Certificates & Skill Badges
              </h2>
              <p className="text-xs text-navy-soft">
                Add these verifiable credentials to your LinkedIn, resume and college project report
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="relative overflow-hidden rounded-3xl border-2 border-royal/20 bg-white p-6 shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <span className="bg-gradient-brand flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md shadow-royal/20">
                      <GraduationCap className="h-6 w-6" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      ✓ Authenticated
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-bold text-navy">{cert.title}</h3>
                  <p className="mt-1 text-xs text-navy-soft">{cert.issuer}</p>

                  <div className="mt-4 rounded-xl bg-slate-50 p-3">
                    <p className="text-[10px] font-bold text-navy-soft uppercase">
                      Credential ID:
                    </p>
                    <code className="text-xs font-bold text-royal">{cert.credentialId}</code>
                    <p className="mt-1 text-[11px] text-navy-soft">Issued: {cert.issueDate}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-sky-soft px-2 py-0.5 text-[10px] font-bold text-navy"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <button
                      type="button"
                      onClick={() => alert(`Certificate ${cert.credentialId} downloaded as PDF!`)}
                      className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PDF
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        alert(`Public verification link copied: https://skillorbit.in/verify/${cert.credentialId}`)
                      }
                      className="text-xs font-bold text-royal hover:underline"
                    >
                      Verify Link ↗
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Lesson Resume Modal Dialog Simulation */}
      {activeLessonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-white p-6 shadow-2xl animate-fade-up">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-display font-bold text-navy">Lecture Player</h3>
              <button
                type="button"
                onClick={() => setActiveLessonModal(null)}
                className="rounded-lg p-1 text-navy-soft hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="mt-4">
              <span className="rounded-md bg-royal/10 px-2 py-0.5 text-[10px] font-bold text-royal">
                Now Playing
              </span>
              <h4 className="font-display mt-2 text-base font-bold text-navy">
                {activeLessonModal}
              </h4>
              <div className="mt-4 flex h-48 items-center justify-center rounded-2xl bg-slate-900 text-white">
                <div className="text-center">
                  <PlayCircle className="mx-auto h-12 w-12 text-royal animate-pulse" />
                  <p className="mt-2 text-xs font-semibold text-slate-300">
                    Video Lecture streaming in 1080p...
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveLessonModal(null)}
                className="bg-navy rounded-xl px-4 py-2 text-xs font-bold text-white hover:bg-royal"
              >
                Close & Save Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
