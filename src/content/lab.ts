export type LabBackground =
  | { type: "video"; src: string }
  | { type: "image"; src: string };

export type LabApp = {
  slug: string;
  name: string;
  oneLiner: string;
  liveUrl: string;
  background: LabBackground;
};

export const labSite = {
  name: "rxlab",
  tagline: "An independent studio building AI-native software for everyday decisions.",
  url: "https://lab.ryanxu.dev",
  resumeSiteUrl: "https://ryanxu.dev",
  social: {
    instagram: "https://instagram.com/heyrxlab",
    threads: "https://www.threads.net/@heyrxlab",
  },
} as const;

export const labApps: LabApp[] = [
  {
    slug: "quirky",
    name: "Quirky",
    oneLiner: "A new daily puzzle, every day. No account, no download.",
    liveUrl: "https://quirky.gg/",
    background: { type: "video", src: "/lab/quirky.mp4" },
  },
  {
    slug: "courtly",
    name: "Courtly",
    oneLiner: "Fill a badminton court in two taps. No sign-up, no spreadsheet.",
    liveUrl: "https://courtly.ryanxu.dev/",
    background: { type: "image", src: "/lab/courtly.png" },
  },
  {
    slug: "neon-keep",
    name: "Neon Keep",
    oneLiner: "A dungeon that glows in the dark. Built for one quiet evening.",
    liveUrl: "https://neon-keep.ryanxu.dev/",
    background: { type: "image", src: "/lab/neon-keep.png" },
  },
  {
    slug: "maplebenefits",
    name: "MapleBenefits",
    oneLiner: "Every benefit you qualify for, found in one search.",
    liveUrl: "https://maplebenefits.pages.dev",
    background: { type: "image", src: "/lab/maplebenefits.png" },
  },
  {
    slug: "vancouver-bus-map",
    name: "Vancouver Bus Map",
    oneLiner: "Every bus in Vancouver, moving in real time.",
    liveUrl: "https://vanbus.ryanxu.dev/",
    background: { type: "image", src: "/lab/vancouver-bus-map.png" },
  },
  {
    slug: "personality",
    name: "Personality",
    oneLiner: "Discover your personality type in minutes.",
    liveUrl: "https://personality.ryanxu.dev/",
    background: { type: "image", src: "/lab/personality.png" },
  },
];
