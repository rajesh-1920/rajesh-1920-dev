export type ContestCategory = "ICPC" | "IUPC" | "Solo";

export interface ContestRecord {
  id: string;
  title: string;
  category: ContestCategory;
  year: number;
  date?: string;
  rankLabel: string;
  /** Numeric rank used for sorting (lower is better). Undefined for participation-only entries. */
  rankNumber?: number;
  /** Optional explicit sort priority within its category for default ordering. */
  displayOrder?: number;
  team?: string;
  organizer?: string;
  location?: string;
  distinction?: string;
  isParticipationOnly?: boolean;
  /** Optional short note shown for key milestones (e.g. rank improvement). */
  highlight?: string;
}

export const contestRecords: ContestRecord[] = [
  // ICPC — International Collegiate Programming Contest
  {
    id: "icpc-dhaka-2026",
    title: "ICPC Asia Dhaka Regional 2026",
    category: "ICPC",
    year: 2026,
    rankLabel: "114th Place",
    rankNumber: 114,
    team: "PSTU_Teammate_Pai_Na",
    highlight: "Best ICPC Regional finish (+27 ranks vs 2025)",
  },
  {
    id: "icpc-dhaka-2025",
    title: "ICPC Asia Dhaka Regional 2025",
    category: "ICPC",
    year: 2025,
    rankLabel: "141st Place",
    rankNumber: 141,
    team: "PSTU_Array_Of_Hope",
    highlight: "+102 ranks improvement over 2024",
  },
  {
    id: "icpc-dhaka-2024",
    title: "ICPC Asia Dhaka Regional 2024",
    category: "ICPC",
    year: 2024,
    rankLabel: "243rd Place",
    rankNumber: 243,
    team: "PSTU_Array_Of_Hope",
    highlight: "Debut ICPC Regional onsite appearance",
  },

  // IUPC — Inter-University Programming Contest
  {
    id: "kriupc-2024",
    title: "Khulna Regional Inter-University Programming Contest (KRIUPC) 2024",
    category: "IUPC",
    year: 2024,
    rankLabel: "40th Place",
    rankNumber: 40,
    team: "PSTU_Array_Of_Hope",
  },
  {
    id: "buet-iupc-2026",
    title: "BUET Inter-University Programming Contest 2026",
    category: "IUPC",
    year: 2026,
    rankLabel: "44th Place",
    rankNumber: 44,
    team: "PSTU_Nilokomol",
  },
  {
    id: "ndub-iupc-2026",
    title: "NDUB Inter-University Programming Contest 2026",
    category: "IUPC",
    year: 2026,
    rankLabel: "51st Place",
    rankNumber: 51,
    team: "PSTU_Array_Of_Hope",
  },
  {
    id: "sust-iupc-2026",
    title: "SUST CSE Carnival Inter-University Programming Contest 2026",
    category: "IUPC",
    year: 2026,
    rankLabel: "59th Place",
    rankNumber: 59,
    team: "PSTU_Teammate_er_dosh",
  },
  {
    id: "aust-iupc-2025",
    title: "MTB Presents AUST Inter-University Programming Contest 2025",
    category: "IUPC",
    year: 2025,
    rankLabel: "60th Place",
    rankNumber: 60,
    team: "PSTU_Array_Of_Hope",
  },
  {
    id: "nsu-iupc-2026",
    title: "NSU CEC Cybernauts Inter-University Programming Contest 2026",
    category: "IUPC",
    year: 2026,
    rankLabel: "65th Place",
    rankNumber: 65,
    team: "PSTU_Last_Minute_Registration",
  },
  {
    id: "duet-iupc-2025",
    title: "DUET Inter-University Programming Contest 2025",
    category: "IUPC",
    year: 2025,
    rankLabel: "77th Place",
    rankNumber: 77,
    team: "PSTU_Greedygremlins",
  },
  {
    id: "cuet-iupc-2025",
    title: "CUET Inter-University Programming Contest 2025",
    category: "IUPC",
    year: 2025,
    rankLabel: "77th Place",
    rankNumber: 77,
    team: "PSTU_Array_Of_Hope",
  },
  {
    id: "duet-iupc-2026",
    title: "DUET Inter-University Programming Contest 2026",
    category: "IUPC",
    year: 2026,
    rankLabel: "78th Place",
    rankNumber: 78,
    team: "PSTU_Hope_The_Best",
  },
  {
    id: "kuet-iupc-2025",
    title: "KUET Inter-University Programming Contest 2025",
    category: "IUPC",
    year: 2025,
    rankLabel: "79th Place",
    rankNumber: 79,
    team: "PSTU_Array_Of_Hope",
  },
  {
    id: "uttara-iupc-2025",
    title: "Uttara University Inter-University Programming Contest 2025",
    category: "IUPC",
    year: 2025,
    rankLabel: "91st Place",
    rankNumber: 91,
    team: "PSTU_Array_Of_Hope",
  },
  {
    id: "ugv-szpc-2026",
    title: "3rd South Zone Programming Contest (SZPC) 2026",
    category: "IUPC",
    year: 2026,
    rankLabel: "Participated",
    isParticipationOnly: true,
    organizer: "University of Global Village (UGV)",
    location: "Barishal",
  },

  // Solo Participation & Achievements
  {
    id: "pstu-intra-2025",
    title: "PSTU Intra-University Programming Contest 2025",
    category: "Solo",
    year: 2025,
    rankLabel: "1st Runner-up",
    rankNumber: 2,
    displayOrder: 1,
    distinction: "Podium Finish",
  },
  {
    id: "pstu-it-carnival-2023",
    title: "PSTU IT Carnival 2023 Programming Contest",
    category: "Solo",
    year: 2023,
    rankLabel: "Rising Junior Award",
    rankNumber: 24,
    displayOrder: 2,
  },
  {
    id: "bu-it-fest-2023",
    title: "BU IT Fest 2023",
    category: "Solo",
    year: 2023,
    rankLabel: "7th Place",
    rankNumber: 7,
    displayOrder: 3,
  },
  {
    id: "pstu-it-carnival-2024",
    title: "PSTU IT Carnival 2024 (South Zone Programming Contest)",
    category: "Solo",
    year: 2024,
    rankLabel: "18th Place",
    rankNumber: 18,
    displayOrder: 4,
  },
];

