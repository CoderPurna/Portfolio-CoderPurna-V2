import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";
import { USER } from "@/data/user";

export default function manifest(): MetadataRoute.Manifest {
  return {
    short_name: USER.username,
    name: SITE_INFO.name,
    description: SITE_INFO.description,
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any", purpose: "any" },
    ],
    id: "/?utm_source=pwa",
    start_url: "/?utm_source=pwa",
    display: "standalone",
    scope: "/",
  };
}
