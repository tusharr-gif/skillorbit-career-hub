import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Sparkles,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Volume2,
  RotateCcw,
  Download,
  AlertCircle,
  FileText,
  ShieldCheck,
  Play,
  Briefcase,
  ArrowRight,
  Square,
  Radio,
  Trash2,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface EvaluatedQuestion {
  id: number;
  question: string;
  userResponse: string;
  status: "unattempted" | "incorrect" | "partially_correct" | "proficient";
  score: number;
  feedback: string;
  matchedKeywords: string[];
}

export interface InterviewEvaluationResult {
  score: number;
  passed: boolean;
  attemptedCount: number;
  totalQuestions: number;
  evaluatedQuestions: EvaluatedQuestion[];
  rubric: {
    dim: string;
    score: number;
    desc: string;
  }[];
}

interface AIInterviewStudioProps {
  initialCourse?: string;
  initialTopic?: "c-language" | "general";
  onCertificateEligible?: (result: InterviewEvaluationResult) => void;
  onInterviewComplete?: (result: InterviewEvaluationResult) => void;
}

type Stage = "lobby" | "device-check" | "in-session" | "scorecard";

const QUESTIONS = [
  {
    id: 1,
    question:
      "Welcome! Let's start with algorithms. Could you explain the difference between BFS and DFS traversal on a graph, and in what scenario is BFS strictly preferred?",
    idealFocus: "Shortest path in unweighted graphs, queue vs stack implementation, level-order processing.",
    keywords: ["bfs", "dfs", "queue", "stack", "fifo", "lifo", "level", "shortest", "path", "unweighted", "graph", "recursion"],
    sampleResponse:
      "BFS traverses level by level using a FIFO queue, making it ideal for finding the shortest path in unweighted graphs. DFS explores as deep as possible using recursion or a stack, which is suited for topological sorting, cycle detection, and maze backtracking.",
  },
  {
    id: 2,
    question:
      "Great. Now regarding frontend architecture: how does React 19 differ in rendering mechanisms, and how would you optimize performance for high-frequency state updates?",
    idealFocus: "Concurrent features, useTransition, memoization, virtualization, debouncing.",
    keywords: ["react", "compiler", "memo", "action", "transition", "concurrent", "virtual", "throttle", "debounce", "render", "state"],
    sampleResponse:
      "React 19 optimizes rendering with automatic compiler memoization, actions, and enhanced concurrent rendering. For high-frequency state updates, I use useTransition to mark non-urgent updates, virtualize long lists, and throttle rapid event handlers.",
  },
  {
    id: 3,
    question:
      "In a distributed system, how would you design an idempotency key mechanism for payment or course enrollment APIs to prevent double charging?",
    idealFocus: "Unique token, Redis/PostgreSQL atomic locks, cache TTL, deterministic response replay.",
    keywords: ["idempotency", "redis", "key", "token", "atomic", "cache", "duplicate", "replay", "ttl", "header", "lock"],
    sampleResponse:
      "The client sends a unique Idempotency-Key header with the request. The backend checks a fast key-value store like Redis using atomic SETNX. If processing, subsequent requests wait or reject. Once completed, the response is cached and replayed for duplicate tokens within a 24-hour window.",
  },
  {
    id: 4,
    question:
      "Lastly, tell me about a challenging bug you encountered in one of your college projects and how you systematically diagnosed and resolved it.",
    idealFocus: "STAR method: Situation, Task, Action, Result, debugging tooling, test verification.",
    keywords: ["bug", "debug", "devtools", "inspector", "race", "websocket", "state", "test", "isolated", "fixed", "log", "reproduce"],
    sampleResponse:
      "During our college mini project, we noticed erratic state synchronization between WebSockets and our local store. I used Chrome DevTools network throttler and WebSocket frame inspector to isolate race conditions, then implemented optimistic updates with rollback mechanisms, eliminating the glitch.",
  },
];

