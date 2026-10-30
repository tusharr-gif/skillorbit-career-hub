import type { LucideIcon } from "lucide-react";
import {
  Award,
  BarChart3,
  Bookmark,
  BrainCircuit,
  Briefcase,
  CalendarDays,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileSpreadsheet,
  FlaskConical,
  Layers,
  LineChart,
  Map,
  MessagesSquare,
  Mic,
  PenTool,
  Rocket,
  ScrollText,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

/* ---------------- Course categories ---------------- */

export type CourseCategory = {
  id: string;
  name: string;
  icon: LucideIcon;
  courses: number;
  learners: string;
  tint: string; // tailwind classes for icon chip
};

export const courseCategories: CourseCategory[] = [
  {
    id: "tech",
    name: "Programming & Tech",
    icon: Code2,
    courses: 240,
    learners: "120k+",
    tint: "bg-royal/10 text-royal",
  },
  {
    id: "data",
    name: "Data Science & AI",
    icon: BrainCircuit,
    courses: 168,
    learners: "85k+",
    tint: "bg-violet/10 text-violet",
  },
  {
    id: "design",
    name: "Design & UX",
    icon: PenTool,
    courses: 96,
    learners: "42k+",
    tint: "bg-royal/10 text-royal",
  },
  {
    id: "business",
    name: "Business & Finance",
    icon: BarChart3,
    courses: 132,
    learners: "57k+",
    tint: "bg-violet/10 text-violet",
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    icon: TrendingUp,
    courses: 88,
    learners: "39k+",
    tint: "bg-royal/10 text-royal",
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    icon: Cloud,
    courses: 74,
    learners: "31k+",
    tint: "bg-violet/10 text-violet",
  },
];

/* ---------------- Featured courses ---------------- */

export type Course = {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  instructor: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  reviews: number;
  duration: string;
  lessons: number;
  learners: string;
  price: number;
  originalPrice: number;
  tag?: "Bestseller" | "New" | "Trending";
};

export const featuredCourses: Course[] = [
  {
    id: "c1",
    title: "Full-Stack Web Development with React & Node.js",
    category: "tech",
    categoryLabel: "Programming & Tech",
    instructor: "Dr. Ananya Sharma",
    level: "Intermediate",
    rating: 4.9,
    reviews: 3412,
    duration: "42h",
    lessons: 186,
    learners: "48,210",
    price: 1299,
    originalPrice: 3499,
    tag: "Bestseller",
  },
  {
    id: "c2",
    title: "Machine Learning A–Z: Hands-On Python Projects",
    category: "data",
    categoryLabel: "Data Science & AI",
    instructor: "Rohan Mehta",
    level: "Intermediate",
    rating: 4.8,
    reviews: 2789,
    duration: "36h",
    lessons: 154,
    learners: "36,940",
    price: 1499,
    originalPrice: 3999,
    tag: "Trending",
  },
  {
    id: "c3",
    title: "Data Structures & Algorithms Interview Mastery",
    category: "tech",
    categoryLabel: "Programming & Tech",
    instructor: "Vikram Iyer",
    level: "Advanced",
    rating: 4.9,
    reviews: 5120,
    duration: "28h",
    lessons: 132,
    learners: "61,320",
    price: 999,
    originalPrice: 2999,
    tag: "Bestseller",
  },
  {
    id: "c4",
    title: "UI/UX Design Foundations: Figma to Prototype",
    category: "design",
    categoryLabel: "Design & UX",
    instructor: "Meera Kulkarni",
    level: "Beginner",
    rating: 4.7,
    reviews: 1876,
    duration: "22h",
    lessons: 98,
    learners: "24,780",
    price: 899,
    originalPrice: 2499,
    tag: "New",
  },
  {
    id: "c5",
    title: "AWS Cloud Practitioner to Solutions Architect",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    instructor: "Arjun Nair",
    level: "Intermediate",
    rating: 4.8,
    reviews: 2210,
    duration: "31h",
    lessons: 141,
    learners: "29,140",
    price: 1399,
    originalPrice: 3499,
  },
  {
    id: "c6",
    title: "Digital Marketing & Growth Hacking Bootcamp",
    category: "marketing",
    categoryLabel: "Digital Marketing",
    instructor: "Sneha Rao",
    level: "Beginner",
    rating: 4.6,
    reviews: 1504,
    duration: "19h",
    lessons: 87,
    learners: "18,650",
    price: 799,
    originalPrice: 2199,
  },
];

/* ---------------- Learning journey ---------------- */

export type JourneyStep = {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
  highlight?: string;
};

export const journeySteps: JourneyStep[] = [
  {
    id: "learn",
    label: "01 · Learn",
    title: "Structured, expert-led courses",
    description:
      "Bite-sized video lessons, guided projects and downloadable notes across 700+ career-focused courses.",
    icon: Layers,
  },
  {
    id: "practice",
    label: "02 · Practice",
    title: "Hands-on labs & coding challenges",
    description:
      "Apply every concept in-browser with auto-graded labs, real datasets and company-style problem sets.",
    icon: FlaskConical,
  },
  {
    id: "quiz",
    label: "03 · Quiz",
    title: "Adaptive quizzes & mock tests",
    description:
      "Timed assessments that adapt to your accuracy and surface exactly which topics need another pass.",
    icon: Target,
  },
  {
    id: "interview",
    label: "04 · AI Mock Interview",
    title: "AI mock interview with ElevenLabs",
    description:
      "A realistic voice interview powered by ElevenLabs — get scored on clarity, structure and confidence instantly.",
    icon: Mic,
    highlight: "ElevenLabs voice AI",
  },
  {
    id: "certificate",
    label: "05 · Certificate",
    title: "Verified certificate & portfolio",
    description:
      "Earn a shareable certificate, a verified skill passport and a portfolio page recruiters can trust.",
    icon: Award,
  },
];

/* ---------------- Internships & hackathons ---------------- */

export type Internship = {
  id: string;
  role: string;
  company: string;
  logoTint: string;
  logoText: string;
  location: string;
  mode: "Remote" | "On-site" | "Hybrid";
  duration: string;
  stipend: string;
  posted: string;
  applicants: number;
  skills: string[];
};

export const internships: Internship[] = [
  {
    id: "i1",
    role: "Software Engineer Intern",
    company: "Zenpay Technologies",
    logoTint: "bg-royal/10 text-royal",
    logoText: "ZP",
    location: "Bengaluru",
    mode: "Hybrid",
    duration: "6 months",
    stipend: "₹35,000/mo",
    posted: "2 days ago",
    applicants: 842,
    skills: ["React", "TypeScript", "Node.js"],
  },
  {
    id: "i2",
    role: "Data Analyst Intern",
    company: "Northwind Analytics",
    logoTint: "bg-violet/10 text-violet",
    logoText: "NA",
    location: "Remote",
    mode: "Remote",
    duration: "3 months",
    stipend: "₹25,000/mo",
    posted: "1 day ago",
    applicants: 1290,
    skills: ["SQL", "Python", "Power BI"],
  },
  {
    id: "i3",
    role: "Product Design Intern",
    company: "Fable Labs",
    logoTint: "bg-royal/10 text-royal",
    logoText: "FL",
    location: "Mumbai",
    mode: "On-site",
    duration: "5 months",
    stipend: "₹30,000/mo",
    posted: "4 days ago",
    applicants: 566,
    skills: ["Figma", "Prototyping", "UX Research"],
  },
  {
    id: "i4",
    role: "Cloud DevOps Intern",
    company: "StratoCloud",
    logoTint: "bg-violet/10 text-violet",
    logoText: "SC",
    location: "Pune",
    mode: "Hybrid",
    duration: "6 months",
    stipend: "₹28,000/mo",
    posted: "6 hours ago",
    applicants: 431,
    skills: ["AWS", "Docker", "Linux"],
  },
];

export type Hackathon = {
  id: string;
  name: string;
  theme: string;
  prize: string;
  participants: number;
  teamSize: string;
  deadline: string;
  mode: string;
  daysLeft: number;
};

export const hackathons: Hackathon[] = [
  {
    id: "h1",
    name: "OrbitAI Hack 2026",
    theme: "Build with generative AI",
    prize: "₹5,00,000",
    participants: 12480,
    teamSize: "2–4 members",
    deadline: "12 Nov 2026",
    mode: "Online + Finale",
    daysLeft: 13,
  },
  {
    id: "h2",
    name: "GreenTech Challenge",
    theme: "Climate & sustainability tech",
    prize: "₹3,00,000",
    participants: 6840,
    teamSize: "1–4 members",
    deadline: "20 Nov 2026",
    mode: "Fully online",
    daysLeft: 21,
  },
  {
    id: "h3",
    name: "FinServe Sprint",
    theme: "Next-gen fintech products",
    prize: "₹4,50,000",
    participants: 9120,
    teamSize: "2–5 members",
    deadline: "28 Nov 2026",
    mode: "Hybrid",
    daysLeft: 29,
  },
];

/* ---------------- Jobs ---------------- */

export type Job = {
  id: string;
  role: string;
  company: string;
  logoTint: string;
  logoText: string;
  location: string;
  type: string;
  salary: string;
  experience: string;
  posted: string;
  urgent?: boolean;
};

export const jobs: Job[] = [
  {
    id: "j1",
    role: "Associate Software Engineer",
    company: "Nimbus Systems",
    logoTint: "bg-royal/10 text-royal",
    logoText: "NS",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    salary: "₹9–12 LPA",
    experience: "0–1 years",
    posted: "Today",
    urgent: true,
  },
  {
    id: "j2",
    role: "Junior Data Scientist",
    company: "Veritas Analytics",
    logoTint: "bg-violet/10 text-violet",
    logoText: "VA",
    location: "Remote · India",
    type: "Full-time",
    salary: "₹8–14 LPA",
    experience: "0–2 years",
    posted: "1 day ago",
  },
  {
    id: "j3",
    role: "Product Analyst (Fresher)",
    company: "Cartwheel Commerce",
    logoTint: "bg-royal/10 text-royal",
    logoText: "CC",
    location: "Gurugram · On-site",
    type: "Full-time",
    salary: "₹7–10 LPA",
    experience: "Fresher",
    posted: "2 days ago",
  },
  {
    id: "j4",
    role: "Frontend Engineer — Design Systems",
    company: "Lumen Studio",
    logoTint: "bg-violet/10 text-violet",
    logoText: "LS",
    location: "Remote · Global",
    type: "Full-time",
    salary: "₹10–16 LPA",
    experience: "1–2 years",
    posted: "3 days ago",
  },
];

/* ---------------- AI-powered features ---------------- */

export type AIFeature = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  stat: string;
};

