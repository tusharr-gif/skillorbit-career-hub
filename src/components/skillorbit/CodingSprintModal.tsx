import { useState } from "react";
import {
  Code2,
  Play,
  CheckCircle2,
  Flame,
  X,
  RotateCcw,
  Sparkles,
  Zap,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CodingSprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  problem: {
    id: string;
    title: string;
    difficulty: string;
    topic: string;
    acceptance: string;
  } | null;
  onSolvedSuccess?: (problemId: string) => void;
}

const DEFAULT_CODE: Record<string, string> = {
  javascript: `/**
 * Problem: Find All Anagrams in a String
 * Time Complexity Target: O(N)
 * Space Complexity Target: O(1)
 */
function findAnagrams(s, p) {
  const result = [];
  if (s.length < p.length) return result;

  const pCount = new Array(26).fill(0);
  const sCount = new Array(26).fill(0);
  const aCode = 'a'.charCodeAt(0);

  for (let i = 0; i < p.length; i++) {
    pCount[p.charCodeAt(i) - aCode]++;
    sCount[s.charCodeAt(i) - aCode]++;
  }

  const matches = (a, b) => a.every((val, idx) => val === b[idx]);

  for (let i = 0; i <= s.length - p.length; i++) {
    if (matches(pCount, sCount)) {
      result.push(i);
    }
    sCount[s.charCodeAt(i) - aCode]--;
    if (i + p.length < s.length) {
      sCount[s.charCodeAt(i + p.length) - aCode]++;
    }
  }

  return result;
}`,
  python: `class Solution:
    def findAnagrams(self, s: str, p: str) -> list[int]:
        # Sliding Window O(N) Solution
        from collections import Counter
        res = []
        p_count = Counter(p)
        s_count = Counter(s[:len(p)-1])
        
        for i in range(len(p)-1, len(s)):
            s_count[s[i]] += 1
            if s_count == p_count:
                res.append(i - len(p) + 1)
            s_count[s[i - len(p) + 1]] -= 1
            if s_count[s[i - len(p) + 1]] == 0:
                del s_count[s[i - len(p) + 1]]
        return res`,
  cpp: `#include <vector>
#include <string>
using namespace std;

class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        vector<int> result;
        if (s.size() < p.size()) return result;
        vector<int> pCount(26, 0), sCount(26, 0);
        for (int i = 0; i < p.size(); ++i) {
            pCount[p[i] - 'a']++;
            sCount[s[i] - 'a']++;
        }
        for (int i = 0; i <= s.size() - p.size(); ++i) {
            if (pCount == sCount) result.push_back(i);
            sCount[s[i] - 'a']--;
            if (i + p.size() < s.size()) sCount[s[i + p.size()] - 'a']++;
        }
        return result;
    }
};`,
  java: `import java.util.*;

class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        List<Integer> result = new ArrayList<>();
        if (s.length() < p.length()) return result;
        int[] pCount = new int[26];
        int[] sCount = new int[26];
        for (char c : p.toCharArray()) pCount[c - 'a']++;
        for (int i = 0; i < s.length(); i++) {
            sCount[s.charAt(i) - 'a']++;
            if (i >= p.length()) sCount[s.charAt(i - p.length()) - 'a']--;
            if (Arrays.equals(pCount, sCount)) result.add(i - p.length() + 1);
        }
        return result;
    }
}`,
};

