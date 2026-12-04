import type { SocialLink } from "../types/social-links";
import { HERO_SOCIALS } from "./hero";

export const SOCIAL_LINKS: SocialLink[] = HERO_SOCIALS.map((social) => ({
  icon: `https://assets.codernandan.in/images/link-icons/liquid-glass/${social.icon}.webp`,
  title: social.label,
  description: social.handle,
  href: social.href,
}));
