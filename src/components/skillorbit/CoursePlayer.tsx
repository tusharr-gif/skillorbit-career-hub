import { useState } from "react";
import {
  PlayCircle,
  CheckCircle2,
  BookOpen,
  FileText,
  Clock,
  Award,
  ChevronRight,
  ArrowRight,
  Share2,
  Bookmark,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  type: "video" | "reading" | "lab";
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

const SAMPLE_MODULES: Module[] = [
  {
    id: "m1",
    title: "Module 1: Advanced Arrays, Two Pointers & Sliding Window",
    lessons: [
      { id: "l1", title: "Array Memory Representation & Cache Locality", duration: "18 mins", completed: true, type: "video" },
      { id: "l2", title: "Two Pointers: Dutch National Flag & Trapping Rainwater", duration: "24 mins", completed: true, type: "video" },
      { id: "l3", title: "Sliding Window Pattern Deep Dive & Dynamic Shrinking", duration: "32 mins", completed: true, type: "video" },
      { id: "l4", title: "Lab: Solve 4 LeetCode Medium Sliding Window Problems", duration: "45 mins", completed: true, type: "lab" },
    ],
  },
  {
    id: "m2",
    title: "Module 2: Graph Algorithms & Dynamic Programming",
    lessons: [
      { id: "l5", title: "Graph Representations: Adjacency Matrix vs List Tradeoffs", duration: "20 mins", completed: true, type: "video" },
      { id: "l6", title: "BFS vs DFS: Cycle Detection in Directed Graphs", duration: "28 mins", completed: true, type: "video" },
      { id: "l7", title: "Dijkstra's Algorithm & Priority Queue Implementation", duration: "35 mins", completed: true, type: "video" },
      { id: "l8", title: "DP: Memoization vs Tabulation on Grid Paths", duration: "40 mins", completed: false, type: "video" },
    ],
  },
  {
    id: "m3",
    title: "Module 3: System Design & Production Code Quality",
    lessons: [
      { id: "l9", title: "Designing Idempotent APIs with Distributed Caches", duration: "30 mins", completed: false, type: "video" },
      { id: "l10", title: "Tech Interview Coding Etiquette & STAR Behavioral Method", duration: "25 mins", completed: false, type: "reading" },
    ],
  },
];

interface CoursePlayerProps {
  onCourseComplete?: () => void;
  onProceedToQuiz?: () => void;
}

export function CoursePlayer({ onCourseComplete, onProceedToQuiz }: CoursePlayerProps) {
  const [modules, setModules] = useState<Module[]>(SAMPLE_MODULES);
  const [activeLessonId, setActiveLessonId] = useState<string>("l8");
  const [activeTab, setActiveTab] = useState<"video" | "notes" | "resources">("video");

  // Calculate completion
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
    0,
  );
  const progressPercent = Math.round((completedCount / totalLessons) * 100);
  const is100Percent = progressPercent === 100;

  const currentLesson =
    modules.flatMap((m) => m.lessons).find((l) => l.id === activeLessonId) ||
    modules[0]!.lessons[0]!;

  const toggleLessonComplete = (lessonId: string) => {
    setModules((prev) =>
      prev.map((m) => ({
        ...m,
        lessons: m.lessons.map((l) =>
          l.id === lessonId ? { ...l, completed: !l.completed } : l,
        ),
      })),
    );
  };

  const markAllCompleteForDemo = () => {
    setModules((prev) =>
      prev.map((m) => ({
        ...m,
        lessons: m.lessons.map((l) => ({ ...l, completed: true })),
      })),
    );
    if (onCourseComplete) {
      onCourseComplete();
    }
  };

  return (
    <div className="rounded-3xl border border-border bg-white shadow-xl shadow-navy/5 overflow-hidden">
      {/* Top Header */}
      <div className="border-b border-border bg-slate-900 px-6 py-4 text-white">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-royal/30 px-2.5 py-0.5 text-[10px] font-bold text-sky-300">
                Phase 3 · Guided Learning Player
              </span>
              <span className="text-xs text-slate-400">· Dr. Ananya Sharma</span>
            </div>
            <h2 className="font-display mt-1 text-lg font-black text-white sm:text-xl">
              Data Structures & Algorithms Interview Mastery
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-slate-400">Course Progress</span>
              <p className="font-display text-sm font-black text-royal">{progressPercent}% Completed</p>
            </div>
            <div className="h-3 w-28 overflow-hidden rounded-full bg-slate-800">
              <div
                className="bg-gradient-brand h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px]">
        {/* Left: Player & Content Area */}
        <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border">
          {/* Video Player Box with Real YouTube Embed */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-lg border border-slate-800">
            <iframe
              src="https://www.youtube.com/embed/irqbmMNs2Bo?autoplay=0&rel=0&modestbranding=1"
              title={currentLesson.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>Video source: C Programming Masterclass (<code>irqbmMNs2Bo</code>)</span>
            <button
              type="button"
              onClick={() => toggleLessonComplete(currentLesson.id)}
              className={cn(
                "rounded-lg px-3 py-1 font-bold transition-all",
                currentLesson.completed
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-navy hover:bg-slate-200",
              )}
            >
              {currentLesson.completed ? "✓ Lesson Finished" : "Mark as Finished"}
            </button>
          </div>

          {/* Lesson Tabs (Overview, Notes, Resources) */}
          <div className="mt-6">
            <div className="flex border-b border-border gap-6">
              {[
                { id: "video", label: "Lesson Notes" },
                { id: "notes", label: "My Bookmarks" },
                { id: "resources", label: "Code & Resources" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "pb-3 text-xs font-bold transition-all border-b-2",
                    activeTab === tab.id
                      ? "border-royal text-royal"
                      : "border-transparent text-navy-soft hover:text-navy",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-4 text-xs text-navy-soft leading-relaxed">
              {activeTab === "video" && (
                <div className="space-y-3">
                  <p>
                    <strong>Key Takeaway:</strong> Graphs are networks of vertices connected by
                    edges. When searching for the shortest unweighted path, Breadth-First Search (BFS)
                    guarantees the earliest arrival at the destination node due to its level-by-level
                    exploration.
                  </p>
                  <div className="rounded-xl bg-slate-50 p-3 border border-border font-mono text-[11px] text-navy">
                    Queue queue = [startNode]; visited.add(startNode);
                    <br />
                    while (!queue.isEmpty()) &#123; node = queue.pop(); ... &#125;
                  </div>
                </div>
              )}
              {activeTab === "notes" && (
                <p>Saved notes for quick interview review before company tests.</p>
              )}
              {activeTab === "resources" && (
                <p>Downloadable slides, PDF cheatsheet, and LeetCode problem solutions.</p>
              )}
            </div>
          </div>

          {/* Milestone Banner when 100% complete */}
          {is100Percent && (
            <div className="mt-6 rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4 text-emerald-900 animate-fade-in flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                <div>
                  <p className="text-xs font-black">All Lessons 100% Completed!</p>
                  <p className="text-[11px] text-emerald-700">
                    Phase 4 Course-Linked Assessment is now unlocked.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onProceedToQuiz) onProceedToQuiz();
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl px-4 py-2 text-xs shadow-md"
              >
                Start Quiz Now →
              </button>
            </div>
          )}
        </div>

        {/* Right: Module & Lessons Sidebar */}
        <div className="p-6 bg-slate-50/70 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h3 className="font-display text-xs font-black text-navy uppercase tracking-wider">
                Syllabus & Modules
              </h3>
              <button
                type="button"
                onClick={markAllCompleteForDemo}
                className="text-[11px] font-bold text-royal hover:underline"
              >
                Fast-track 100% (Demo)
              </button>
            </div>

            <div className="mt-4 space-y-4 max-h-[460px] overflow-y-auto pr-1">
              {modules.map((mod) => (
                <div key={mod.id} className="rounded-2xl border border-border bg-white p-3 shadow-sm">
                  <p className="text-xs font-bold text-navy">{mod.title}</p>
                  <div className="mt-2.5 space-y-1.5">
                    {mod.lessons.map((lesson) => {
                      const isActive = activeLessonId === lesson.id;
                      return (
                        <div
                          key={lesson.id}
                          onClick={() => setActiveLessonId(lesson.id)}
                          className={cn(
                            "flex items-center justify-between rounded-xl p-2 text-xs cursor-pointer transition-colors",
                            isActive
                              ? "bg-royal/10 text-royal font-bold"
                              : "text-navy-soft hover:bg-slate-50 hover:text-navy",
                          )}
                        >
                          <div className="flex items-center gap-2 truncate pr-2">
                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLessonComplete(lesson.id);
                              }}
                            >
                              {lesson.completed ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                              ) : (
                                <span className="h-4 w-4 rounded-full border border-slate-300 block shrink-0" />
                              )}
                            </span>
                            <span className="truncate">{lesson.title}</span>
                          </div>
                          <span className="text-[10px] text-slate-400 shrink-0 font-mono">
                            {lesson.duration}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border">
            <button
              type="button"
              onClick={() => {
                if (onProceedToQuiz) onProceedToQuiz();
              }}
              className="bg-navy w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold text-white hover:bg-royal transition-colors"
            >
              Take Assessment Quiz
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