export const aiFeatures: AIFeature[] = [
  {
    id: "roadmap",
    title: "AI Career Roadmaps",
    description:
      "Tell SkillOrbit your goal and current skills — get a week-by-week roadmap with courses, projects and milestones auto-sequenced for you.",
    icon: Map,
    stat: "12k roadmaps generated",
  },
  {
    id: "interview",
    title: "AI Mock Interviews",
    description:
      "Practice real voice interviews with ElevenLabs-powered AI recruiters and receive instant feedback on content, tone and delivery.",
    icon: Mic,
    stat: "95% feel interview-ready",
  },
  {
    id: "resume",
    title: "AI Resume Reviewer",
    description:
      "Upload your resume and get recruiter-grade scoring, ATS keyword gaps and rewritten bullet suggestions in seconds.",
    icon: ScrollText,
    stat: "3.1× more callbacks",
  },
  {
    id: "skillgap",
    title: "Skill Gap Analyzer",
    description:
      "SkillOrbit compares your profile against live job market data and tells you exactly which skills to learn next.",
    icon: Compass,
    stat: "Updated weekly",
  },
];

/* ---------------- Dashboard preview ---------------- */

export const dashboardStats = [
  { id: "streak", label: "Day streak", value: "18", icon: Zap },
  { id: "hours", label: "Hours learned", value: "126", icon: TrendingUp },
  { id: "rank", label: "College rank", value: "#7", icon: Trophy },
  { id: "badges", label: "Skill badges", value: "12", icon: Award },
];

