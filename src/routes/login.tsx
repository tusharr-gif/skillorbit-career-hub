import { createFileRoute, Link } from "@tanstack/react-router";
import { Orbit } from "lucide-react";
import { Navbar } from "@/components/skillorbit/Navbar";
import { Footer } from "@/components/skillorbit/Footer";

function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const isLogin = mode === "login";
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 items-center justify-center bg-gradient-brand-soft px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-border bg-white p-8 shadow-xl shadow-navy/5">
          <div className="flex items-center gap-2">
            <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-xl text-white">
              <Orbit className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="font-display text-lg font-bold text-navy">
              Skill<span className="text-gradient-brand">Orbit</span>
            </span>
          </div>
          <h1 className="font-display mt-6 text-2xl font-extrabold text-navy">
            {isLogin ? "Welcome back" : "Create your free account"}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-navy-soft">
            {isLogin
              ? "Log in to continue your learning streak."
              : "Start learning, practicing and getting hired — free."}
          </p>

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div>
                <label htmlFor="name" className="text-xs font-extrabold text-navy uppercase">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Aarav Gupta"
                  className="mt-1.5 w-full rounded-xl border border-border px-4 py-3 text-sm font-medium text-navy outline-none placeholder:text-navy-soft/50 focus:ring-4 focus:ring-royal/15"
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="text-xs font-extrabold text-navy uppercase">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@college.edu"
                className="mt-1.5 w-full rounded-xl border border-border px-4 py-3 text-sm font-medium text-navy outline-none placeholder:text-navy-soft/50 focus:ring-4 focus:ring-royal/15"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-xs font-extrabold text-navy uppercase">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-border px-4 py-3 text-sm font-medium text-navy outline-none placeholder:text-navy-soft/50 focus:ring-4 focus:ring-royal/15"
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-brand w-full rounded-xl px-6 py-3 text-sm font-bold text-white shadow-md shadow-violet/25 transition-transform hover:scale-[1.02] active:scale-95"
            >
              {isLogin ? "Log in" : "Sign up free"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-semibold text-navy-soft">
            {isLogin ? "New to SkillOrbit? " : "Already have an account? "}
            <Link
              to={isLogin ? "/signup" : "/login"}
              className="font-bold text-royal hover:underline"
            >
              {isLogin ? "Create an account" : "Log in"}
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — SkillOrbit" },
      { name: "description", content: "Log in to your SkillOrbit account." },
      { property: "og:title", content: "Log in — SkillOrbit" },
      { property: "og:description", content: "Log in to your SkillOrbit account." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <AuthCard mode="login" />,
});
