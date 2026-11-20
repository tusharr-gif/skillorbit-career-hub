import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { SimpleAppFlow } from "@/components/skillorbit/SimpleAppFlow";
import { Footer } from "@/components/skillorbit/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkillOrbit — Course ➔ Test ➔ Interview ➔ Progress Card" },
      {
        name: "description",
        content:
          "SkillOrbit streamlined flow: 1. Course ➔ 2. Test ➔ 3. AI Interview ➔ 4. Progress Card Generation.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main>
        <SimpleAppFlow initialStep={1} />
      </main>
      <Footer />
    </div>
  );
}