export const enrolledCourses = [
  { id: "e1", name: "DSA Interview Mastery", progress: 78, next: "Graphs — BFS & DFS" },
  { id: "e2", name: "Machine Learning A–Z", progress: 54, next: "Model evaluation metrics" },
  { id: "e3", name: "UI/UX Design Foundations", progress: 92, next: "Usability testing lab" },
];

export const upcomingEvents = [
  {
    id: "ev1",
    title: "OrbitAI Hack 2026 kickoff",
    time: "Fri, 12 Nov · 6:00 PM",
    icon: Rocket,
  },
  {
    id: "ev2",
    title: "AI mock interview — Product role",
    time: "Sat, 13 Nov · 10:30 AM",
    icon: MessagesSquare,
  },
  {
    id: "ev3",
    title: "Resume review with AI coach",
    time: "Mon, 15 Nov · 4:00 PM",
    icon: FileSpreadsheet,
  },
];

export const activityFeed = [
  { id: "a1", text: "Completed quiz: Recursion & Backtracking", score: "92%", tone: "text-royal" },
  { id: "a2", text: "Earned badge: SQL Joins Specialist", score: "New", tone: "text-violet" },
  { id: "a3", text: "AI interview score improved to", score: "81/100", tone: "text-royal" },
];

/* ---------------- Hero stats & partners ---------------- */

export const heroStats = [
  { id: "learners", value: "2.4M+", label: "Active learners" },
  { id: "opps", value: "18,500+", label: "Opportunities" },
  { id: "partners", value: "1,200+", label: "Hiring partners" },
  { id: "certs", value: "980k", label: "Certificates earned" },
];

export const partnerNames = [
  "Nimbus Systems",
  "Zenpay",
  "StratoCloud",
  "Veritas",
  "Cartwheel",
  "Lumen Studio",
  "Fable Labs",
  "Northwind",
];

export const searchSuggestions = [
  "Full-stack development",
  "Machine learning",
  "UI/UX design",
  "Data science internship",
  "AWS certification",
  "Product management",
];

/* Re-export icons used across sections */
export {
  Bookmark,
  Briefcase,
  CalendarDays,
  Code2,
  Cpu,
  Database,
  LineChart,
  Sparkles,
  Users,
};