const C_INTERVIEW_QUESTIONS = [
  {
    id: 1,
    question:
      "Welcome! Today we will evaluate your C Programming and Systems Foundations. To start: could you explain how pointers work in C, what pointer arithmetic does, and why pointer types matter during arithmetic operations?",
    idealFocus: "Memory addresses, dereferencing, sizeof(type) arithmetic step, void* limitations.",
    keywords: ["pointer", "address", "memory", "dereference", "sizeof", "type", "byte", "scale", "arithmetic", "buffer", "index"],
    sampleResponse:
      "A pointer stores the memory address of a variable. Pointer arithmetic automatically scales by sizeof(datatype) — incrementing an int* moves forward by 4 bytes. This enables direct buffer indexing and memory-mapped hardware access.",
  },
  {
    id: 2,
    question:
      "Now regarding dynamic memory management: how does malloc() differ from calloc(), and how do you detect and prevent memory leaks and dangling pointers in production C code?",
    idealFocus: "Heap allocation, zero-initialization, free(), setting to NULL, Valgrind/ASan.",
    keywords: ["malloc", "calloc", "heap", "zero", "free", "leak", "dangling", "null", "valgrind", "uninitialized", "asan", "allocate"],
    sampleResponse:
      "Both allocate heap memory, but calloc() zeroes all bytes and accepts item count and size, while malloc() leaves memory uninitialized. Memory leaks are prevented by pairing every allocation with free(), setting freed pointers to NULL, and using Valgrind or AddressSanitizer.",
  },
  {
    id: 3,
    question:
      "How does stack memory differ from heap memory in C, and what are the primary root causes of Segmentation Faults (SIGSEGV)?",
    idealFocus: "Stack frames, automatic vs manual lifetime, buffer overflows, null dereference, string null terminator.",
    keywords: ["stack", "heap", "sigsegv", "segmentation", "fault", "overflow", "null", "bound", "crash", "frame", "boundary", "memory"],
    sampleResponse:
      "Stack memory is managed automatically by function stack frames with fast push/pop allocation, while heap memory requires manual allocation with malloc(). Segmentation faults occur when a program attempts to access memory it doesn't own — such as dereferencing NULL or writing past array boundaries.",
  },
  {
    id: 4,
    question:
      "Lastly, explain struct padding and memory alignment in C. Why might sizeof(struct { char a; int b; }) be 8 bytes instead of 5 bytes on modern architectures?",
    idealFocus: "CPU memory bus cycles, word boundaries, compiler padding bytes, #pragma pack.",
    keywords: ["padding", "alignment", "align", "boundary", "word", "byte", "cpu", "bus", "struct", "multiple", "pragma", "cycles"],
    sampleResponse:
      "Modern CPUs access memory most efficiently on naturally aligned word boundaries. Compilers insert 3 padding bytes after char a so that int b starts at a memory address divisible by 4, optimizing CPU fetch cycles.",
  },
];

