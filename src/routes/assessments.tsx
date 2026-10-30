import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { QuizEngine } from "@/components/skillorbit/QuizEngine";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/assessments")({
  head: () => ({
    meta: [
      { title: "Course Assessments & Quizzes — SkillOrbit" },
      { name: "description", content: "Timed course-linked quizzes and competency testing." },
    ],
  }),
  component: () => {
    const navigate = useNavigate();
    return (
      <div className="min-h-screen bg-slate-50/50">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <QuizEngine
            onProceedToInterview={() => navigate({ to: "/interview" })}
          />
        </main>
        <Footer />
      </div>
    );
  },
});
