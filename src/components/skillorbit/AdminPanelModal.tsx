import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Plus,
  Edit,
  Trash2,
  Shield,
  FileCheck,
  Briefcase,
  BookOpen,
  BarChart3,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPanelModal({ isOpen, onClose }: AdminPanelModalProps) {
  const [adminTab, setAdminTab] = useState<"opportunities" | "courses" | "analytics">("opportunities");

  const [pendingOpps, setPendingOpps] = useState([
    {
      id: "opp-1",
      title: "Backend Engineering Intern (Go & Microservices)",
      company: "Cartwheel Logistics",
      stipend: "₹28,000 / month",
      status: "Pending Review",
      submittedBy: "recruiter@cartwheel.io",
    },
    {
      id: "opp-2",
      title: "AI Hackathon: GenAI for Sustainability",
      company: "Lumen Studio & AWS",
      stipend: "₹1,50,000 Prize Pool",
      status: "Pending Review",
      submittedBy: "events@lumen.tech",
    },
  ]);

  const [coursesList, setCoursesList] = useState([
    {
      id: "c-101",
      title: "Data Structures & Algorithms Interview Mastery",
      category: "Programming & Tech",
      lessons: 186,
      enrolled: "48.2k",
      status: "Published",
    },
    {
      id: "c-102",
      title: "Machine Learning A–Z with Python",
      category: "Data Science & AI",
      lessons: 154,
      enrolled: "36.9k",
      status: "Published",
    },
  ]);

  if (!isOpen) return null;

  const handleApprove = (id: string) => {
    setPendingOpps((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: "Approved & Live" } : o)),
    );
  };

  const handleReject = (id: string) => {
    setPendingOpps((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-4xl rounded-3xl border border-border bg-white shadow-2xl overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-slate-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="bg-amber-500/20 text-amber-400 p-2 rounded-xl">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-black text-sm">Platform Admin & Content Manager</h3>
              <p className="text-[10px] text-slate-400">
                Blueprint Section 2 & 11 · Role-based content, approvals & analytics
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-border bg-slate-50 px-6 pt-3 gap-6">
          {[
            { id: "opportunities", label: "Opportunity Approvals (Moderation)", icon: Briefcase },
            { id: "courses", label: "Course & Quiz Manager", icon: BookOpen },
            { id: "analytics", label: "Learner Analytics", icon: BarChart3 },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAdminTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 pb-3 text-xs font-bold transition-all border-b-2",
                adminTab === tab.id
                  ? "border-royal text-royal"
                  : "border-transparent text-navy-soft hover:text-navy",
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="p-6 max-h-[500px] overflow-y-auto">
          {adminTab === "opportunities" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display text-sm font-bold text-navy">
                    Pending Recruiter Submissions
                  </h4>
                  <p className="text-xs text-navy-soft">
                    Review and approve internships and hackathons before they appear on student boards
                  </p>
                </div>
              </div>

              <div className="space-y-3 mt-4">
                {pendingOpps.map((opp) => (
                  <div
                    key={opp.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-border p-4 bg-slate-50"
                  >
                    <div>
                      <p className="font-display text-xs font-bold text-navy">{opp.title}</p>
                      <p className="text-[11px] text-navy-soft">
                        {opp.company} · {opp.stipend} · Submitted by: {opp.submittedBy}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                          opp.status.includes("Approved")
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800",
                        )}
                      >
                        {opp.status}
                      </span>
                      {opp.status !== "Approved & Live" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleApprove(opp.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-3 py-1.5 text-[11px] font-bold"
                          >
                            Approve & Publish
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReject(opp.id)}
                            className="border border-slate-300 hover:bg-slate-200 text-navy rounded-lg px-2.5 py-1.5 text-[11px] font-bold"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {adminTab === "courses" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-bold text-navy">Managed Courses & Quizzes</h4>
                <button
                  type="button"
                  onClick={() => alert("Opened Course Creation wizard")}
                  className="bg-navy hover:bg-royal text-white rounded-xl px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5" /> Add New Course
                </button>
              </div>

              <div className="space-y-2 mt-4">
                {coursesList.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-border p-3.5 bg-white text-xs"
                  >
                    <div>
                      <p className="font-bold text-navy">{c.title}</p>
                      <p className="text-[11px] text-navy-soft">
                        {c.category} · {c.lessons} Lessons · {c.enrolled} Enrolled Learners
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => alert(`Editing syllabus for ${c.title}`)}
                        className="p-1.5 text-royal hover:bg-sky-soft rounded-lg"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {adminTab === "analytics" && (
            <div className="space-y-4 text-xs">
              <h4 className="font-display text-sm font-bold text-navy">Platform KPI Overview</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-border bg-slate-50 p-3">
                  <span className="text-[10px] text-navy-soft font-bold">Total Learners</span>
                  <p className="font-display text-lg font-black text-navy mt-1">2,410</p>
                </div>
                <div className="rounded-xl border border-border bg-slate-50 p-3">
                  <span className="text-[10px] text-navy-soft font-bold">Quiz Attempts</span>
                  <p className="font-display text-lg font-black text-royal mt-1">8,420</p>
                </div>
                <div className="rounded-xl border border-border bg-slate-50 p-3">
                  <span className="text-[10px] text-navy-soft font-bold">AI Interviews Completed</span>
                  <p className="font-display text-lg font-black text-violet mt-1">1,940</p>
                </div>
                <div className="rounded-xl border border-border bg-slate-50 p-3">
                  <span className="text-[10px] text-navy-soft font-bold">Certificates Issued</span>
                  <p className="font-display text-lg font-black text-emerald-600 mt-1">1,280</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-border bg-slate-50 px-6 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-200 px-4 py-2 text-xs font-bold text-navy hover:bg-slate-300"
          >
            Close Admin Panel
          </button>
        </div>
      </div>
    </div>
  );
}
