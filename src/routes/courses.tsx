import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { SimpleAppFlow } from "@/components/skillorbit/SimpleAppFlow";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Step 1: Course Learning Track — SkillOrbit" },
      { name: "description", content: "Interactive course curriculum and lessons." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main>
        <SimpleAppFlow initialStep={1} />
      </main>
      <Footer />
    </div>
  ),
});
