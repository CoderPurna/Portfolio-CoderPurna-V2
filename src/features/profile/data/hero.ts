import type { Icons } from "@/components/icons";
import { GITHUB_USERNAME } from "@/config/site";
import { USER } from "@/data/user";

export type HeroSocialStat = {
  value: string;
  label: string;
};

export type HeroSocial = {
  label: string;
  icon: keyof typeof Icons;
  href: string;
  handle: string;
  role: string;
  location: string;
  avatar?: string;
  hideCard?: boolean;
  stats: HeroSocialStat[];
};

const profiles: Pick<HeroSocial, "label" | "icon" | "href" | "handle">[] = [
  {
    label: "GitHub",
    icon: "github",
    href: `https://github.com/${GITHUB_USERNAME}`,
    handle: GITHUB_USERNAME,
  },
  {
    label: "Twitter / X",
    icon: "x",
    href: "https://x.com/purnabrata2005",
    handle: "@purnabrata2005",
  },
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://linkedin.com/in/coderpurna",
    handle: "in/coderpurna",
  },
];

export const HERO_SOCIALS: HeroSocial[] = profiles.map((social) => ({
  ...social,
  role: USER.jobTitle,
  location: USER.address,
  stats: [],
}));
