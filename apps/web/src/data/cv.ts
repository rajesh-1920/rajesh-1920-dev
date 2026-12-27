import { cpStats } from "@/data/cpStats";

export interface ProfessionalExperience {
  role: string;
  company: string;
  period: string;
  tech: string[];
  demoUrl?: string;
  liveUrl?: string;
  liveStatusNote?: string;
  description: string[];
}

export interface CvProfile {
  name: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  codeforces: string;
  leetcode: string;
  codechef: string;
  website: string;
  summary: string;
  competitiveProgramming: {
    codeforces: string;
    codechef: string;
    leetcode: string;
    onsiteContests: number;
    totalProblems: number;
    awards: string[];
  };
  education: {
    degree: string;
    university: string;
    semester: string;
    cgpa: string;
    expectedGraduation: string;
  };
  professionalExperience: ProfessionalExperience[];
  leadership: {
    role: string;
    organization: string;
    period: string;
    description: string;
  }[];
  certifications: string[];
}

export const cv: CvProfile = {
  name: "Rajesh Biswas",
  tagline: "CSE Undergraduate • Competitive Programmer • Full-Stack & Systems Developer",
  location: "Khulna, Bangladesh",
  phone: "+880 1400 234847",
  email: "rajesh18@cse.pstu.ac.bd",
  github: "github.com/rajesh-1920",
  linkedin: "linkedin.com/in/rajesh-biswas-8b9780312",
  codeforces: "codeforces.com/profile/rajesh_1920",
  leetcode: "leetcode.com/u/rajesh_1920",
  codechef: "codechef.com/users/rajesh_1920",
  website: "rajesh-1920-dev.vercel.app",
  summary:
    "CSE undergraduate at PSTU with 2,500+ algorithmic problems solved (Codeforces Specialist 1416, LeetCode 500+, CodeChef 3★) and three-time ICPC Asia Dhaka Regionalist (best 114th). Top contributor on production Next.js & Flutter platforms and author of NovaOS, a 64-bit x86-64 OS kernel in C.",

  competitiveProgramming: {
    codeforces:
      "Specialist (peak 1416): 1,500+ problems solved across 100+ rated contests (handle: rajesh_1920)",
    codechef:
      "3★ (peak rating 1615): 280+ problems in rated division contests (handle: rajesh_1920)",
    leetcode:
      "500+ problems solved, including 56 Hard algorithmic challenges (handle: rajesh_1920)",
    onsiteContests: 19,
    totalProblems: 2500,
    awards: [
      "ICPC Asia Dhaka Regionalist — Three-time participant (2024: 243rd, 2025: 141st, 2026: 114th Place)",
      "Inter-University Programming Contests (IUPCs) — Competed onsite at KRIUPC (40th), BUET (44th), NDUB (51st), SUST (59th), AUST (60th), NSU (65th), DUET, CUET, KUET, and more",
      "1st Runner-up — PSTU Intra-University Programming Contest (2025)",
      "Rising Junior Award — PSTU IT Carnival 2023 Programming Contest",
      "BAPS National Programming Camp — Selected for and completed intensive intermediate algorithmic problem-solving camp at BUBT (2025)",
      "2,500+ Total Problems Solved across Codeforces, LeetCode, CodeChef, AtCoder, CSES, LightOJ, and VJudge",
    ],
  },

  education: {
    degree: "B.Sc. in Computer Science & Engineering",
    university: "Patuakhali Science and Technology University (PSTU)",
    semester: "7th Semester",
    cgpa: "3.41 / 4.00",
    expectedGraduation: "2027",
  },

  professionalExperience: [
    {
      role: "Software Developer — Web & Mobile",
      company: "Srijanee Bidyaniketan School Management System",
      period: "Aug 2026 – Present",
      tech: ["Next.js 16", "React 19", "Flutter", "Dart", "Firebase", "Turborepo"],
      demoUrl: "https://srijanee-bidyaniketan-sepia.vercel.app",
      liveUrl: "https://universityschoolandcollege.pstu.ac.bd",
      liveStatusNote: "Official site temporarily offline (cPanel issue); live soon",
      description: [
        "Top contributor on a 10-person engineering team across the core web and mobile repositories.",
        "Engineered the production Flutter mobile app end-to-end (35+ screens, 43 routes) and large portions of the 44-route web administration console.",
        "Architected database-driven RBAC layer: 24 modules × 4 actions, enforced across 95 server guards and 38 Firestore rule blocks.",
        "Built an idempotent payments engine settling across 3 paths (browser return, signed IPN, reconciler) on SSLCommerz.",
        "Implemented low-level network communication for the ZKTeco biometric attendance protocol and BDRIS registration relay.",
      ],
    },
    {
      role: "Frontend & Extension Lead",
      company: "ihateresume",
      period: "Jun 2026 – Sep 2026",
      tech: [
        "Next.js 15",
        "React 19",
        "TypeScript 5",
        "Chrome MV3",
        "FastAPI",
        "PostgreSQL",
      ],
      description: [
        "Directed frontend engineering on a team of 6, delivering the Next.js 15 / React 19 web platform (19 routes, 165 components) and Chrome MV3 extension.",
        "Engineered extension web scraper parsing schema.org JobPosting across 9 job boards plus a custom Workday adapter.",
        "Built 1-click application autofill compatible with dynamic React and Vue forms; secured client against XSS using DOMPurify and shadow-root isolation.",
      ],
    },
  ],

  leadership: [
    {
      role: "Assistant General Secretary (AGS)",
      organization: "CSE Club, PSTU",
      period: "Feb 2026 – Present",
      description:
        "Lead organization of inter- and intra-university programming contests, problem setting, and platform logistics; mentored 100+ junior students in Data Structures, Algorithms, and C++.",
    },
    {
      role: "Member",
      organization: "CSE Club, PSTU",
      period: "2022 – 2026",
      description:
        "Conducted algorithmic workshops, problem-solving bootcamps, and represented PSTU at national collegiate contests.",
    },
  ],

  certifications: [
    "BUBT BAPS National Programming Camp (Intermediate) — 2025",
    "Cython – Programming, DSA with C++ and Python — bongoDev (2024)",
    "Flutter App Development Training (EDGE Program) — PSTU Campus (2024)",
    "Junior Boost-UP Programme — Computer Fundamentals & Office Applications, Creative Captain Academy (2022)",
  ],
};

