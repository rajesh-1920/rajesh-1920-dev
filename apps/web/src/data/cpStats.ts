export interface CpStat {
  platform: string;
  rating: string;
  contests: string;
  problems?: string;
  footerLabel?: string;
  badge: string;
  handle: string;
  link?: string;
  highlight?: string;
}

export const cpStats: CpStat[] = [
  {
    platform: "Codeforces",
    rating: "1416",
    contests: "100+",
    footerLabel: "Rated Contests",
    badge: "Specialist",
    handle: "rajesh_1920",
    link: "https://codeforces.com/profile/rajesh_1920",
    highlight: "Peak rating 1416 across 100+ rated rounds",
  },
  {
    platform: "LeetCode",
    rating: "Top 50%",
    contests: "Regular",
    problems: "500+",
    badge: "DSA & Algorithms",
    handle: "rajesh_1920",
    link: "https://leetcode.com/u/rajesh_1920/",
    highlight: "500+ problems across DP, Graphs, and Trees",
  },
  {
    platform: "CodeChef",
    rating: "1615",
    contests: "Rated Divs",
    footerLabel: "Division Rounds",
    badge: "3★",
    handle: "rajesh_1920",
    link: "https://www.codechef.com/users/rajesh_1920",
    highlight: "Peak rating 1615 in division contests",
  },
  {
    platform: "CSES & AtCoder",
    rating: "1650",
    contests: "28 Contests",
    footerLabel: "Problemset & Rounds",
    badge: "AtCoder & CSES",
    handle: "rajesh_1920",
    highlight: "Core algorithmic sets on CSES and rated AtCoder contests",
  },
];
