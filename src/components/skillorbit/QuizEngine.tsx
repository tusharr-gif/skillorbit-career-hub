import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      "What is the time complexity of searching for an element in a balanced Binary Search Tree (AVL / Red-Black Tree) with N nodes in the worst case?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    correctIndex: 1,
    explanation:
      "In a balanced BST, the height is guaranteed to be O(log N). Every comparison eliminates half the remaining subtrees, yielding worst-case O(log N) lookup.",
    topic: "Binary Trees & BST",
  },
  {
    id: 2,
    question:
      "Which graph traversal algorithm uses a FIFO Queue data structure and is optimal for finding the shortest path in unweighted graphs?",
    options: [
      "Depth-First Search (DFS)",
      "Breadth-First Search (BFS)",
      "Topological Sort",
      "Kruskal's Algorithm",
    ],
    correctIndex: 1,
    explanation:
      "Breadth-First Search (BFS) explores all vertices at the current depth before moving deeper, naturally finding the shortest path in unweighted graphs using a FIFO queue.",
    topic: "Graphs",
  },
  {
    id: 3,
    question:
      "What technique is used in the Sliding Window pattern to achieve O(N) linear time complexity instead of O(N^2) brute force for subarray problems?",
    options: [
      "Sorting the array beforehand",
      "Recursively splitting the array into halves",
      "Maintaining two pointers and dynamically adjusting window boundaries while tracking state",
      "Using matrix multiplication",
    ],
    correctIndex: 2,
    explanation:
      "Sliding Window expands the right boundary and contracts the left boundary, ensuring each element is visited at most twice (O(2N) = O(N)).",
    topic: "Sliding Window",
  },
  {
    id: 4,
    question:
      "In Dynamic Programming, what are the two core properties a problem must satisfy to be solved with DP?",
    options: [
      "Linear time and constant space",
      "Optimal substructure and overlapping subproblems",
      "Greedy choice property and disjoint sets",
      "Binary searchability and topological order",
    ],
    correctIndex: 1,
    explanation:
      "Optimal substructure means an optimal solution contains optimal solutions to subproblems; overlapping subproblems means the same subproblems are solved repeatedly.",
    topic: "Dynamic Programming",
  },
  {
    id: 5,
    question:
      "What is the average and worst-case time complexity of QuickSort when choosing a naive first/last element pivot on an already sorted array?",
    options: [
      "Average: O(N log N), Worst: O(N^2)",
      "Average: O(N), Worst: O(N log N)",
      "Average: O(log N), Worst: O(N)",
      "Average: O(N^2), Worst: O(N^3)",
    ],
    correctIndex: 0,
    explanation:
      "QuickSort runs in average O(N log N), but if a naive pivot splits the array into sizes 0 and N-1 on an already sorted list, recursion depth becomes N, resulting in O(N^2). Randomized pivot or Median-of-3 avoids this.",
    topic: "Sorting & Algorithms",
  },
];

const C_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the return type of malloc() in C before casting?",
    options: ["int*", "void*", "char*", "size_t"],
    correctIndex: 1,
    explanation:
      "malloc() allocates uninitialized memory in bytes from the heap and returns a void* generic pointer, which can be safely cast to any specific pointer type.",
    topic: "C Memory Management",
  },
  {
    id: 2,
    question: "In C, which header file must be included to use printf() and scanf() standard I/O functions?",
    options: ["<stdlib.h>", "<stdio.h>", "<string.h>", "<conio.h>"],
    correctIndex: 1,
    explanation:
      "<stdio.h> (Standard Input/Output) contains function declarations for printf(), scanf(), fopen(), and standard streams.",
    topic: "Standard Libraries",
  },
  {
    id: 3,
    question: "Given int arr[5] = {10, 20, 30, 40, 50};, what is the value of *(arr + 3)?",
    options: ["20", "30", "40", "50"],
    correctIndex: 2,
    explanation:
      "In C, array subscript notation arr[i] is defined as *(arr + i). arr + 3 evaluates to the 4th element (index 3), which equals 40.",
    topic: "Pointers & Arrays",
  },
  {
    id: 4,
    question: "What problem arises if dynamically allocated memory via malloc() is never freed with free()?",
    options: [
      "Syntax error at compile time",
      "Memory leak",
      "Automatic garbage collection occurs",
      "Immediate stack overflow",
    ],
    correctIndex: 1,
    explanation:
      "Heap memory allocated by malloc() is not freed automatically upon function return. If not freed with free(), it leads to a memory leak.",
    topic: "Dynamic Memory",
  },
  {
    id: 5,
    question: "What is a 'dangling pointer' in C?",
    options: [
      "A pointer initialized to NULL",
      "A pointer that points to deallocated / freed memory",
      "A pointer to an array of integers",
      "A constant pointer",
    ],
    correctIndex: 1,
    explanation:
      "A dangling pointer points to a memory location that has been deallocated (e.g. after free()), leading to undefined behavior or segmentation faults.",
    topic: "Pointer Safety",
  },
];

