import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { SimpleTooltip } from "@/components/ui/tooltip";

import { HERO_SOCIALS } from "../../data/hero";
import { Panel } from "../panel";

export function SocialLinks() {
  return (
    <Panel className="before:hidden after:hidden">
      <h2 className="sr-only">Social links</h2>
      <div aria-hidden="true" className="pointer-events-none absolute right-full -top-4 mr-3 hidden w-22 -rotate-6 text-right text-sm leading-tight text-muted-foreground italic lg:block">
        Follow me
        <svg viewBox="0 0 26 24" fill="none" className="ml-auto size-6">
          <path d="M3 2c1 10 7 15 19 18m0 0-8 1m8-1-6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <ul className="flex flex-wrap gap-2 px-4 py-3">
        {HERO_SOCIALS.map(({ href, icon, label, handle }) => {
          const Icon = Icons[icon];
          return (
            <li key={href}>
              <SimpleTooltip content={`${label} (${handle})`}>
                <Button className="size-8 rounded-none border-muted-foreground/45 bg-transparent shadow-none" variant="outline" size="icon" asChild>
                  <a href={href} target="_blank" rel="noopener" aria-label={label}>
                    <Icon aria-hidden />
                  </a>
                </Button>
              </SimpleTooltip>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
