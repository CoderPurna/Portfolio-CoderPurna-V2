import dayjs from "dayjs";
import type { ProfilePage as PageSchema, WithContext } from "schema-dts";

import { getAllPosts } from "@/data/blog";
import { USER } from "@/data/user";
import { About } from "@/features/profile/components/about";
import { Blog } from "@/features/profile/components/blog";
import { Certifications } from "@/features/profile/components/certifications";
import CTA from "@/features/profile/components/cta/CTA";
import { Experiences } from "@/features/profile/components/experiences";
import { Gallery } from "@/features/profile/components/gallery";
import { GitHubContributions } from "@/features/profile/components/github-contributions";
import { HeroDimension } from "@/features/profile/components/hero-dimension";
import { Overview } from "@/features/profile/components/overview";
import { ProfileHeader } from "@/features/profile/components/profile-header";
import { Projects } from "@/features/profile/components/projects";
import { SocialLinks } from "@/features/profile/components/social-links";
import { TeckStack } from "@/features/profile/components/teck-stack";
import { CERTIFICATIONS } from "@/features/profile/data/certifications";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      <div className="animate-fade-in-blur mx-auto md:max-w-3xl">
        <div className="relative hidden h-8 border-x border-edge min-[49rem]:block">
          <HeroDimension className="inset-x-0 inset-y-0 min-[49rem]:flex">768</HeroDimension>
        </div>
        <ProfileHeader />
        <Separator measure />
        <Overview />
        <SocialLinks />
        <GitHubContributions />
        <Separator />

        <About />
        <Separator />

        {getAllPosts().length > 0 && (
          <>
            <Blog />
            <Separator />
          </>
        )}

        <TeckStack />
        <Separator />

        <Experiences />
        <Separator />
        <Experiences education />
        <Separator />

        <Projects />
        <Separator />

        {CERTIFICATIONS.length > 0 && (
          <>
            <Certifications />
            <Separator />
          </>
        )}
        <CTA />
        <Separator />
        {USER.galleryImages.length > 0 && (
          <>
            <Gallery />
            <Separator />
          </>
        )}
      </div>
    </>
  );
}

function getPageJsonLd(): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateModified: dayjs().toISOString(),
    mainEntity: {
      "@type": "Person",
      name: USER.displayName,
      identifier: USER.username,
      image: new URL(USER.avatar, USER.website).href,
    },
  };
}

function Separator({ measure = false }: { measure?: boolean }) {
  return (
    <div className="stripe-divider w-full border-x border-edge" aria-hidden>
      {measure && (
        <HeroDimension vertical className="inset-y-0 left-full ml-3 w-8">
          <span className="absolute top-1/2 left-6 -translate-y-1/2">32</span>
        </HeroDimension>
      )}
    </div>
  );
}
