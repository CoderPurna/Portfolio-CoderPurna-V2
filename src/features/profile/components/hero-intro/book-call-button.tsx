"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ctaConfig } from "@/config/cta";
import { USER } from "@/data/user";
import { useHapticFeedback } from "@/hooks/use-haptic-feedback";
import { useIsClient } from "@/hooks/use-is-client";
import { decodeEmail } from "@/utils/string";

const bookButtonClassName =
  "rounded-[9px] bg-[#494d57] text-white ring-1 ring-border ring-offset-2 ring-offset-background hover:bg-[#494d57] dark:bg-[#494d57] dark:text-white dark:hover:bg-[#494d57]";

export function BookCallButton() {
  const { triggerHaptic, isMobile } = useHapticFeedback();
  const isClient = useIsClient();
  const [open, setOpen] = useState(false);
  const { calLink } = ctaConfig;

  useEffect(() => {
    if (!calLink) return;

    const cal = async () => {
      try {
        const calApi = await getCalApi();
        if (calApi) {
          calApi("on", {
            action: "bookingSuccessful",
            callback: () => {
              setOpen(false);
            },
          });
        }
      } catch (error) {
        console.error("Failed to initialize Cal API:", error);
      }
    };
    cal();
  }, [calLink]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && isMobile()) {
      triggerHaptic("medium");
    }
    setOpen(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" className={bookButtonClassName}>
          <CalendarIcon />
          Book an intro call
        </Button>
      </DialogTrigger>

      <DialogContent
        className={
          calLink
            ? "max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-[min(70rem,calc(100%-2rem))]"
            : "max-h-[calc(100dvh-2rem)] overflow-y-auto"
        }
      >
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>Book a meeting</DialogTitle>
          <DialogDescription>
            {calLink
              ? "Choose an available time for an intro call."
              : "Email me a few times that work for you, along with your time zone."}
          </DialogDescription>
        </DialogHeader>

        {calLink ? (
          <div className="min-w-0 overflow-hidden rounded-lg border border-border">
            <Cal
              calLink={calLink}
              config={{ layout: "month_view" }}
              className="min-h-[34rem] w-full"
            />
          </div>
        ) : (
          <Button className="justify-self-start" asChild>
            <a
              href={
                isClient
                  ? `mailto:${decodeEmail(USER.email)}?subject=Intro%20call%20request`
                  : "#"
              }
            >
              Request an intro call by email
            </a>
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M22 10H2v9a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3zM7 8a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1m10 0a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1"
        opacity=".5"
      />
      <path
        fill="currentColor"
        d="M19 4h-1v3a1 1 0 0 1-2 0V4H8v3a1 1 0 0 1-2 0V4H5a3 3 0 0 0-3 3v3h20V7a3 3 0 0 0-3-3"
      />
    </svg>
  );
}
