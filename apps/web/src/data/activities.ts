export type ActivityCategory = "Training" | "Workshops" | "Camps";

export interface ActivityRecord {
  id: string;
  title: string;
  category: ActivityCategory;
  year?: number;
  dateLabel?: string;
  organizer?: string;
  venue?: string;
  presentedBy?: string;
  poweredBy?: string;
  details?: string[];
  badge?: string;
}

export const activityCategoryMeta: Record<
  ActivityCategory,
  {
    label: string;
    fullName: string;
    description: string;
  }
> = {
  Training: {
    label: "Training",
    fullName: "Training & Courses",
    description:
      "Structured programming camps, mobile development training, and foundational technical courses.",
  },
  Workshops: {
    label: "Workshops",
    fullName: "Workshops, Seminars & Summits",
    description:
      "Industry summits, AI and career workshops, and student-led technical learning sessions.",
  },
  Camps: {
    label: "Camps",
    fullName: "Camps & Scouting Activities",
    description:
      "National energy camps and regional scouting rallies focused on leadership, teamwork, and civic engagement.",
  },
};

export const activityRecords: ActivityRecord[] = [
  // 1. Training & Courses
  {
    id: "baps-camp-2025",
    title: "BUBT BAPS National Programming Camp (Intermediate)",
    category: "Training",
    year: 2025,
    dateLabel: "2025",
    organizer: "BAPS · BUBT",
    badge: "Intermediate Track",
  },
  {
    id: "edge-flutter-2024",
    title: "Flutter App Development Training (EDGE Program)",
    category: "Training",
    year: 2024,
    dateLabel: "2024",
    venue: "PSTU Campus",
    badge: "Mobile Development",
  },
  {
    id: "junior-boost-up-2022",
    title:
      "Junior Boost-UP Programme — Computer Fundamentals and Office Applications Training",
    category: "Training",
    year: 2022,
    dateLabel: "2022",
    organizer: "Creative Captain Academy",
    details: ["Duration: 1 Month", "12 Classes | 18 Training Hours"],
  },

  // 2. Workshops, Seminars & Summits
  {
    id: "pstu-skillnet-summit-2026",
    title: "PSTU SkillNet Summit 2026",
    category: "Workshops",
    year: 2026,
    dateLabel: "2026",
    presentedBy: "ACI Fertilizer",
    poweredBy: "Dubotech",
    venue: "PSTU",
    badge: "Summit",
  },
  {
    id: "shestem-ai-workshop",
    title: "SheSTEM — Career Guidance and AI Skills for Career Workshop",
    category: "Workshops",
    badge: "Workshop",
  },
  {
    id: "ms-office-workshop-2022",
    title: "Workshop on Microsoft Office 1.0",
    category: "Workshops",
    year: 2022,
    dateLabel: "May 2022",
    organizer: "Prothom Alo Bondhushava, PSTU Unit",
    badge: "Workshop",
  },

  // 3. Camps & Scouting Activities
  {
    id: "national-power-energy-camp-2016",
    title: "5th National Power & Energy Camp 2016",
    category: "Camps",
    year: 2016,
    dateLabel: "2016",
    badge: "National Camp",
  },
  {
    id: "khulna-scout-rally-2016",
    title: "6th Khulna District Scout Rally 2016",
    category: "Camps",
    year: 2016,
    dateLabel: "2016",
    badge: "Scouting Rally",
  },
];