export interface QuizResultData {
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
}

interface QuizEngineProps {
  topic?: "c-language" | "dsa" | "general";
  onPassed?: (result: QuizResultData) => void;
  onProceedToInterview?: (result?: QuizResultData) => void;
}

export function QuizEngine({
  topic = "dsa",
  onPassed,
  onProceedToInterview,
}: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 mins

  const questions = topic === "c-language" ? C_QUIZ_QUESTIONS : QUIZ_QUESTIONS;

  useEffect(() => {
    let timer: any;
    if (!submitted && timeRemaining > 0) {
      timer = setInterval(() => setTimeRemaining((t) => t - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [submitted, timeRemaining]);

  const handleSelectOption = (qIndex: number, optIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correct++;
      }
    });
    return correct;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 60;
    const result: QuizResultData = {
      correctCount: score,
      totalQuestions: questions.length,
      percentage,
      passed,
    };
    if (passed && onPassed) {
      onPassed(result);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setCurrentIndex(0);
    setTimeRemaining(300);
  };

  const score = calculateScore();
  const percentage = Math.round((score / questions.length) * 100);
  const passed = percentage >= 60;
  const currentQ = questions[currentIndex]!;

  const handleProceed = () => {
    const result: QuizResultData = {
      correctCount: score,
      totalQuestions: questions.length,
      percentage,
      passed,
    };
    if (onProceedToInterview) {
      onProceedToInterview(result);
    } else {
      window.location.href = "/interview";
    }
  };

  const formatTimer = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-xl shadow-navy/5 sm:p-8">
      {/* Quiz Header Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-border/80 pb-4 gap-4">
        <div>
          <span className="rounded-full bg-royal/10 px-3 py-1 text-xs font-black text-royal uppercase">
            {topic === "c-language" ? "C Language Assessment" : "Phase 4 · Course Assessment"}
          </span>
          <h3 className="font-display mt-2 text-xl font-black text-navy sm:text-2xl">
            {topic === "c-language"
              ? "C Programming Foundations & Systems Quiz"
              : "DSA Interview Mastery — Qualification Test"}
          </h3>
          <p className="text-xs text-navy-soft">
            {topic === "c-language"
              ? "Score 60% or higher to unlock the C Language AI Voice Mock Interview"
              : "Score 60% or higher to unlock the Conversational AI Mock Interview"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!submitted && (
            <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-2 border border-amber-200 text-xs font-mono font-bold text-amber-800">
              <Clock className="h-4 w-4 text-orange-600" />
              Time Left: {formatTimer(timeRemaining)}
            </div>
          )}
          <button
            type="button"
            onClick={handleProceed}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C4980] hover:bg-[#163a66] px-4 py-2 text-xs font-black text-white shadow-sm transition-all"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFC500]" />
            <span>Direct to AI Interview ➔</span>
          </button>
        </div>
      </div>

      {!submitted ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_260px]">
          {/* Main Question Area */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-soft">
                Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-navy">
                Topic: {currentQ.topic}
              </span>
            </div>

            <h4 className="mt-4 text-base font-bold text-navy leading-relaxed">
              {currentQ.question}
            </h4>

            {/* Options */}
            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt, oIdx) => {
                const isSelected = selectedAnswers[currentIndex] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => handleSelectOption(currentIndex, oIdx)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-xs font-semibold transition-all",
                      isSelected
                        ? "border-royal bg-royal/10 text-royal shadow-sm"
                        : "border-border bg-white text-navy-soft hover:bg-slate-50 hover:text-navy",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        isSelected
                          ? "bg-gradient-brand text-white"
                          : "border border-border text-navy-soft",
                      )}
                    >
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Question Navigation Footer */}
            <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-4">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((c) => c - 1)}
                className="rounded-xl border border-border px-4 py-2 text-xs font-bold text-navy disabled:opacity-40"
              >
                ← Previous
              </button>

              {currentIndex < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((c) => c + 1)}
                  className="bg-navy inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold text-white hover:bg-royal"
                >
                  Next Question →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-violet/25 hover:scale-105 active:scale-95"
                >
                  Submit Assessment
                </button>
              )}
            </div>
          </div>

          {/* Question Palette Sidebar */}
          <div className="rounded-2xl border border-border bg-slate-50 p-5">
            <h5 className="font-display text-xs font-black text-navy uppercase tracking-wider">
              Question Palette
            </h5>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {questions.map((_, i) => {
                const isAnswered = selectedAnswers[i] !== undefined;
                const isCurrent = currentIndex === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentIndex(i)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold transition-all",
                      isCurrent && "ring-2 ring-royal ring-offset-2",
                      isAnswered
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "border border-border bg-white text-navy-soft hover:bg-slate-100",
                    )}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-2 border-t border-border pt-4 text-[11px] text-navy-soft">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emerald-600" />
                <span>Answered ({Object.keys(selectedAnswers).length})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border border-border bg-white" />
                <span>Unanswered ({questions.length - Object.keys(selectedAnswers).length})</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="mt-6 w-full rounded-xl bg-navy py-2.5 text-xs font-bold text-white hover:bg-royal transition-colors"
            >
              Finish & Submit
            </button>
          </div>
        </div>
      ) : (
        /* Result Breakdown State */
        <div className="mt-6 space-y-6 animate-fade-in">
          <div
            className={cn(
              "rounded-3xl border p-6 text-center sm:p-8",
              passed ? "border-emerald-200 bg-emerald-50/70" : "border-rose-200 bg-rose-50/70",
            )}
          >
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black",
                passed ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800",
              )}
            >
              {passed ? "Assessment Passed" : "Needs Retake"}
            </span>
            <h4 className="font-display mt-2 text-3xl font-black text-navy sm:text-4xl">
              Score: {score} / {questions.length} ({percentage}%)
            </h4>
            <p className="mt-1 text-xs text-navy-soft max-w-md mx-auto">
              {passed
                ? "Congratulations! You have demonstrated strong subject competency and unlocked the AI Technical Mock Interview."
                : "You completed the quiz! You can proceed directly to the AI Interview now or retake the quiz to improve your score."}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleProceed}
                className="bg-gradient-brand inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-black text-white shadow-xl shadow-violet/25 hover:scale-105 active:scale-95 transition-all"
              >
                <Sparkles className="h-4 w-4 text-[#FFC500]" />
                <span>
                  {topic === "c-language"
                    ? "Open C Language AI Voice Mock Interview"
                    : "Proceed to AI Mock Interview"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-navy inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition-all"
              >
                <RotateCcw className="h-4 w-4" />
                Retake Quiz
              </button>
            </div>
          </div>

          {/* Question Explanations Review */}
          <div className="space-y-4">
            <h5 className="font-display text-base font-bold text-navy">
              Answer Review & Explanations
            </h5>
            {questions.map((q, idx) => {
              const userPick = selectedAnswers[idx];
              const isCorrect = userPick === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-border bg-slate-50/60 p-4 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-navy">
                      Q{idx + 1}. {q.question}
                    </p>
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" /> Correct
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-rose-600">
                        <XCircle className="h-4 w-4" /> Incorrect
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-[11px] text-navy-soft">
                    Your answer:{" "}
                    <span className={cn("font-bold", isCorrect ? "text-emerald-700" : "text-rose-700")}>
                      {userPick !== undefined ? q.options[userPick] : "Not answered"}
                    </span>
                    {!isCorrect && (
                      <span className="ml-3 text-emerald-700 font-bold">
                        · Correct answer: {q.options[q.correctIndex]}
                      </span>
                    )}
                  </p>

                  <div className="mt-2 rounded-xl bg-white p-3 border border-border/70 text-[11px] text-navy-soft">
                    <strong className="text-navy">Explanation:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
