"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import RussianOrthodoxCross from "./RussianOrthodoxCross";

export type StoryChapter = {
  id: string;
  numeral: string;
  years: string;
  title: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
    fit?: "cover" | "contain";
    position?: string;
  };
};

// Tracks which chapter is in the middle of the screen.
function useActiveChapter(ids: string[]) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(elements.indexOf(entry.target as HTMLElement));
          }
        }
      },
      // A thin band across the middle of the viewport.
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function ChapterImage({ chapter, sizes }: { chapter: StoryChapter; sizes: string }) {
  if (!chapter.image) {
    // Chapters without a photo get a quiet ornamental panel.
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-[#2C0808] text-[#C9A84C]">
        <RussianOrthodoxCross size={56} />
        <p className="font-serif text-3xl text-[#F5EDD8]/80">{chapter.years}</p>
      </div>
    );
  }

  return (
    <Image
      src={chapter.image.src}
      alt={chapter.image.alt}
      fill
      sizes={sizes}
      className={chapter.image.fit === "contain" ? "object-contain" : "object-cover"}
      style={chapter.image.position ? { objectPosition: chapter.image.position } : undefined}
    />
  );
}

/** Desktop: sticky story card with crossfading chapter photo and a timeline. */
export function StoryAside({ chapters }: { chapters: StoryChapter[] }) {
  const ids = chapters.map((c) => c.id);
  const [stableIds] = useState(ids);
  const active = useActiveChapter(stableIds);
  const current = chapters[active] ?? chapters[0];

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28">
        {/* Chapter label */}
        <div className="mb-5 flex items-baseline gap-4">
          <span className="font-serif text-6xl leading-none text-[#C9A84C]/60">
            {current.numeral}
          </span>
          <div className="min-w-0">
            <p className="font-nav text-sm tracking-[0.18em] text-[#8D6A2B] uppercase">
              {current.years}
            </p>
            <p className="font-serif text-2xl leading-tight text-[#6B1A1A]">{current.title}</p>
          </div>
        </div>

        {/* Crossfading photo */}
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden border border-[#C9A84C]/30 bg-[#2C0808]">
            {chapters.map((chapter, i) => (
              <div
                key={chapter.id}
                aria-hidden={i !== active}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              >
                <ChapterImage chapter={chapter} sizes="380px" />
              </div>
            ))}
          </div>
          <figcaption className="mt-2 min-h-[2.5rem] text-center text-[11px] leading-snug tracking-wider text-[#6B5C4C] uppercase">
            {current.image?.caption}
          </figcaption>
        </figure>

        {/* Timeline */}
        <nav aria-label="Поглавља" className="mt-4">
          <ol className="relative border-l border-[#C9A84C]/30">
            {chapters.map((chapter, i) => {
              const isActive = i === active;
              const isPast = i < active;
              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`group relative flex items-baseline gap-3 py-1.5 pl-5 transition-colors ${
                      isActive ? "text-[#6B1A1A]" : "text-[#6B5C4C] hover:text-[#6B1A1A]"
                    }`}
                  >
                    <span
                      className={`absolute top-1/2 -left-[5px] h-[9px] w-[9px] -translate-y-1/2 rotate-45 border transition-colors ${
                        isActive
                          ? "border-[#C9A84C] bg-[#C9A84C]"
                          : isPast
                            ? "border-[#C9A84C] bg-[#C9A84C]/40"
                            : "border-[#C9A84C]/60 bg-[#FAF7F2]"
                      }`}
                    />
                    <span className="w-8 shrink-0 font-serif text-sm text-[#C9A84C]">
                      {chapter.numeral}
                    </span>
                    <span className={`font-nav text-[15px] leading-snug ${isActive ? "font-semibold" : ""}`}>
                      {chapter.title}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </aside>
  );
}

/** Mobile: slim sticky bar under the header naming the current chapter. */
export function StoryMobileBar({ chapters }: { chapters: StoryChapter[] }) {
  const [stableIds] = useState(chapters.map((c) => c.id));
  const active = useActiveChapter(stableIds);
  const current = chapters[active] ?? chapters[0];
  const progress = ((active + 1) / chapters.length) * 100;

  return (
    <div className="sticky top-16 z-30 border-b border-[#C9A84C]/25 bg-[#FAF7F2]/95 backdrop-blur sm:top-20 lg:hidden">
      <div className="flex items-baseline gap-3 px-6 py-2.5">
        <span className="shrink-0 font-serif text-lg text-[#C9A84C]">{current.numeral}</span>
        <span className="font-nav shrink-0 whitespace-nowrap text-xs tracking-[0.14em] text-[#8D6A2B] uppercase">
          {current.years}
        </span>
        <span className="font-nav truncate text-[15px] text-[#6B1A1A]">{current.title}</span>
      </div>
      <div className="h-[2px] bg-[#C9A84C]/15">
        <div
          className="h-full bg-[#C9A84C] transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

/** Chapter opener in the text column; carries the photo on mobile. */
export function ChapterHeader({ chapter }: { chapter: StoryChapter }) {
  return (
    <header className="mb-8">
      <div className="relative mb-6 aspect-[4/3] overflow-hidden border border-[#C9A84C]/30 bg-[#2C0808] lg:hidden">
        <ChapterImage chapter={chapter} sizes="100vw" />
      </div>
      {/* Desktop: the sticky card carries the title, the text column marks the years. */}
      <div aria-hidden="true" className="hidden items-center gap-4 lg:flex">
        <p className="font-serif text-4xl leading-none whitespace-nowrap text-[#6B1A1A]">
          {chapter.years}
        </p>
        <div className="h-px flex-1 bg-[#C9A84C]/40" />
      </div>
      {/* The full title stays in the h2 for screen readers on desktop. */}
      <div className="flex items-baseline gap-4 lg:sr-only">
        <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">{chapter.numeral}</span>
        <div>
          <p className="font-nav mb-1 text-sm tracking-[0.18em] text-[#8D6A2B] uppercase">
            {chapter.years}
          </p>
          <h2 className="font-serif text-3xl leading-tight text-[#6B1A1A] md:text-4xl">
            {chapter.title}
          </h2>
        </div>
      </div>
    </header>
  );
}

export function StoryLayout({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-16 lg:grid-cols-[360px_minmax(0,1fr)] xl:grid-cols-[400px_minmax(0,1fr)]">
      {aside}
      <div className="min-w-0">{children}</div>
    </div>
  );
}