export function AIInterviewStudio({
  initialCourse = "Data Structures & Algorithms Mastery",
  initialTopic = "general",
  onCertificateEligible,
}: AIInterviewStudioProps) {
  const [stage, setStage] = useState<Stage>("lobby");
  const [selectedRole, setSelectedRole] = useState(
    initialTopic === "c-language" ? "C & Systems Software Engineer" : "Full Stack SDE-1",
  );
  const questions = initialTopic === "c-language" ? C_INTERVIEW_QUESTIONS : QUESTIONS;
  const [consentGranted, setConsentGranted] = useState(true);

  // Media states
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sessionVideoRef = useRef<HTMLVideoElement | null>(null);

  // Interview session states
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [userTranscriptList, setUserTranscriptList] = useState<string[]>([]);
  const [secondsRemaining, setSecondsRemaining] = useState(600); // 10 mins

  // Setup video stream on device-check or in-session
  const startCamera = async () => {
    try {
      setCameraError(null);
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const userStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setStream(userStream);
        if (videoRef.current) {
          videoRef.current.srcObject = userStream;
        }
      } else {
        setCameraError("Media devices not supported in this browser; running in simulator mode.");
      }
    } catch (err: any) {
      console.warn("Camera access not available or denied:", err);
      setCameraError("Camera access preview unavailable. Simulator mode enabled.");
    }
  };

  const stopCamera = () => {
    stopSpeechRecognition();
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  // Candidate Speech-to-Text Recognition (Mic Input)
  const [isRecordingAnswer, setIsRecordingAnswer] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const accumulatedSpeechRef = useRef<string>("");

  const stopSpeechRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsRecordingAnswer(false);
  };

  const startSpeechRecognition = () => {
    const SpeechRecognitionClass =
      typeof window !== "undefined"
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechRecognitionClass) {
      setSpeechSupported(false);
      setSpeechError("Speech recognition is not natively supported in this browser. You can type your answer directly.");
      return;
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }

      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-IN"; // Supports English (India), Hinglish, and systems technical terms

      const baseText = userAnswer.trim();
      accumulatedSpeechRef.current = baseText ? baseText + " " : "";

      recognition.onstart = () => {
        setIsRecordingAnswer(true);
        setSpeechError(null);
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = "";
        for (let i = 0; i < event.results.length; ++i) {
          currentTranscript += event.results[i][0].transcript;
        }
        setUserAnswer(accumulatedSpeechRef.current + currentTranscript);
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        if (event.error === "not-allowed") {
          setSpeechError("Microphone access permission was denied. Please allow microphone in browser.");
          setIsRecordingAnswer(false);
        } else if (event.error === "no-speech") {
          // Ignore transient pause
        } else {
          setIsRecordingAnswer(false);
        }
      };

      recognition.onend = () => {
        setIsRecordingAnswer(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn("Speech recognition startup error:", err);
      setIsRecordingAnswer(false);
    }
  };

  const toggleSpeechRecognition = () => {
    if (isRecordingAnswer) {
      stopSpeechRecognition();
    } else {
      startSpeechRecognition();
    }
  };

  useEffect(() => {
    if (stage === "device-check") {
      startCamera();
    }
    return () => {
      // cleanup when unmounting
      stopSpeechRecognition();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (stage === "scorecard") {
        stopCamera();
      }
    };
  }, [stage]);

  // Bind video element whenever stream changes
  useEffect(() => {
    if (stream) {
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      if (sessionVideoRef.current) {
        sessionVideoRef.current.srcObject = stream;
      }
    }
  }, [stream, stage]);

  // Timer countdown in session
  useEffect(() => {
    let timer: any;
    if (stage === "in-session" && secondsRemaining > 0) {
      timer = setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [stage, secondsRemaining]);

  // ElevenLabs synthetic voice playback using browser SpeechSynthesis
  const speakCurrentQuestion = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsListening(true);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsListening(true);
      };
      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(false);
      setIsListening(true);
    }
  };

  const [evaluationResult, setEvaluationResult] = useState<InterviewEvaluationResult | null>(null);

  const evaluateAllResponsesFromList = (answers: string[]): InterviewEvaluationResult => {
    const evaluatedQuestions = questions.map((q, idx) => {
      const response = (answers[idx] || "").trim();
      const lower = response.toLowerCase();

      // 1. Unattempted
      if (!response || response.length === 0) {
        return {
          id: q.id,
          question: q.question,
          userResponse: "Skipped / No Answer Recorded",
          status: "unattempted" as const,
          score: 0,
          feedback: "No spoken or typed answer was recorded for this question. Question was skipped.",
          matchedKeywords: [],
        };
      }

      // 2. Too short / inadequate
      if (response.length < 15) {
        return {
          id: q.id,
          question: q.question,
          userResponse: response,
          status: "incorrect" as const,
          score: 18,
          feedback: "Answer is too brief or incomplete to demonstrate technical competency.",
          matchedKeywords: [],
        };
      }

      // 3. Keyword matching & relevance
      const matched = q.keywords.filter((kw) => lower.includes(kw.toLowerCase()));
      const wordCount = response.split(/\s+/).length;

      if (matched.length === 0) {
        return {
          id: q.id,
          question: q.question,
          userResponse: response,
          status: "incorrect" as const,
          score: 28,
          feedback: `Response did not cover required core technical concepts (${q.idealFocus}).`,
          matchedKeywords: [],
        };
      } else if (matched.length === 1) {
        return {
          id: q.id,
          question: q.question,
          userResponse: response,
          status: "partially_correct" as const,
          score: 52,
          feedback: `Mentioned basic concept "${matched[0]}", but lacked deeper explanation of mechanics and memory behavior.`,
          matchedKeywords: matched,
        };
      } else if (matched.length === 2) {
        return {
          id: q.id,
          question: q.question,
          userResponse: response,
          status: "partially_correct" as const,
          score: 72,
          feedback: `Good attempt covering ${matched.join(" & ")}. Demonstrated sound conceptual direction.`,
          matchedKeywords: matched,
        };
      } else {
        const calculatedScore = Math.min(
          96,
          82 + (matched.length - 3) * 4 + (wordCount >= 20 ? 6 : 0),
        );
        return {
          id: q.id,
          question: q.question,
          userResponse: response,
          status: "proficient" as const,
          score: calculatedScore,
          feedback: `Strong technical response explaining ${matched.slice(0, 4).join(", ")} clearly.`,
          matchedKeywords: matched,
        };
      }
    });

    const sumScore = evaluatedQuestions.reduce((acc, curr) => acc + curr.score, 0);
    const overallScore = Math.round(sumScore / evaluatedQuestions.length);
    const passed = overallScore >= 60;
    const attemptedCount = evaluatedQuestions.filter((eq) => eq.status !== "unattempted").length;

    const rubric = [
      {
        dim: "Domain Knowledge",
        score: Math.min(100, Math.max(10, Math.round(overallScore * 1.02))),
        desc:
          overallScore >= 60
            ? "Accurate understanding of fundamental systems, pointers, and memory lifecycles."
            : "Significant gaps in foundational architecture; core concepts omitted or inaccurate.",
      },
      {
        dim: "Technical Accuracy",
        score: Math.min(100, Math.max(10, Math.round(overallScore * 0.98))),
        desc:
          overallScore >= 60
            ? "Well-structured explanations using precise terminology and logical pacing."
            : "Missing key technical mechanics and terminology required for production systems.",
      },
      {
        dim: "Problem Solving & Memory Safety",
        score: Math.min(100, Math.max(10, Math.round(overallScore * 0.95))),
        desc:
          overallScore >= 60
            ? "Identified memory hazards (leaks, SIGSEGV) with sound defensive strategies."
            : "Did not identify key edge cases, null dereferencing or boundary violations.",
      },
      {
        dim: "Fluency & Response Completeness",
        score: Math.min(
          100,
          Math.max(10, Math.round((attemptedCount / evaluatedQuestions.length) * 100)),
        ),
        desc: `${attemptedCount} of ${evaluatedQuestions.length} questions attempted during the voice session.`,
      },
      {
        dim: "Architectural Tradeoffs",
        score: Math.min(100, Math.max(10, Math.round(overallScore * 0.92))),
        desc:
          overallScore >= 60
            ? "Solid understanding of stack vs heap, padding vs memory density."
            : "Needs to review trade-offs between dynamic allocation and stack efficiency.",
      },
    ];

    return {
      score: overallScore,
      passed,
      attemptedCount,
      totalQuestions: evaluatedQuestions.length,
      evaluatedQuestions,
      rubric,
    };
  };

  const handleStartSession = () => {
    setStage("in-session");
    setCurrentQIndex(0);
    setUserAnswer("");
    const firstQ = questions[0]!.question;
    setTimeout(() => {
      speakCurrentQuestion(firstQ);
    }, 600);
  };

  const handleResetInterview = () => {
    setUserTranscriptList([]);
    setUserAnswer("");
    setCurrentQIndex(0);
    setSecondsRemaining(600);
    setEvaluationResult(null);
    setStage("lobby");
  };

  const handleNextQuestion = () => {
    stopSpeechRecognition();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    const recordedAnswer = userAnswer.trim();
    const updatedAnswers = [...userTranscriptList];
    updatedAnswers[currentQIndex] = recordedAnswer;
    setUserTranscriptList(updatedAnswers);
    setUserAnswer("");

    if (currentQIndex < questions.length - 1) {
      const nextIdx = currentQIndex + 1;
      setCurrentQIndex(nextIdx);
      setTimeout(() => {
        speakCurrentQuestion(questions[nextIdx]!.question);
      }, 400);
    } else {
      // Finished all questions! Evaluate real candidate answers!
      stopCamera();
      const evalResult = evaluateAllResponsesFromList(updatedAnswers);
      setEvaluationResult(evalResult);
      setStage("scorecard");
      if (onInterviewComplete) {
        onInterviewComplete(evalResult);
      }
      if (evalResult.passed && onCertificateEligible) {
        onCertificateEligible(evalResult);
      }
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${rem.toString().padStart(2, "0")}`;
  };

  return (
    <div className="rounded-3xl border border-border bg-white shadow-xl shadow-navy/5 overflow-hidden">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-border bg-slate-900 px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="bg-gradient-brand flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md">
            <Mic className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-base font-black">AI Voice Interview Studio</h2>
              <span className="rounded-full bg-violet/30 px-2 py-0.5 text-[10px] font-bold text-violet-300">
                ElevenLabs Conversational AI
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Role: <span className="font-bold text-slate-200">{selectedRole}</span> · Candidate:{" "}
              <span className="text-royal font-bold">Candidate (SY CS)</span>
            </p>
          </div>
        </div>

        {stage === "in-session" && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl bg-slate-800 px-3.5 py-1.5 text-xs font-mono font-bold text-amber-400">
              <Clock className="h-4 w-4" />
              {formatTime(secondsRemaining)}
            </div>
            <button
              type="button"
              onClick={handleNextQuestion}
              className="bg-rose-600 hover:bg-rose-700 rounded-xl px-3 py-1.5 text-xs font-bold text-white transition-colors"
            >
              Finish Early
            </button>
          </div>
        )}
      </div>

      {/* ================= STAGE 1: LOBBY ================= */}
      {stage === "lobby" && (
        <div className="p-6 sm:p-10">
          <div className="max-w-2xl">
            <span className="rounded-full bg-violet/10 px-3 py-1 text-xs font-black text-violet uppercase">
              Phase 5 of Core Journey
            </span>
            <h3 className="font-display mt-3 text-2xl font-black text-navy sm:text-3xl">
              Conversational AI Technical Interview
            </h3>
            <p className="mt-2 text-sm text-navy-soft leading-relaxed">
              Step into an authentic spoken technical interview. Our AI recruiter evaluates your
              problem-solving structure, domain mastery, and communication conciseness without biased
              biometrics.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Role & Course Selection */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-navy uppercase">Select Target Role</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {[
                    "Full Stack SDE-1",
                    "Frontend Engineer",
                    "Data Structures Specialist",
                    "AI/ML Engineer Intern",
                  ].map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={cn(
                        "rounded-xl p-3 text-left text-xs font-bold transition-all",
                        selectedRole === role
                          ? "border-2 border-royal bg-royal/10 text-royal shadow-sm"
                          : "border border-border bg-slate-50 text-navy-soft hover:bg-sky-soft",
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Linked Prerequisites */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                  <CheckCircle2 className="h-4 w-4" />
                  Prerequisites Cleared
                </div>
                <p className="mt-1 text-xs text-emerald-700">
                  Course completion: 100% · Quiz score: 92% (Passed)
                </p>
              </div>
            </div>

            {/* AI Safeguards & Consent Notice (Section 4 Blueprint Rules) */}
            <div className="rounded-2xl border border-border bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-navy font-bold text-xs">
                <ShieldCheck className="h-4 w-4 text-royal" />
                AI Safeguards & Privacy Disclosure
              </div>
              <ul className="mt-3 space-y-2 text-xs text-navy-soft">
                <li className="flex items-start gap-2">
                  <span className="text-royal font-bold">•</span>
                  <span>
                    <strong>Explicit Permission:</strong> Camera & mic are used for your local video
                    preview and speech evaluation only.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-royal font-bold">•</span>
                  <span>
                    <strong>Fair Evaluation:</strong> No emotion recognition, accent bias, or
                    appearance scoring.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-royal font-bold">•</span>
                  <span>
                    <strong>Non-Camera Option:</strong> Audio-only or simulated transcript practice
                    is available if no webcam is present.
                  </span>
                </li>
              </ul>

              <label className="mt-4 flex items-start gap-2.5 rounded-xl border border-royal/30 bg-white p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentGranted}
                  onChange={(e) => setConsentGranted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded text-royal focus:ring-royal"
                />
                <span className="text-xs font-semibold text-navy">
                  I give explicit consent for camera/mic device checks and conversational AI
                  evaluation.
                </span>
              </label>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setStage("device-check")}
              className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold transition-all"
            >
              <Video className="h-4 w-4 text-royal" />
              <span>Camera & Mic Check</span>
            </button>

            <button
              type="button"
              onClick={handleStartSession}
              className="bg-gradient-brand inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs font-black text-white shadow-xl shadow-violet/25 hover:scale-105 active:scale-95 transition-all"
            >
              <Sparkles className="h-4 w-4 text-[#FFC500]" />
              <span>Enter Virtual Interview Room ➔</span>
            </button>
          </div>
        </div>
      )}

      {/* ================= STAGE 2: DEVICE CHECK ================= */}
      {stage === "device-check" && (
        <div className="p-6 sm:p-10">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-black text-navy">
              Camera & Microphone Setup
            </h3>
            <p className="mt-1 text-xs text-navy-soft">
              Verify your equipment before entering the virtual interview room.
            </p>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Live Camera Preview Box */}
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border-2 border-slate-800 bg-slate-900 shadow-xl flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={cn("h-full w-full object-cover", (!cameraEnabled || cameraError) && "hidden")}
              />

              {(!cameraEnabled || cameraError) && (
                <div className="text-center p-6 text-slate-300">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800 text-slate-400">
                    <VideoOff className="h-8 w-8" />
                  </div>
                  <p className="mt-3 text-xs font-bold text-white">Camera Preview Inactive</p>
                  <p className="mt-1 text-[11px] text-slate-400 max-w-xs">
                    {cameraError || "Camera disabled. You can still proceed in Audio/Simulator Mode."}
                  </p>
                </div>
              )}

              {/* Overlay candidate badge */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Candidate Profile
              </div>
            </div>

            {/* Device Controls & Checklist */}
            <div className="flex flex-col justify-between space-y-4 rounded-3xl border border-border bg-slate-50 p-6">
              <div>
                <h4 className="font-display text-sm font-bold text-navy">Hardware Status</h4>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-border">
                    <div className="flex items-center gap-2.5">
                      <Video className="h-4 w-4 text-royal" />
                      <span className="text-xs font-semibold text-navy">HD Web Camera</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCameraEnabled(!cameraEnabled)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-xs font-bold",
                        cameraEnabled ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600",
                      )}
                    >
                      {cameraEnabled ? "Connected" : "Off"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-border">
                    <div className="flex items-center gap-2.5">
                      <Mic className="h-4 w-4 text-royal" />
                      <span className="text-xs font-semibold text-navy">Microphone Input</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMicEnabled(!micEnabled)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-xs font-bold",
                        micEnabled ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600",
                      )}
                    >
                      {micEnabled ? "Testing OK" : "Muted"}
                    </button>
                  </div>

                  {/* Volume visualizer simulation */}
                  <div className="rounded-xl bg-white p-3 border border-border">
                    <div className="flex justify-between text-[11px] font-bold text-navy-soft">
                      <span>Mic Sensitivity</span>
                      <span className="text-emerald-600">Optimal</span>
                    </div>
                    <div className="mt-2 flex gap-1">
                      {[40, 65, 80, 50, 75, 90, 60, 45, 70, 85, 30].map((h, i) => (
                        <div
                          key={i}
                          className="h-4 flex-1 rounded-full bg-emerald-500/80 animate-pulse"
                          style={{ height: `${(h / 100) * 20}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={handleStartSession}
                  className="bg-gradient-brand w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white shadow-lg shadow-violet/25 hover:scale-[1.02] active:scale-95"
                >
                  <Play className="h-4 w-4" />
                  Join Interview Room
                </button>
                <button
                  type="button"
                  onClick={() => setStage("lobby")}
                  className="w-full text-center text-xs font-bold text-navy-soft hover:underline py-1"
                >
                  Back to Lobby
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 3: IN SESSION ================= */}
      {stage === "in-session" && (
        <div className="p-6 sm:p-8 bg-slate-950 text-white">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* AI Recruiter Pane */}
            <div className="relative flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900 p-6 min-h-[380px]">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="bg-gradient-brand flex h-8 w-8 items-center justify-center rounded-xl text-white font-extrabold text-xs">
                      AI
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">ElevenLabs AI Recruiter</p>
                      <p className="text-[10px] text-slate-400">Technical Interviewer · SDE Panel</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold",
                      isSpeaking
                        ? "bg-violet-900/60 text-violet-300 border border-violet-700"
                        : "bg-slate-800 text-slate-400",
                    )}
                  >
                    {isSpeaking && <span className="h-2 w-2 rounded-full bg-violet-400 animate-ping" />}
                    {isSpeaking ? "Speaking..." : "Listening to Candidate"}
                  </span>
                </div>

                {/* Animated Waveform Visualizer */}
                <div className="my-8 flex items-center justify-center gap-2">
                  {[20, 45, 60, 90, 100, 75, 50, 85, 65, 40, 25].map((val, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "w-2 rounded-full transition-all duration-300",
                        isSpeaking ? "bg-gradient-brand animate-pulse" : "bg-slate-700 h-3",
                      )}
                      style={{
                        height: isSpeaking ? `${val * 0.8}px` : "12px",
                      }}
                    />
                  ))}
                </div>

                {/* Current Question Display */}
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">
                    Question {currentQIndex + 1} of {questions.length}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-100">
                    "{questions[currentQIndex]?.question}"
                  </p>
                </div>
              </div>

              {/* Action: replay audio */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => speakCurrentQuestion(questions[currentQIndex]!.question)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Repeat Question
                </button>

                <span className="text-[11px] text-slate-500">
                  Focus: {questions[currentQIndex]?.idealFocus}
                </span>
              </div>
            </div>

            {/* Candidate Feed & Speech Response Pane */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900 p-6 min-h-[380px]">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold text-slate-300">Candidate Video & Voice</span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-950 border border-emerald-800 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                      Mic Active
                    </span>
                  </div>
                </div>

                {/* Camera View */}
                <div className="relative mt-3 h-44 w-full overflow-hidden rounded-2xl bg-black">
                  <video
                    ref={sessionVideoRef}
                    autoPlay
                    playsInline
                    muted
                    className={cn("h-full w-full object-cover", (!cameraEnabled || cameraError) && "hidden")}
                  />
                  {(!cameraEnabled || cameraError) && (
                    <div className="flex h-full w-full items-center justify-center text-center p-4">
                      <div>
                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-400">
                          <VideoOff className="h-5 w-5" />
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-300">Camera Off / Voice Only</p>
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-2 left-2 flex items-center gap-2 rounded bg-black/70 px-2 py-0.5 text-[10px] text-white">
                    <span>Candidate · SY CS</span>
                    {isRecordingAnswer && (
                      <span className="flex items-center gap-1 text-rose-400 font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-ping" />
                        🔴 Recording
                      </span>
                    )}
                  </div>
                </div>

                {/* Live Speech Answer Box with Direct Voice Mic Controls */}
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
                      <span>Candidate Spoken Response</span>
                      {isRecordingAnswer ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-400 animate-pulse">
                          <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                          🔴 Mic LIVE · Speak Now
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-slate-400">
                          (Speak via Mic or Type)
                        </span>
                      )}
                    </label>

                    <div className="flex items-center gap-2">
                      {userAnswer && (
                        <button
                          type="button"
                          onClick={() => setUserAnswer("")}
                          className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-400 transition-colors"
                        >
                          <Trash2 className="h-3 w-3" />
                          Clear
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setUserAnswer(questions[currentQIndex]?.sampleResponse || "")
                        }
                        className="text-[11px] text-royal font-bold hover:underline"
                      >
                        Fill Model Answer
                      </button>
                    </div>
                  </div>

                  {/* Prominent Speaking Mic Button with Sound Wave Visualizer */}
                  <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-2.5">
                    <button
                      type="button"
                      onClick={toggleSpeechRecognition}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-all shadow-md cursor-pointer",
                        isRecordingAnswer
                          ? "bg-rose-600 hover:bg-rose-700 shadow-rose-900/50 scale-102 ring-2 ring-rose-400 animate-pulse"
                          : "bg-gradient-brand hover:scale-102 shadow-violet-900/40",
                      )}
                    >
                      {isRecordingAnswer ? (
                        <>
                          <Square className="h-3.5 w-3.5 fill-white" />
                          <span>Stop Speaking (Mic OFF)</span>
                        </>
                      ) : (
                        <>
                          <Mic className="h-4 w-4 text-amber-300" />
                          <span>🎙️ Speak Answer (Mic ON)</span>
                        </>
                      )}
                    </button>

                    {/* Dynamic Sound Wave visualizer while user is speaking */}
                    {isRecordingAnswer && (
                      <div className="flex items-center gap-1 pl-1">
                        {[40, 75, 95, 60, 100, 80, 50, 90, 65, 30].map((h, i) => (
                          <div
                            key={i}
                            className="w-1 rounded-full bg-rose-400 animate-pulse"
                            style={{
                              height: `${(h / 100) * 18 + 4}px`,
                              animationDuration: `${0.3 + (i % 4) * 0.15}s`,
                            }}
                          />
                        ))}
                        <span className="ml-2 text-[11px] font-bold text-rose-300">
                          Listening... bolte rahiye, words transcribe ho rahe hain
                        </span>
                      </div>
                    )}

                    {!isRecordingAnswer && (
                      <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                        <Radio className="h-3 w-3 text-emerald-400" />
                        Click mic to speak your answer in English or Hinglish
                      </span>
                    )}
                  </div>

                  {speechError && (
                    <div className="rounded-xl border border-amber-800/40 bg-amber-950/30 p-2.5 text-[11px] text-amber-300 flex items-center gap-2">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{speechError}</span>
                    </div>
                  )}

                  <textarea
                    rows={3}
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Boliye... aapke spoken words automatically yahan transcribe ho jayenge, ya fir aap type bhi kar sakte hain..."
                    className={cn(
                      "mt-1 w-full rounded-xl border bg-slate-950 p-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none transition-colors",
                      isRecordingAnswer
                        ? "border-rose-500/70 ring-1 ring-rose-500/40"
                        : "border-slate-700 focus:border-royal",
                    )}
                  />
                </div>
              </div>

              {/* Submit answer / next */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800">
                <span className="text-[11px] text-slate-400">
                  {currentQIndex + 1} of {questions.length} Questions Answered
                </span>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold text-white shadow-md shadow-violet/30 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  {currentQIndex === questions.length - 1 ? "Complete Interview" : "Submit & Next Question"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 4: SCORECARD / REPORT ================= */}
      {stage === "scorecard" && (() => {
        const res = evaluationResult || evaluateAllResponsesFromList(userTranscriptList);
        return (
          <div className="p-6 sm:p-10 animate-fade-in space-y-8">
            {/* Top Result Banner */}
            <div
              className={cn(
                "rounded-3xl border p-6 sm:p-8 transition-all",
                res.passed
                  ? "border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50 to-white"
                  : "border-rose-200 bg-gradient-to-br from-rose-50 via-amber-50 to-white",
              )}
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black",
                      res.passed
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800",
                    )}
                  >
                    {res.passed ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Interview Cleared · Passing Threshold Met (≥60%)
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        Passing Threshold Not Met · Minimum 60% Required
                      </>
                    )}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-black text-navy sm:text-3xl">
                    Overall Candidate Score: {res.score} / 100
                  </h3>
                  <p className="mt-1 text-sm text-navy-soft">
                    Candidate: <strong>Student Applicant</strong> · Role:{" "}
                    <strong>{selectedRole}</strong> · Attempted:{" "}
                    <strong>
                      {res.attemptedCount} of {res.totalQuestions} Questions
                    </strong>
                  </p>
                </div>

                <div
                  className={cn(
                    "rounded-2xl border p-5 text-center shadow-md",
                    res.passed
                      ? "border-emerald-300 bg-white"
                      : "border-rose-300 bg-white",
                  )}
                >
                  <span className="text-[10px] font-black text-navy-soft uppercase">
                    Evaluation Verdict
                  </span>
                  <p
                    className={cn(
                      "font-display mt-1 text-lg font-black",
                      res.passed ? "text-emerald-700" : "text-rose-700",
                    )}
                  >
                    {res.passed ? "READY FOR CAMPUS HIRING" : "NEEDS IMPROVEMENT · RETAKE"}
                  </p>
                  <p className="text-[11px] text-navy-soft font-semibold">
                    {res.passed
                      ? "Certified Competency Achieved"
                      : "Passing Score: 60% Required"}
                  </p>
                </div>
              </div>
            </div>

            {/* Question-by-Question Real-Time Evaluation Breakdown */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <div>
                  <h4 className="font-display text-lg font-black text-navy">
                    Real-Time Question Responses & AI Grading
                  </h4>
                  <p className="text-xs text-navy-soft">
                    Exact breakdown of your spoken voice answers and AI evaluation scoring
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="rounded-lg bg-emerald-100 px-2 py-1 text-emerald-800">
                    {res.evaluatedQuestions.filter((q) => q.status === "proficient").length} Proficient
                  </span>
                  <span className="rounded-lg bg-amber-100 px-2 py-1 text-amber-800">
                    {res.evaluatedQuestions.filter((q) => q.status === "partially_correct").length} Partial
                  </span>
                  <span className="rounded-lg bg-rose-100 px-2 py-1 text-rose-800">
                    {res.evaluatedQuestions.filter((q) => q.status === "incorrect" || q.status === "unattempted").length} Incomplete
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                {res.evaluatedQuestions.map((eq, i) => (
                  <div
                    key={eq.id}
                    className={cn(
                      "rounded-2xl border p-5 transition-all text-xs",
                      eq.status === "proficient" && "border-emerald-200 bg-emerald-50/30",
                      eq.status === "partially_correct" && "border-amber-200 bg-amber-50/30",
                      (eq.status === "incorrect" || eq.status === "unattempted") &&
                        "border-rose-200 bg-rose-50/30",
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b pb-3 border-border/60">
                      <div className="max-w-2xl">
                        <span className="font-bold text-navy-soft text-[11px]">
                          Question {i + 1}
                        </span>
                        <p className="font-semibold text-navy mt-0.5 text-sm">
                          "{eq.question}"
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-black uppercase",
                            eq.status === "proficient" && "bg-emerald-100 text-emerald-800",
                            eq.status === "partially_correct" && "bg-amber-100 text-amber-800",
                            eq.status === "incorrect" && "bg-rose-100 text-rose-800",
                            eq.status === "unattempted" && "bg-slate-200 text-slate-700",
                          )}
                        >
                          {eq.status === "unattempted"
                            ? "Skipped / Unattempted"
                            : eq.status === "incorrect"
                              ? "Needs Work"
                              : eq.status === "partially_correct"
                                ? "Partially Correct"
                                : "Proficient"}
                        </span>
                        <span
                          className={cn(
                            "font-display text-base font-black px-2 py-0.5 rounded-lg",
                            eq.score >= 70
                              ? "text-emerald-700 bg-emerald-100"
                              : eq.score >= 50
                                ? "text-amber-700 bg-amber-100"
                                : "text-rose-700 bg-rose-100",
                          )}
                        >
                          {eq.score} / 100
                        </span>
                      </div>
                    </div>

                    {/* Candidate Recorded Voice Answer */}
                    <div className="mt-3">
                      <span className="text-[11px] font-bold text-navy-soft">
                        Your Spoken Transcript:
                      </span>
                      <div
                        className={cn(
                          "mt-1 rounded-xl p-3 font-mono text-xs leading-relaxed",
                          eq.status === "unattempted"
                            ? "bg-slate-100 text-slate-500 italic"
                            : "bg-white border border-border text-slate-800",
                        )}
                      >
                        {eq.userResponse}
                      </div>
                    </div>

                    {/* AI Feedback */}
                    <div className="mt-2.5 flex items-start gap-2 text-slate-600 bg-white/70 p-3 rounded-xl border border-border/50">
                      <Sparkles className="h-4 w-4 text-violet-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-900">AI Recruiter Evaluation: </span>
                        <span>{eq.feedback}</span>
                        {eq.matchedKeywords.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1 items-center">
                            <span className="text-[10px] font-bold text-slate-500">
                              Identified Concepts:
                            </span>
                            {eq.matchedKeywords.map((kw) => (
                              <span
                                key={kw}
                                className="rounded bg-blue-50 border border-blue-200 px-1.5 py-0.2 text-[10px] text-blue-700 font-semibold"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5-Dimension Rubric Breakdown */}
            <div>
              <h4 className="font-display text-lg font-black text-navy">
                Competency Rubric Evaluation
              </h4>
              <p className="text-xs text-navy-soft">
                Dynamic evaluation based on actual answers given during this interview session
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {res.rubric.map((r) => (
                  <div key={r.dim} className="rounded-2xl border border-border bg-slate-50/70 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-navy">{r.dim}</span>
                      <span
                        className={cn(
                          "font-display text-sm font-black",
                          r.score >= 60 ? "text-emerald-700" : "text-rose-700",
                        )}
                      >
                        {r.score}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          r.score >= 60 ? "bg-emerald-600" : "bg-rose-500",
                        )}
                        style={{ width: `${r.score}%` }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-navy-soft">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Decision & Actions */}
            {res.passed ? (
              <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#1C4980] p-6 text-white sm:flex-row shadow-xl">
                <div>
                  <p className="font-display text-base font-bold">
                    🎉 Verified Competency Standard Achieved!
                  </p>
                  <p className="text-xs text-blue-100">
                    You scored {res.score}/100 and demonstrated technical proficiency in the voice interview.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (onCertificateEligible) {
                        onCertificateEligible(res);
                      } else {
                        alert(
                          `Certificate generated and added to your Profile! Score: ${res.score}/100`,
                        );
                      }
                    }}
                    className="bg-[#FFC500] hover:bg-amber-400 text-slate-900 inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-black shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Award className="h-4 w-4" />
                    View Certificate
                  </button>
                  <button
                    type="button"
                    onClick={handleResetInterview}
                    className="rounded-xl border border-white/20 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5 inline mr-1" />
                    Retake Interview
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-rose-300 bg-rose-50 p-6 text-slate-900 sm:flex-row shadow-lg">
                <div>
                  <p className="font-display text-base font-bold text-rose-900 flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-rose-600" />
                    Certification Locked — Minimum 60% Passing Score Required
                  </p>
                  <p className="text-xs text-rose-700 mt-1">
                    Your current score is <strong>{res.score}/100</strong>. Because some questions were unattempted or answered inadequately, certification is withheld until passing criteria are met.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetInterview}
                  className="bg-rose-600 hover:bg-rose-700 inline-flex items-center gap-1.5 rounded-xl px-6 py-3 text-xs font-black text-white shadow-lg hover:scale-105 active:scale-95 cursor-pointer shrink-0"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retake AI Voice Interview Now
                </button>
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
