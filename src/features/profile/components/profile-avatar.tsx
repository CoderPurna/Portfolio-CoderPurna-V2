"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { Icons } from "@/components/icons";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { USER } from "@/data/user";
import soundManager from "@/lib/sound-manager";
import { cn } from "@/lib/utils";

const glitchSound = "https://assets.codernandan.in/audio/ui-sounds/glitch.wav";

export function ProfileAvatar() {
  const [showPhoto, setShowPhoto] = useState(false);
  const [glitching, setGlitching] = useState(false);

  const toggleAvatar = useCallback(() => {
    setShowPhoto((previous) => !previous);
    setGlitching(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    soundManager.playAudio(glitchSound);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key.toLowerCase() !== "p" ||
        event.defaultPrevented ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable || event.target.closest("input, textarea, select, [role='textbox']")))
      ) return;

      event.preventDefault();
      toggleAvatar();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleAvatar]);

  const avatar = USER.avatars[showPhoto ? 1 : 0];
  const imageProps = {
    src: avatar.src,
    fill: true,
    sizes: "(min-width: 640px) 160px, 92px",
    className: "object-cover object-top",
    style: avatar.zoom
      ? { transform: `scale(${avatar.zoom})`, transformOrigin: avatar.origin }
      : undefined,
  } as const;

  return (
    <SimpleTooltip content={<>Toggle avatar <kbd className="ml-1">P</kbd></>}>
      <button
        type="button"
        aria-label="Toggle avatar"
        aria-pressed={showPhoto}
        aria-keyshortcuts="P"
        onClick={toggleAvatar}
        className="group relative m-2 size-23 cursor-pointer rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring sm:-mx-px sm:my-0 sm:size-40"
      >
        <span className="absolute inset-0 overflow-hidden rounded-full ring-1 ring-foreground/25">
          <span
            className={cn("absolute inset-0", glitching && "avatar-glitch-base")}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) setGlitching(false);
            }}
          >
            <Image
              {...imageProps}
              alt={USER.displayName}
              priority={!showPhoto}
            />
            {glitching && (
              <>
                <span className="avatar-glitch-layer avatar-glitch-r" aria-hidden="true">
                  <Image {...imageProps} alt="" />
                </span>
                <span className="avatar-glitch-layer avatar-glitch-c" aria-hidden="true">
                  <Image {...imageProps} alt="" />
                </span>
              </>
            )}
          </span>
        </span>
        <span className="pointer-events-none absolute right-1 bottom-1 grid size-7 place-items-center rounded-full border border-edge bg-background text-foreground sm:right-2 sm:bottom-2" aria-hidden="true">
          <Icons.contrast className={cn("size-4", showPhoto && "rotate-180")} />
        </span>
      </button>
    </SimpleTooltip>
  );
}
