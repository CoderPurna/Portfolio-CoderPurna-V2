import Link from "next/link";

import { USER } from "@/data/user";
import { HERO_SOCIALS } from "@/features/profile/data/hero";

import { CoderPurnaMark } from "./coderpurna-mark";

export function SiteFooter() {
  return (
    <footer className="max-w-screen overflow-x-hidden px-2 pb-[env(safe-area-inset-bottom,0px)]">
      <div className="screen-line-before mx-auto border-x border-edge md:max-w-3xl">
        <div className="grid gap-6 px-4 py-6 sm:grid-cols-[1fr_auto]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 font-medium">
              <CoderPurnaMark className="h-4" aria-hidden />
              {USER.username}
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">{USER.bio}</p>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-muted-foreground">Source</dt>
            <dd>
              <a className="hover:underline" href="https://github.com/CoderPurna/Portfolio-CoderPurna-V2">GitHub</a>
            </dd>
            <dt className="text-muted-foreground">Resources</dt>
            <dd className="flex flex-wrap gap-x-3">
              <a className="hover:underline" href="/vcard">vCard</a>
              <a className="hover:underline" href="/llms.txt">llms.txt</a>
              <a className="hover:underline" href="/rss">RSS</a>
            </dd>
            <dt className="text-muted-foreground">Social</dt>
            <dd className="flex flex-wrap gap-x-3">
              {HERO_SOCIALS.map(({ href, label }) => (
                <a key={href} className="hover:underline" href={href} target="_blank" rel="noopener">{label}</a>
              ))}
            </dd>
          </dl>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-edge px-4 py-3 text-xs text-muted-foreground">
          <span>&copy; {new Date().getFullYear()} {USER.displayName}</span>
          <a className="hover:underline" href="https://github.com/ncdai/chanhdai.com">Layout adapted from chanhdai.com</a>
        </div>
        <div className="stripe-divider" aria-hidden="true" />
      </div>
    </footer>
  );
}
