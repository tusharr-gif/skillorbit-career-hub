import { useState } from "react";
import {
  CheckCircle2,
  FileText,
  Building2,
  MapPin,
  Calendar,
  X,
  ExternalLink,
  Upload,
  AlertCircle,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  opportunity: {
    id: string;
    title: string;
    company: string;
    type: string;
    stipend: string;
    location: string;
    mode: string;
  } | null;
  onAppliedSuccess: (oppId: string, company: string, role: string) => void;
}

export function ApplicationModal({
  isOpen,
  onClose,
  opportunity,
  onAppliedSuccess,
}: ApplicationModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form states pre-filled with student profile data
  const [candidateName] = useState("Student Candidate");
  const [candidateEmail] = useState("student@pict.edu");
  const [candidateCollege] = useState("Pune Institute of Computer Technology (PICT)");
  const [candidateDegree] = useState("B.Tech Computer Engineering (SY - 2026 Batch)");
  const [candidateCGPA] = useState("8.9 / 10");
  const [githubUrl, setGithubUrl] = useState("https://github.com/student-dev");
  const [portfolioUrl, setPortfolioUrl] = useState("https://student-portfolio.dev");
  const [whyHire, setWhyHire] = useState(
    "I have solved 180+ DSA problems, built full-stack React/Node projects, and earned verified certifications on SkillOrbit.",
  );
  const [availability, setAvailability] = useState("Immediate (Part-time / Hybrid)");

  if (!isOpen || !opportunity) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      onAppliedSuccess(opportunity.id, opportunity.company, opportunity.title);
    }, 800);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl rounded-3xl border border-border bg-white shadow-2xl overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-slate-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-xl text-white font-black text-xs">
              1-Click
            </span>
            <div>
              <h3 className="font-display font-black text-sm">
                Unstop Direct Application
              </h3>
              <p className="text-[10px] text-slate-400">
                Verified campus recruitment pipeline · Instant profile submission
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 max-h-[80vh] overflow-y-auto">
            {/* Target Opportunity Preview Card */}
            <div className="rounded-2xl border border-border bg-slate-50 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-navy-soft">
                    <span className="font-bold text-navy">{opportunity.company}</span>
                    <span>·</span>
                    <span className="text-emerald-700 font-bold">✓ Verified Hiring Partner</span>
                  </div>
                  <h4 className="font-display mt-1 text-base font-black text-navy">
                    {opportunity.title}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-navy-soft">
                    <span className="rounded-md bg-white border px-2 py-0.5 text-royal font-bold">
                      {opportunity.stipend}
                    </span>
                    <span className="rounded-md bg-white border px-2 py-0.5">
                      {opportunity.location} ({opportunity.mode})
                    </span>
                    <span className="rounded-md bg-white border px-2 py-0.5">
                      {opportunity.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Candidate Pre-filled Profile Card */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between border-b border-border/80 pb-2">
                <span className="font-display text-xs font-black text-navy uppercase tracking-wider">
                  Candidate Profile (Auto-Attached)
                </span>
                <span className="text-[11px] font-bold text-emerald-600">✓ Profile Verified</span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-xl border border-border bg-slate-50/50 p-3">
                  <span className="text-[10px] text-navy-soft block">Full Name</span>
                  <p className="font-bold text-navy mt-0.5">{candidateName}</p>
                </div>
                <div className="rounded-xl border border-border bg-slate-50/50 p-3">
                  <span className="text-[10px] text-navy-soft block">College Email</span>
                  <p className="font-bold text-navy mt-0.5">{candidateEmail}</p>
                </div>
                <div className="rounded-xl border border-border bg-slate-50/50 p-3">
                  <span className="text-[10px] text-navy-soft block">College / Institute</span>
                  <p className="font-bold text-navy mt-0.5 truncate">{candidateCollege}</p>
                </div>
                <div className="rounded-xl border border-border bg-slate-50/50 p-3">
                  <span className="text-[10px] text-navy-soft block">Degree & CGPA</span>
                  <p className="font-bold text-navy mt-0.5">
                    {candidateDegree} · CGPA {candidateCGPA}
                  </p>
                </div>
              </div>

              {/* Verified Resume Pill */}
              <div className="flex items-center justify-between rounded-xl border border-royal/30 bg-royal/5 p-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-royal" />
                  <div>
                    <p className="font-bold text-navy">Student_Resume_2026.pdf</p>
                    <p className="text-[10px] text-navy-soft">
                      Updated Oct 2026 · ATS Score: 94/100 · Includes SkillOrbit Badges
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-royal">Attached</span>
              </div>

              {/* Extra Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-[11px] font-bold text-navy block">GitHub Profile</label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs font-medium text-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-navy block">Portfolio / Projects</label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs font-medium text-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-navy block">
                  Why are you a great fit for this position?
                </label>
                <textarea
                  rows={2}
                  value={whyHire}
                  onChange={(e) => setWhyHire(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-slate-50 p-3 text-xs text-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-navy block">Availability</label>
                <select
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs font-semibold text-navy focus:bg-white focus:outline-none"
                >
                  <option>Immediate (Part-time / Hybrid)</option>
                  <option>Full-time from next month</option>
                  <option>Summer Internship 2026</option>
                </select>
              </div>
            </div>

            {/* Submit Actions */}
            <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
              <span className="text-[11px] text-navy-soft">
                ⚡ Application is fast-tracked with your verified skill score
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-bold text-navy hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit 1-Click Application"}
                </button>
              </div>
            </div>
          </form>
        ) : (
          /* Success Screen */
          <div className="p-8 text-center animate-fade-in">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-600 shadow-md">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="font-display mt-4 text-2xl font-black text-navy">
              Application Submitted! 🎉
            </h4>
            <p className="mt-1 text-xs text-navy-soft max-w-md mx-auto">
              Your profile, verified credentials, and resume have been sent to{" "}
              <strong>{opportunity.company}</strong> for the <strong>{opportunity.title}</strong>{" "}
              position.
            </p>

            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-left max-w-md mx-auto text-xs">
              <div className="flex justify-between py-1 border-b border-emerald-200/60">
                <span className="text-emerald-900 font-semibold">Application Reference:</span>
                <span className="font-mono font-bold text-emerald-800">
                  UNSTOP-APP-{Math.floor(100000 + Math.random() * 900000)}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-200/60">
                <span className="text-emerald-900 font-semibold">Current Status:</span>
                <span className="font-bold text-emerald-800">Under Review by Hiring Team</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-emerald-900 font-semibold">Expected Response:</span>
                <span className="font-bold text-emerald-800">Within 3 working days</span>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="bg-navy hover:bg-royal text-white font-bold text-xs rounded-xl px-6 py-2.5 transition-colors"
              >
                Done · View My Applications Tracker
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
