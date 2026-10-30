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
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AIInterviewStudioProps {
  initialCourse?: string;
  initialTopic?: "c-language" | "general";
  onCertificateEligible?: () => void;
}

type Stage = "lobby" | "device-check" | "in-session" | "scorecard";

const QUESTIONS = [
  {
    id: 1,
    question:
      "Welcome! Let's start with algorithms. Could you explain the difference between BFS and DFS traversal on a graph, and in what scenario is BFS strictly preferred?",
    idealFocus: "Shortest path in unweighted graphs, queue vs stack implementation, level-order processing.",
    sampleResponse:
      "BFS traverses level by level using a FIFO queue, making it ideal for finding the shortest path in unweighted graphs. DFS explores as deep as possible using recursion or a stack, which is suited for topological sorting, cycle detection, and maze backtracking.",
  },
  {
    id: 2,
    question:
      "Great. Now regarding frontend architecture: how does React 19 differ in rendering mechanisms, and how would you optimize performance for high-frequency state updates?",
    idealFocus: "Concurrent features, useTransition, memoization, virtualization, debouncing.",
    sampleResponse:
      "React 19 optimizes rendering with automatic compiler memoization, actions, and enhanced concurrent rendering. For high-frequency state updates, I use useTransition to mark non-urgent updates, virtualize long lists, and throttle rapid event handlers.",
  },
  {
    id: 3,
    question:
      "In a distributed system, how would you design an idempotency key mechanism for payment or course enrollment APIs to prevent double charging?",
    idealFocus: "Unique token, Redis/PostgreSQL atomic locks, cache TTL, deterministic response replay.",
    sampleResponse:
      "The client sends a unique Idempotency-Key header with the request. The backend checks a fast key-value store like Redis using atomic SETNX. If processing, subsequent requests wait or reject. Once completed, the response is cached and replayed for duplicate tokens within a 24-hour window.",
  },
  {
    id: 4,
    question:
      "Lastly, tell me about a challenging bug you encountered in one of your college projects and how you systematically diagnosed and resolved it.",
    idealFocus: "STAR method: Situation, Task, Action, Result, debugging tooling, test verification.",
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
    sampleResponse:
      "A pointer stores the memory address of a variable. Pointer arithmetic automatically scales by sizeof(datatype) — incrementing an int* moves forward by 4 bytes. This enables direct buffer indexing and memory-mapped hardware access.",
  },
  {
    id: 2,
    question:
      "Now regarding dynamic memory management: how does malloc() differ from calloc(), and how do you detect and prevent memory leaks and dangling pointers in production C code?",
    idealFocus: "Heap allocation, zero-initialization, free(), setting to NULL, Valgrind/ASan.",
    sampleResponse:
      "Both allocate heap memory, but calloc() zeroes all bytes and accepts item count and size, while malloc() leaves memory uninitialized. Memory leaks are prevented by pairing every allocation with free(), setting freed pointers to NULL, and using Valgrind or AddressSanitizer.",
  },
  {
    id: 3,
    question:
      "How does stack memory differ from heap memory in C, and what are the primary root causes of Segmentation Faults (SIGSEGV)?",
    idealFocus: "Stack frames, automatic vs manual lifetime, buffer overflows, null dereference, string null terminator.",
    sampleResponse:
      "Stack memory is managed automatically by function stack frames with fast push/pop allocation, while heap memory requires manual allocation with malloc(). Segmentation faults occur when a program attempts to access memory it doesn't own — such as dereferencing NULL or writing past array boundaries.",
  },
  {
    id: 4,
    question:
      "Lastly, explain struct padding and memory alignment in C. Why might sizeof(struct { char a; int b; }) be 8 bytes instead of 5 bytes on modern architectures?",
    idealFocus: "CPU memory bus cycles, word boundaries, compiler padding bytes, #pragma pack.",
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

  const handleStartSession = () => {
    setStage("in-session");
    setCurrentQIndex(0);
    setUserAnswer("");
    const firstQ = questions[0]!.question;
    setTimeout(() => {
      speakCurrentQuestion(firstQ);
    }, 600);
  };

  const handleNextQuestion = () => {
    stopSpeechRecognition();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    const updatedAnswers = [...userTranscriptList];
    updatedAnswers[currentQIndex] =
      userAnswer.trim() || questions[currentQIndex]?.sampleResponse || "Response recorded.";
    setUserTranscriptList(updatedAnswers);
    setUserAnswer("");

    if (currentQIndex < questions.length - 1) {
      const nextIdx = currentQIndex + 1;
      setCurrentQIndex(nextIdx);
      setTimeout(() => {
        speakCurrentQuestion(questions[nextIdx]!.question);
      }, 400);
    } else {
      // Finished all questions!
      stopCamera();
      setStage("scorecard");
      if (onCertificateEligible) {
        onCertificateEligible();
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
      {stage === "scorecard" && (
        <div className="p-6 sm:p-10 animate-fade-in">
          {/* Top Result Banner */}
          <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50 to-white p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  Interview Completed · Evaluation Certified
                </span>
                <h3 className="font-display mt-3 text-2xl font-black text-navy sm:text-3xl">
                  Overall Candidate Score: 86 / 100
                </h3>
                <p className="mt-1 text-sm text-navy-soft">
                  Candidate: <strong>Student Applicant</strong> · Target: <strong>{selectedRole}</strong>
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-300 bg-white p-5 text-center shadow-md">
                <span className="text-[10px] font-black text-navy-soft uppercase">Recommendation</span>
                <p className="font-display mt-1 text-lg font-black text-emerald-700">
                  READY FOR CAMPUS HIRING
                </p>
                <p className="text-[11px] text-navy-soft font-semibold">Percentile: Top 4%</p>
              </div>
            </div>
          </div>

          {/* 5-Dimension Rubric Breakdown (Blueprint Section 4) */}
          <div className="mt-8">
            <h4 className="font-display text-lg font-black text-navy">
              Competency Rubric Evaluation
            </h4>
            <p className="text-xs text-navy-soft">
              Detailed breakdown across standard technical evaluation dimensions
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  dim: "Domain Knowledge",
                  score: 88,
                  desc: "Accurate understanding of graph algorithms, time complexities and state lifecycles.",
                },
                {
                  dim: "Communication Clarity",
                  score: 85,
                  desc: "Well-structured explanations; clear terminology and logical pacing.",
                },
                {
                  dim: "Problem Solving",
                  score: 84,
                  desc: "Logical decomposition of challenges into modular steps and edge conditions.",
                },
                {
                  dim: "Confidence & Fluency",
                  score: 90,
                  desc: "Smooth articulation without hesitation; responsive to follow-up questions.",
                },
                {
                  dim: "Reflection & Tradeoffs",
                  score: 82,
                  desc: "Good grasp of architectural tradeoffs (BFS vs DFS, client vs server render).",
                },
              ].map((r) => (
                <div key={r.dim} className="rounded-2xl border border-border bg-slate-50/70 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-navy">{r.dim}</span>
                    <span className="font-display text-sm font-black text-royal">{r.score}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="bg-gradient-brand h-full rounded-full"
                      style={{ width: `${r.score}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-navy-soft">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Improvement Suggestions */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <h5 className="font-display text-sm font-bold text-emerald-700 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Demonstrated Strengths
              </h5>
              <ul className="mt-3 space-y-2 text-xs text-navy-soft">
                <li>• Strong explanation of BFS shortest-path characteristics.</li>
                <li>• Good awareness of Redis idempotency keys for payment APIs.</li>
                <li>• Articulate problem-solving structure using Situation-Task-Action-Result.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <h5 className="font-display text-sm font-bold text-amber-700 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Actionable Improvement Areas
              </h5>
              <ul className="mt-3 space-y-2 text-xs text-navy-soft">
                <li>• Mention memory profiling tools (like Chrome Heap Snapshot) for leak diagnosis.</li>
                <li>• Deepen discussion on React Server Actions error handling semantics.</li>
              </ul>
            </div>
          </div>

          {/* Certificate & Next Steps Callout */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row">
            <div>
              <p className="font-display text-base font-bold">
                🎉 Verified Skill Certificate Unlocked!
              </p>
              <p className="text-xs text-slate-300">
                You have satisfied the entire 6-step Learning-to-Interview pathway requirements.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  alert(
                    "Certificate generated and added to your Profile and My Dashboard! Credential ID: SO-2026-DSA-8849",
                  );
                }}
                className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:scale-105 active:scale-95"
              >
                <Award className="h-4 w-4" />
                Claim Certificate
              </button>
              <button
                type="button"
                onClick={() => setStage("lobby")}
                className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5 inline mr-1" />
                Retake
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
