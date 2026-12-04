import { FlipSentences } from "@/components/flip-sentences";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { SOURCE_CODE_GITHUB_URL } from "@/config/site";
import { USER } from "@/data/user";
import { fontProfile } from "@/lib/fonts";
import { cn } from "@/lib/utils";

import { HeroDimension } from "./hero-dimension";
import { ProfileAvatar } from "./profile-avatar";
import { ProfileCover } from "./profile-cover";
import { PronounceMyName } from "./pronounce-my-name";
import { VerifiedIcon } from "./verified-icon";

export function ProfileHeader() {
  return (
    <div className="screen-line-before screen-line-after isolate grid grid-cols-[auto_minmax(0,1fr)] grid-rows-[1fr_auto] border-x border-edge before:bg-none before:bg-edge/65 after:bg-none after:bg-edge/65">
      <div className="relative col-span-2 sm:col-span-1 sm:col-start-2">
        <ProfileCover />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-18 left-full ml-3 hidden w-40 -rotate-6 text-sm leading-tight text-muted-foreground italic xl:block">
          <svg viewBox="0 0 28 24" fill="none" className="mb-1 size-6" aria-hidden="true">
            <path d="M24 22C23 12 18 6 4 4m0 0 7 6M4 4l8-2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Follows your cursor
          <br />
          Click for a sound
        </div>
      </div>

      <div className="relative flex items-end sm:col-start-1 sm:row-span-2 sm:row-start-1">
        <div className="relative flex border-r border-edge sm:my-0">
          <span aria-hidden="true" className="pointer-events-none absolute top-0 -left-[100vw] hidden h-px w-[200vw] bg-edge/65 sm:block" />
          <HeroDimension vertical className="-left-10 inset-y-0 w-8">Ø160</HeroDimension>
          <ProfileAvatar />
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-end sm:col-start-2 sm:row-start-2">
        <div className={cn(fontProfile.className, "flex min-h-9 flex-wrap items-center gap-x-1 border-t border-edge px-3 sm:px-4")}>
          <h1 className="text-2xl/8 font-semibold tracking-normal sm:text-3xl/9">
            {USER.displayName}
          </h1>
          <div className="flex shrink-0 items-center">
            <SimpleTooltip content="CoderPurna on GitHub">
              <a
                href={SOURCE_CODE_GITHUB_URL}
                target="_blank"
                rel="noopener"
                aria-label="CoderPurna on GitHub"
                className="flex size-6 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
              >
                <VerifiedIcon className="size-[17px]" aria-hidden />
              </a>
            </SimpleTooltip>
            <PronounceMyName className="size-6" name={USER.displayName} namePronunciationUrl={USER.namePronunciationUrl} />
          </div>
        </div>

        <div className="flex min-h-9 items-center border-t border-edge px-3 py-1 sm:px-4">
          <FlipSentences sentences={USER.flipSentences} />
        </div>
      </div>
    </div>
  );
}
