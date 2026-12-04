"use client";

import { useRef } from "react";
import { toast } from "sonner";

import type { VolumeIconHandle } from "@/components/animated-icons/volume-icon";
import { VolumeIcon } from "@/components/animated-icons/volume-icon";
import soundManager from "@/lib/sound-manager";
import { cn } from "@/lib/utils";

export function PronounceMyName({
  className,
  name,
  namePronunciationUrl,
}: {
  className?: string;
  name: string;
  namePronunciationUrl?: string;
}) {
  const volumeIconRef = useRef<VolumeIconHandle>(null);

  const handlePlayClick = () => {
    if (namePronunciationUrl) {
      volumeIconRef.current?.startAnimation();
      soundManager.playAudio(namePronunciationUrl);
      return;
    }

    if (!("speechSynthesis" in window)) {
      toast.error("Name pronunciation is unavailable in this browser.");
      return;
    }

    const pronunciation = new SpeechSynthesisUtterance(name);
    pronunciation.lang = "en-IN";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(pronunciation);
    volumeIconRef.current?.startAnimation();
  };

  return (
    <button
      type="button"
      className={cn(
        "flex size-8 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
        className
      )}
      onClick={handlePlayClick}
      aria-label="Pronounce my name"
    >
      <VolumeIcon ref={volumeIconRef} className="size-[18px]" aria-hidden />
    </button>
  );
}
