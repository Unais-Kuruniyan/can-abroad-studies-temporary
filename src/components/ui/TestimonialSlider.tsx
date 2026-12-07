"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/types";
import { cn } from "@/lib/utils";

interface TestimonialSliderProps {
  items: Testimonial[];
  autoplayMs?: number;
}

/** Full-width testimonial slider (one story at a time) with arrows, dots, swipe and autoplay. */
export function TestimonialSlider({ items, autoplayMs = 8000 }: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);
  const startX = useRef<number | null>(null);
  const count = items.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (!autoplayMs || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) setIndex((i) => (i + 1) % count);
    }, autoplayMs);
    return () => window.clearInterval(id);
  }, [autoplayMs, count]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Student testimonials"
      className="relative"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
      onFocusCapture={() => (pausedRef.current = true)}
      onBlurCapture={() => (pausedRef.current = false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((t, i) => (
            <article
              key={t.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              className="grid w-full shrink-0 items-stretch bg-white md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]"
            >
              <div className="relative min-h-72 bg-soft md:min-h-[26rem]">
                <Image
                  src={t.photo.src}
                  alt={t.photo.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: t.photoPosition ?? "50% 25%" }}
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
                <Quote className="mb-5 h-10 w-10 text-brand-red" aria-hidden="true" />
                <p className="text-sm font-medium tracking-[0.2em] text-brand-red uppercase">
                  Happy Students Testimonial
                </p>
                <blockquote className="mt-4 text-lg leading-relaxed font-light text-body md:text-xl">
                  <p className="!text-lg md:!text-xl">&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <p className="mt-6 font-accent text-2xl font-bold text-navy-deep md:text-3xl">{t.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1" role="tablist" aria-label="Choose testimonial">
          {items.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => go(i)}
              className="flex h-6 items-center px-1"
            >
              <span
                className={cn(
                  "block h-2.5 rounded-full transition-all duration-300",
                  i === index ? "w-8 bg-navy" : "w-2.5 bg-navy/25",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          {[
            { dir: -1, Icon: ChevronLeft, label: "Previous testimonial" },
            { dir: 1, Icon: ChevronRight, label: "Next testimonial" },
          ].map(({ dir, Icon, label }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(index + dir)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy bg-white text-navy transition-colors duration-300 hover:bg-navy hover:text-white md:h-14 md:w-14"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
