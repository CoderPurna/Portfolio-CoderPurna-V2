import { USER } from "@/data/user";
import { fontProfile } from "@/lib/fonts";

import { BookCallButton } from "./hero-intro/book-call-button";
import { EmailButton } from "./hero-intro/email-button";
import { HelloTitle } from "./hero-intro/hello-title";
import { RichBio } from "./hero-intro/rich-bio";
import { SocialPills } from "./hero-intro/social-pills";
import { Panel, PanelContent, PanelHeader } from "./panel";

export function About() {
  return (
    <Panel id="about" aria-label="About" className={fontProfile.className}>
      <PanelHeader className="py-0">
        <HelloTitle className="text-3xl/9 font-bold tracking-normal" />
      </PanelHeader>

      <PanelContent className="space-y-5">
        <RichBio />

        <div className="flex flex-wrap items-center gap-3">
          <BookCallButton />
          <EmailButton email={USER.email} />
        </div>

        <div className="relative grid gap-2">
          <h3 className="flex items-center gap-1 text-base leading-tight text-muted-foreground italic [font-family:cursive] lg:absolute lg:-top-2 lg:right-full lg:mr-6 lg:block lg:w-22 lg:-rotate-6 lg:text-right">
            Follow me
            <svg
              aria-hidden="true"
              viewBox="0 0 26 24"
              fill="none"
              className="size-5 lg:ml-auto lg:size-6"
            >
              <path
                d="M3 2c1 10 7 15 19 18m0 0-8 1m8-1-6-6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h3>
          <SocialPills />
        </div>
      </PanelContent>
    </Panel>
  );
}
