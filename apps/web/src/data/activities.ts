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
}

export const activityCategoryMeta: Record<
  ActivityCategory,
  {
    label: string;
    fullName: string;
  }
> = {
  Training: {
    label: "Training",
    fullName: "Training & Courses",
  },
  Workshops: {
    label: "Workshops",
    fullName: "Workshops, Seminars & Summits",
  },
  Camps: {
    label: "Camps",
    fullName: "Camps & Scouting Activities",
  },
};

export const activityRecords: ActivityRecord[] = [
  // Training & Courses
  {
    id: "baps-camp-2025",
    title: "BUBT BAPS National Programming Camp (Intermediate)",
    category: "Training",
    year: 2025,
    dateLabel: "2025",
  },
  {
    id: "edge-flutter-2024",
    title: "Flutter App Development Training (EDGE Program)",
    category: "Training",
    year: 2024,
    dateLabel: "2024",
    venue: "PSTU Campus",
  },
  {
    id: "cython-bongodev-2024",
    title: "Cython – Programming, DSA with C++ and Python",
    category: "Training",
    year: 2024,
    dateLabel: "2024",
    organizer: "bongoDev",
  },
  {
    id: "junior-boost-up-2022",
    title:
      "Junior Boost-UP Programme — Computer Fundamentals and Office Applications Training",
    category: "Training",
    year: 2022,
    dateLabel: "2022",
    organizer: "Creative Captain Academy",
    details: ["1 Month", "12 Classes · 18 Hours"],
  },

  // Workshops, Seminars & Summits
  {
    id: "pstu-skillnet-summit-2026",
    title: "PSTU SkillNet Summit 2026",
    category: "Workshops",
    year: 2026,
    dateLabel: "2026",
    presentedBy: "ACI Fertilizer",
    poweredBy: "Dubotech",
    venue: "PSTU",
  },
  {
    id: "shestem-ai-workshop",
    title: "SheSTEM — Career Guidance and AI Skills for Career Workshop",
    category: "Workshops",
  },
  {
    id: "ms-office-workshop-2022",
    title: "Workshop on Microsoft Office 1.0",
    category: "Workshops",
    year: 2022,
    dateLabel: "May 2022",
    organizer: "Prothom Alo Bondhushava, PSTU Unit",
  },

  // Camps & Scouting Activities
  {
    id: "national-power-energy-camp-2016",
    title: "5th National Power & Energy Camp 2016",
    category: "Camps",
    year: 2016,
    dateLabel: "2016",
  },
  {
    id: "khulna-scout-rally-2016",
    title: "6th Khulna District Scout Rally 2016",
    category: "Camps",
    year: 2016,
    dateLabel: "2016",
  },
];

export type ActivitySortOption = "newest" | "oldest";

export interface ActivityFilterOptions {
  category?: "All" | ActivityCategory;
  query?: string;
  sortBy?: ActivitySortOption;
}

/**
 * Filters and sorts workshops, courses, and camp records consistently.
 */
export function filterAndSortActivities(
  records: readonly ActivityRecord[],
  { category = "All", query = "", sortBy = "newest" }: ActivityFilterOptions = {},
): ActivityRecord[] {
  const q = query.trim().toLowerCase();

  const filtered = records.filter((item) => {
    if (category !== "All" && item.category !== category) return false;
    if (!q) return true;
    const haystack = [
      item.title,
      item.category,
      item.organizer ?? "",
      item.venue ?? "",
      item.presentedBy ?? "",
      item.poweredBy ?? "",
      item.dateLabel ?? "",
      ...(item.details ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  return [...filtered].sort((a, b) => {
    const aYear = a.year ?? (sortBy === "newest" ? 0 : 9999);
    const bYear = b.year ?? (sortBy === "newest" ? 0 : 9999);
    if (sortBy === "oldest") return aYear - bYear;
    return bYear - aYear;
  });
}
