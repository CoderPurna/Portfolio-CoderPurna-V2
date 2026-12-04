import { USER } from "@/data/user";

export const ctaConfig = {
  profileImage: USER.avatar,
  profileAlt: USER.displayName,
  preText: "Let's build something together.",
  linkText: "Get in touch",
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? "",
};
