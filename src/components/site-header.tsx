import dynamic from "next/dynamic";
import Link from "next/link";

import { DesktopNav } from "@/components/desktop-nav";
import { MobileNav } from "@/components/mobile-nav";
import { ToggleTheme } from "@/components/toggle-theme";
import { Separator } from "@/components/ui/separator";
import { MAIN_NAV } from "@/config/site";
import { getAllPosts } from "@/data/blog";
import { cn } from "@/lib/utils";

import { CoderPurnaMark } from "./coderpurna-mark";
import { NavItemGitHub } from "./nav-item-github";
import { SiteHeaderWrapper } from "./site-header-wrapper";

const CommandMenu = dynamic(() =>
  import("@/components/command-menu").then((mod) => mod.CommandMenu)
);

export function SiteHeader() {
  const posts = getAllPosts();
  return (
    <SiteHeaderWrapper
      className={cn(
        "sticky top-0 z-50 max-w-screen overflow-x-hidden bg-background px-2",
        "data-[affix=true]:shadow-[0_0_16px_0_black]/8 dark:data-[affix=true]:shadow-[0_0_16px_0_black]/80",
        "not-dark:data-[affix=true]:**:data-header-container:after:bg-border",
        "transition-shadow duration-300"
      )}
    >
      <div
        className="screen-line-before screen-line-after mx-auto flex h-12 items-center justify-between gap-2 border-x border-edge px-2 after:z-1 after:transition-[background-color] sm:h-14 sm:gap-4 sm:pl-4 md:max-w-3xl"
        data-header-container
      >
        <Link href="/" aria-label="CoderPurna home" className="flex size-9 items-center">
          <CoderPurnaMark className="h-5" />
        </Link>

        <div className="flex-1" />

        <DesktopNav items={MAIN_NAV} />

        <div className="flex items-center">
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-5 data-[orientation=vertical]:self-center max-sm:hidden"
          />
          <CommandMenu posts={posts} />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-5 data-[orientation=vertical]:self-center"
          />
          <ToggleTheme enableHotkey />
          <div className="ml-2 hidden sm:block">
            <NavItemGitHub />
          </div>
          <MobileNav className="sm:hidden" items={MAIN_NAV} />
        </div>
      </div>
    </SiteHeaderWrapper>
  );
}
