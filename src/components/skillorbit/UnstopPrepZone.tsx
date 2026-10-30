import { useState } from "react";
import {
  Code2,
  Flame,
  CheckCircle2,
  Clock,
  Sparkles,
  Trophy,
  Play,
  Terminal,
  Zap,
  Filter,
  Search,
} from "lucide-react";
import { CodingSprintModal } from "./CodingSprintModal";
import { cn } from "@/lib/utils";

const PRACTICE_PROBLEMS = [
  {
    id: "p-1",
    title: "Find All Anagrams in a String",
    topic: "Sliding Window / Hash Table",
    difficulty: "Medium",
    acceptance: "54.8%",
    companyTag: "Amazon, Google",
    solved: true,
  },
  {
    id: "p-2",
    title: "Course Schedule (Cycle in Directed Graph)",
    topic: "Topological Sort / BFS",
    difficulty: "Medium",
    acceptance: "48.2%",
    companyTag: "Microsoft, Uber",
    solved: true,
  },
  {
    id: "p-3",
    title: "Trapping Rain Water",
    topic: "Two Pointers / Monotonic Stack",
    difficulty: "Hard",
    acceptance: "61.3%",
    companyTag: "Google, Goldman Sachs",
    solved: false,
  },
  {
    id: "p-4",
    title: "Serialize and Deserialize Binary Tree",
    topic: "Binary Trees / BFS",
    difficulty: "Hard",
    acceptance: "57.0%",
    companyTag: "Meta, Amazon",
    solved: false,
  },
  {
    id: "p-5",
    title: "LRU Cache Implementation",
    topic: "Doubly Linked List + Hash Map",
    difficulty: "Medium",
    acceptance: "43.9%",
    companyTag: "Atlassian, Flipkart",
    solved: false,
  },
  {
    id: "p-6",
    title: "Longest Increasing Subsequence",
    topic: "Dynamic Programming / Binary Search",
    difficulty: "Medium",
    acceptance: "55.4%",
    companyTag: "Adobe, Salesforce",
    solved: false,
  },
];