/**
 * Compressed Competitive Programming summary lines shared across the
 * single-page HTML CV (`/cv`) and generated PDF (`rajesh-biswas-cv.pdf`).
 */
export function getCompactCpLines(): Array<{ label: string; text: string }> {
  const cf = cpStats.find((s) => s.platform === "Codeforces");
  const lc = cpStats.find((s) => s.platform === "LeetCode");
  const cc = cpStats.find((s) => s.platform === "CodeChef");
  const ca = cpStats.find((s) => s.platform === "CSES & AtCoder");
  const totalSolved = `${cv.competitiveProgramming.totalProblems.toLocaleString("en-US")}+`;

  return [
    {
      label: "Online Judges (rajesh_1920)",
      text: `Codeforces ${cf?.badge ?? "Specialist"} (${cf?.rating ?? "1416"}, ${cf?.problems ?? "1,500+"}), LeetCode (${lc?.problems ?? "500+"}, 56 Hard), CodeChef ${cc?.badge ?? "3★"} (${cc?.rating ?? "1615"}, ${cc?.problems ?? "280+"}), CSES & AtCoder (${ca?.problems ?? "418+"}) — ${totalSolved} total solved.`,
    },
    {
      label: "ICPC & National IUPCs",
      text: "3× ICPC Asia Dhaka Regionalist (114th Place 2026, 141st 2025, 243rd 2024); IUPCs: KRIUPC (40th), BUET (44th), NDUB (51st), SUST (59th), AUST (60th), NSU (65th), DUET, CUET, KUET.",
    },
    {
      label: "Individual & Camps",
      text: "1st Runner-up at PSTU Intra-University Contest (2025); Rising Junior Award (2023); BUBT BAPS National Programming Camp (2025).",
    },
  ];
}