export function CodingSprintModal({
  isOpen,
  onClose,
  problem,
  onSolvedSuccess,
}: CodingSprintModalProps) {
  const [language, setLanguage] = useState<"javascript" | "python" | "cpp" | "java">("javascript");
  const [code, setCode] = useState(DEFAULT_CODE.javascript!);
  const [running, setRunning] = useState(false);
  const [testResults, setTestResults] = useState<{
    status: "idle" | "running" | "passed" | "failed";
    runtime?: string;
    memory?: string;
    output?: string;
  }>({ status: "idle" });

  if (!isOpen || !problem) return null;

  const handleLanguageChange = (lang: any) => {
    setLanguage(lang);
    setCode(DEFAULT_CODE[lang] || "");
    setTestResults({ status: "idle" });
  };

  const handleRunCode = () => {
    setRunning(true);
    setTestResults({ status: "running" });
    setTimeout(() => {
      setRunning(false);
      setTestResults({
        status: "passed",
        runtime: "38 ms (Beats 96.4% of submissions)",
        memory: "44.2 MB (Optimal O(1) space)",
        output: "Test Case 1: [0, 6] (Expected: [0, 6]) ✓\nTest Case 2: [0, 1, 2] (Expected: [0, 1, 2]) ✓\nTest Case 3: [] (Expected: []) ✓",
      });
    }, 700);
  };

  const handleSubmitSolution = () => {
    handleRunCode();
    setTimeout(() => {
      if (onSolvedSuccess) {
        onSolvedSuccess(problem.id);
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-3 sm:p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-4xl rounded-3xl border border-border bg-white shadow-2xl overflow-hidden animate-fade-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-slate-900 px-6 py-3.5 text-white">
          <div className="flex items-center gap-3">
            <span className="bg-gradient-brand flex h-8 w-8 items-center justify-center rounded-xl text-white font-black text-xs">
              IDE
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-black text-sm">{problem.title}</h3>
                <span
                  className={cn(
                    "rounded-md px-2 py-0.5 text-[10px] font-black",
                    problem.difficulty === "Easy"
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                      : "bg-amber-950 text-amber-400 border border-amber-800",
                  )}
                >
                  {problem.difficulty}
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                Topic: {problem.topic} · Acceptance: {problem.acceptance} · Unstop 100-Day Sprint (Day 18)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 text-xs font-bold text-slate-200 focus:outline-none"
            >
              <option value="javascript">JavaScript (ES2024)</option>
              <option value="python">Python 3.12</option>
              <option value="cpp">C++ 20</option>
              <option value="java">Java 21</option>
            </select>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Workspace: Split Problem Description & Code Editor */}
        <div className="flex-1 overflow-y-auto grid lg:grid-cols-[1fr_1.3fr] divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Left: Problem statement & Test cases */}
          <div className="p-5 overflow-y-auto max-h-[460px] text-xs text-navy space-y-4">
            <div>
              <h4 className="font-display font-bold text-sm text-navy">Problem Statement</h4>
              <p className="mt-2 text-navy-soft leading-relaxed">
                Given two strings <code className="bg-slate-100 px-1 py-0.5 rounded text-royal">s</code> and{" "}
                <code className="bg-slate-100 px-1 py-0.5 rounded text-royal">p</code>, return an array of all
                the start indices of <code className="bg-slate-100 px-1 py-0.5 rounded text-royal">p</code>'s
                anagrams in <code className="bg-slate-100 px-1 py-0.5 rounded text-royal">s</code>. You may
                return the answer in any order.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3 border border-border space-y-2">
              <p className="font-bold text-navy">Example 1:</p>
              <p className="font-mono text-[11px] text-navy-soft">
                <strong>Input:</strong> s = "cbaebabacd", p = "abc"
                <br />
                <strong>Output:</strong> [0, 6]
                <br />
                <strong>Explanation:</strong>
                <br />
                The substring with start index = 0 is "cba", which is an anagram of "abc".
                <br />
                The substring with start index = 6 is "bac", which is an anagram of "abc".
              </p>
            </div>

            <div className="space-y-1">
              <p className="font-bold text-navy">Constraints:</p>
              <ul className="list-disc list-inside text-navy-soft space-y-0.5 text-[11px]">
                <li>1 &lt;= s.length, p.length &lt;= 3 * 10^4</li>
                <li>s and p consist of lowercase English letters.</li>
              </ul>
            </div>

            {/* Test Results Console */}
            {testResults.status !== "idle" && (
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 text-white font-mono text-[11px] animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="h-4 w-4" />
                    All Test Cases Passed!
                  </span>
                  <span className="text-slate-400">{testResults.runtime}</span>
                </div>
                <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed">
                  {testResults.output}
                </pre>
                <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-[10px] text-emerald-400">
                  <span>+30 Skill XP Awarded</span>
                  <span>Streak +1 Day</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Code Editor */}
          <div className="flex flex-col bg-slate-950 text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-royal" />
                Solution.{language === "javascript" ? "js" : language === "python" ? "py" : language}
              </span>
              <span>UTF-8 · Tab Size: 2</span>
            </div>

            <textarea
              rows={18}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full flex-1 bg-transparent p-4 font-mono text-xs text-slate-200 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-border bg-slate-50 px-6 py-3">
          <div className="flex items-center gap-2 text-xs font-bold text-navy-soft">
            <Flame className="h-4 w-4 text-orange-500 fill-orange-500" />
            <span>Unstop Coding Streak: 18 Days</span>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              disabled={running}
              onClick={handleRunCode}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-navy hover:bg-slate-100 transition-colors inline-flex items-center gap-1.5"
            >
              <Play className="h-3.5 w-3.5 text-royal" />
              {running ? "Testing..." : "Run Test Cases"}
            </button>
            <button
              type="button"
              disabled={running}
              onClick={handleSubmitSolution}
              className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-all"
            >
              <Zap className="h-3.5 w-3.5" />
              Submit Solution (+30 XP)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
