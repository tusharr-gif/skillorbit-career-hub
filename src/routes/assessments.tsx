import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { SimpleAppFlow } from "@/components/skillorbit/SimpleAppFlow";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/assessments")({
  head: () => ({
    meta: [
      { title: "Step 2: Course Assessment Test — SkillOrbit" },
      { name: "description", content: "Timed course-linked quizzes and competency testing." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main>
        <SimpleAppFlow initialStep={2} />
      </main>
      <Footer />
    </div>
  ),
});
