// Kakushin web products shown in the UI/UX section. Screens live in /public/web/<slug>-d.webp (desktop) and -m.webp (mobile).
export type WebApp = { slug: string; name: string; kind: string; url: string; accent: string };

export const webApps: WebApp[] = [
  { slug: "foundersx", name: "FoundersX", kind: "Entrepreneur platform", url: "https://foundersx.org", accent: "#d9d4c7" },
  { slug: "founders12", name: "Founders12", kind: "12-week accelerator site", url: "https://founders12.com", accent: "#5b3df5" },
  { slug: "founders6", name: "Founders6", kind: "6-week startup sprint", url: "https://founders6.com", accent: "#1f6fe5" },
  { slug: "aihumanizer", name: "AI Humanizer", kind: "AI writing web app", url: "https://www.aihumanizer.live", accent: "#2f6ff0" },
  { slug: "mysizer", name: "MySizer", kind: "Fashion-tech web app", url: "https://mysizer.app", accent: "#ff6a3d" },
  { slug: "eightmin", name: "8 Minutes", kind: "AI wellbeing companion", url: "https://8min.me", accent: "#6a4fd8" },
  { slug: "dementiabuddy", name: "Dementia Buddy", kind: "Health app & site", url: "https://dementiabuddy.app", accent: "#8b3fd1" },
  { slug: "bookmi", name: "Bookmi", kind: "Event booking app", url: "https://bookmihub.com", accent: "#f2545b" },
  { slug: "whiteboard", name: "Interactive Whiteboard", kind: "Real-time web app", url: "https://interactive.kakushin.io", accent: "#2563eb" },
  { slug: "mt4life", name: "MT4Life", kind: "Learning platform", url: "https://mt4life.com", accent: "#8cc63f" },
  { slug: "l3arn", name: "L3arn", kind: "E-learning platform", url: "https://l3arn.org", accent: "#13a3b4" },
  { slug: "readmycup", name: "ReadMyCup", kind: "Coffee-reading app", url: "https://www.readmycup.com", accent: "#a8692e" },
  { slug: "kakushin", name: "Kakushin", kind: "Studio site with AI guide", url: "https://kakushin.io", accent: "#e5197d" },
  { slug: "ainte", name: "AINTE", kind: "Healthcare triage app", url: "https://ainte.org", accent: "#1d4ed8" },
];