export const categoryMeta: Record<
  ContestCategory,
  {
    label: string;
    fullName: string;
    description: string;
  }
> = {
  ICPC: {
    label: "ICPC",
    fullName: "ICPC — International Collegiate Programming Contest",
    description:
      "Asia Dhaka Regional onsite appearances with steady year-over-year rank progression.",
  },
  IUPC: {
    label: "IUPC",
    fullName: "IUPC — Inter-University Programming Contest",
    description:
      "National and regional onsite team contests hosted by leading universities across Bangladesh.",
  },
  Solo: {
    label: "Solo",
    fullName: "Solo Participation & Achievements",
    description:
      "Individual programming contests, podium finishes, and rising-junior distinctions.",
  },
};

export type ContestSortOption = "best-rank" | "newest" | "oldest";

export interface ContestFilterOptions {
  category?: "All" | ContestCategory;
  year?: string;
  team?: string;
  query?: string;
  sortBy?: ContestSortOption;
}

export const MAX_PREVIEW_PER_CATEGORY = 3;

export interface ContestCategoryGroup {
  key: ContestCategory;
  items: ContestRecord[];
  hasMore: boolean;
}

/**
 * Groups contest records by category in display order, optionally capping
 * each group for homepage preview lists.
 */
export function groupContestsByCategory(
  records: readonly ContestRecord[],
  order: readonly ContestCategory[] = ["ICPC", "IUPC", "Solo"],
  limitPerGroup?: number,
): ContestCategoryGroup[] {
  return order
    .map((cat) => {
      const all = records.filter((item) => item.category === cat);
      const items = typeof limitPerGroup === "number" ? all.slice(0, limitPerGroup) : all;
      return {
        key: cat,
        items,
        hasMore: items.length < all.length,
      };
    })
    .filter((group) => group.items.length > 0);
}

/**
 * Filters and sorts contest records consistently for the UI and unit tests.
 */
export function filterAndSortContests(
  records: readonly ContestRecord[],
  {
    category = "All",
    year = "All",
    team = "All",
    query = "",
    sortBy = "best-rank",
  }: ContestFilterOptions = {},
): ContestRecord[] {
  const q = query.trim().toLowerCase();

  const filtered = records.filter((item) => {
    if (category !== "All" && item.category !== category) return false;
    if (year !== "All" && String(item.year) !== year) return false;
    if (team !== "All" && item.team !== team) return false;

    if (q) {
      const haystack = [
        item.title,
        item.category,
        item.rankLabel,
        item.team ?? "",
        item.organizer ?? "",
        item.location ?? "",
        item.distinction ?? "",
        item.date ?? "",
        String(item.year),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === "newest") {
      if (b.year !== a.year) return b.year - a.year;
      return (a.rankNumber ?? 9999) - (b.rankNumber ?? 9999);
    }
    if (sortBy === "oldest") {
      if (a.year !== b.year) return a.year - b.year;
      return (a.rankNumber ?? 9999) - (b.rankNumber ?? 9999);
    }
    if (
      a.category === b.category &&
      a.displayOrder !== undefined &&
      b.displayOrder !== undefined
    ) {
      return a.displayOrder - b.displayOrder;
    }
    const rankDiff = (a.rankNumber ?? 9999) - (b.rankNumber ?? 9999);
    if (rankDiff !== 0) return rankDiff;
    return b.year - a.year;
  });
}
