"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoFacadeProps {
  youtubeId: string;
  title: string;
  watchUrl: string;
  className?: string;
}

/**
 * Click-to-load YouTube player. No third-party iframe or cookies are loaded until the visitor
 * presses play, which keeps the page fast and privacy friendly.
 */
export function VideoFacade({ youtubeId, title, watchUrl, className }: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl bg-navy-deep",
        "aspect-video",
        className,
      )}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#303a96_0%,#202b78_55%,#141b52_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 h-56 w-56 rounded-full border-[28px] border-white/5"
          />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white"
            aria-label={`Play video: ${title}`}
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-red shadow-lg transition-transform duration-300 group-hover:scale-110 md:h-24 md:w-24">
              <Play className="ml-1 h-8 w-8 fill-white md:h-10 md:w-10" aria-hidden="true" />
            </span>
            <span className="px-4 text-center text-lg font-light md:text-2xl">{title}</span>
          </button>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-3 bottom-3 rounded-lg bg-white/15 px-3 py-1.5 text-xs text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            Open on YouTube
          </a>
        </>
      )}
    </div>
  );
}