export function UnstopPrepZone() {
  const [activeTopic, setActiveTopic] = useState("all");
  const [activeDifficulty, setActiveDifficulty] = useState("all");
  const [selectedProblem, setSelectedProblem] = useState<any | null>(null);
  const [solvedList, setSolvedList] = useState<Record<string, boolean>>({
    "p-1": true,
    "p-2": true,
  });

  const handleSolvedSuccess = (probId: string) => {
    setSolvedList((prev) => ({ ...prev, [probId]: true }));
    setSelectedProblem(null);
  };

  const filtered = PRACTICE_PROBLEMS.filter((p) => {
    if (activeDifficulty !== "all" && p.difficulty.toLowerCase() !== activeDifficulty.toLowerCase())
      return false;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* 100-Day Coding Sprint Banner (Unstop Trademark Prep Feature) */}
      <div className="rounded-3xl border border-amber-300/40 bg-gradient-to-r from-slate-950 via-slate-900 to-navy p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 text-xs font-black">
              <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
              100-Day Coding Sprint
            </span>
            <span className="text-xs text-slate-400">· Day 18 of 100</span>
          </div>
          <h2 className="font-display mt-2 text-2xl font-black text-white sm:text-3xl">
            Today's Problem: Find All Anagrams in a String
          </h2>
          <p className="mt-1 text-xs text-slate-300 max-w-xl">
            Solve 1 curated problem every day to maintain your streak, climb college rankings, and
            unlock direct interview calls from top hiring partners.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-2.5 w-48 overflow-hidden rounded-full bg-slate-800">
              <div
                className="bg-gradient-brand h-full rounded-full"
                style={{ width: "18%" }}
              />
            </div>
            <span className="text-xs font-bold text-amber-400">18% Completed (18/100 Days)</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSelectedProblem(PRACTICE_PROBLEMS[0])}
          className="bg-gradient-brand inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs font-bold text-white shadow-lg hover:scale-105 active:scale-95 transition-all shrink-0"
        >
          <Play className="h-4 w-4" />
          Solve in Interactive IDE (+30 XP)
        </button>
      </div>

      {/* Topic Banks Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { title: "Data Structures & Algos", count: "340 Problems", icon: Code2, color: "text-royal" },
          { title: "Aptitude & Logical", count: "180 Questions", icon: Zap, color: "text-amber-500" },
          { title: "System Design", count: "45 Case Studies", icon: Terminal, color: "text-violet" },
          { title: "SQL & Databases", count: "95 Challenges", icon: Trophy, color: "text-emerald-600" },
        ].map((bank) => (
          <div
            key={bank.title}
            className="rounded-2xl border border-border bg-white p-4 shadow-sm hover:border-royal/30 transition-all cursor-pointer"
          >
            <bank.icon className={cn("h-5 w-5", bank.color)} />
            <h4 className="font-display mt-2 text-xs font-bold text-navy">{bank.title}</h4>
            <p className="text-[10px] text-navy-soft mt-0.5">{bank.count}</p>
          </div>
        ))}
      </div>

      {/* Practice Table with Filter Bar */}
      <div className="rounded-3xl border border-border bg-white p-6 shadow-xl shadow-navy/5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/80 pb-4">
          <div>
            <h3 className="font-display text-lg font-black text-navy">
              Curated Interview Question Bank
            </h3>
            <p className="text-xs text-navy-soft">
              Tested frequently in Google, Amazon, Flipkart, and Microsoft campus placement drives
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {["all", "Easy", "Medium", "Hard"].map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setActiveDifficulty(diff)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-bold transition-all",
                  activeDifficulty === diff
                    ? "bg-navy text-white"
                    : "bg-slate-100 text-navy-soft hover:bg-slate-200",
                )}
              >
                {diff === "all" ? "All Levels" : diff}
              </button>
            ))}
          </div>
        </div>

        {/* Problems Table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-slate-50 text-navy-soft">
              <tr>
                <th className="py-3 px-4 font-bold">Status</th>
                <th className="py-3 px-4 font-bold">Title</th>
                <th className="py-3 px-4 font-bold">Category</th>
                <th className="py-3 px-4 font-bold">Asked in Companies</th>
                <th className="py-3 px-4 font-bold">Difficulty</th>
                <th className="py-3 px-4 font-bold">Acceptance</th>
                <th className="py-3 px-4 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filtered.map((p) => {
                const isSolved = Boolean(solvedList[p.id]);
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      {isSolved ? (
                        <span className="flex items-center gap-1 text-emerald-600 font-bold">
                          <CheckCircle2 className="h-4 w-4" /> Solved
                        </span>
                      ) : (
                        <span className="text-slate-400 font-semibold">Unsolved</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-navy">{p.title}</td>
                    <td className="py-3.5 px-4 text-navy-soft">{p.topic}</td>
                    <td className="py-3.5 px-4">
                      <span className="rounded bg-sky-soft px-2 py-0.5 text-[10px] font-bold text-royal">
                        {p.companyTag}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={cn(
                          "rounded px-2 py-0.5 text-[10px] font-black",
                          p.difficulty === "Easy"
                            ? "bg-emerald-100 text-emerald-800"
                            : p.difficulty === "Medium"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-rose-100 text-rose-800",
                        )}
                      >
                        {p.difficulty}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-navy-soft">{p.acceptance}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedProblem(p)}
                        className={cn(
                          "rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all",
                          isSolved
                            ? "border border-border bg-white text-navy hover:bg-slate-50"
                            : "bg-gradient-brand text-white shadow-sm hover:scale-105 active:scale-95",
                        )}
                      >
                        {isSolved ? "Review Code" : "Solve in IDE"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Coding IDE Modal */}
      <CodingSprintModal
        isOpen={Boolean(selectedProblem)}
        onClose={() => setSelectedProblem(null)}
        problem={selectedProblem}
        onSolvedSuccess={handleSolvedSuccess}
      />
    </div>
  );
}
