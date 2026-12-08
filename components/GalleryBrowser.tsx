"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
  sectionId: string;
  sectionTitle: string;
};

type GallerySection = {
  id: string;
  eyebrow: string;
  title: string;
  images: GalleryImage[];
};

type GalleryBrowserProps = {
  sections: GallerySection[];
};

// How many photos a period shows before "show more" (cover not counted).
const INITIAL_COUNT = 23;
const STEP = 36;

function photoCount(n: number) {
  // Serbian plural: 1 фотографија, 2-4 фотографије, 5+ фотографија
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} фотографија`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} фотографије`;
  return `${n} фотографија`;
}

// "2005 (12)" -> "2005. година"; labels without a year give nothing.
function yearOf(label: string) {
  const match = label.match(/^(1[89]\d\d|20\d\d)\b/);
  return match ? `${match[1]}. година` : null;
}

export default function GalleryBrowser({ sections }: GalleryBrowserProps) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? "");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [visible, setVisible] = useState<Record<string, number>>({});
  const navRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const flatImages = useMemo(() => sections.flatMap((section) => section.images), [sections]);
  const flatIndexOf = useMemo(
    () => new Map(flatImages.map((image, index) => [image.src, index])),
    [flatImages],
  );

  const currentSection = sections.find((section) => section.id === activeSection) ?? sections[0];
  const selectedImage = selectedIndex === null ? null : flatImages[selectedIndex] ?? null;
  const selectedSection = selectedImage
    ? sections.find((section) => section.id === selectedImage.sectionId)
    : null;
  const positionInSection =
    selectedImage && selectedSection
      ? selectedSection.images.findIndex((image) => image.src === selectedImage.src) + 1
      : 0;

  const go = (delta: number) =>
    setSelectedIndex((current) =>
      current === null ? current : (current + delta + flatImages.length) % flatImages.length,
    );

  // Active period: the one whose top has passed below the sticky bars.
  useEffect(() => {
    const handleScroll = () => {
      const offset = 180;
      let current = sections[0]?.id ?? "";
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top - offset <= 0) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  // Keep the active chip in view in the horizontally scrolling bar.
  // Scrolls only the bar itself: scrollIntoView would also move the page and
  // cancel a smooth scroll that is under way.
  useEffect(() => {
    const nav = navRef.current;
    const chip = nav?.querySelector<HTMLElement>(`[data-chip="${activeSection}"]`);
    if (!nav || !chip || nav.offsetParent === null) return;
    nav.scrollTo({
      left: chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeSection]);

  // Lightbox: keyboard and scroll lock.
  useEffect(() => {
    if (selectedIndex === null) return;

    const total = flatImages.length;
    const step = (delta: number) =>
      setSelectedIndex((current) =>
        current === null ? current : (current + delta + total) % total,
      );
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, flatImages.length]);

  const open = (image: GalleryImage) => setSelectedIndex(flatIndexOf.get(image.src) ?? 0);

  return (
    <>
      {/* Sticky period bar */}
      <div className="sticky top-16 z-30 -mx-6 mb-12 border-y border-[#C9A84C]/25 bg-[#FAF7F2]/95 backdrop-blur sm:top-20">
        {/* Phone: the current period, tap to pick another from the system list */}
        {currentSection ? (
          <div className="relative px-6 py-2 md:hidden">
            <div className="pointer-events-none flex items-center justify-between gap-3 border border-[#6B1A1A]/20 bg-[#FBF7EE] px-4 py-2.5">
              <div className="min-w-0">
                <p className="text-[10px] tracking-[0.18em] text-[#8D6A2B] uppercase">Раздобље</p>
                <p className="font-nav truncate text-[17px] leading-tight text-[#6B1A1A]">
                  {currentSection.eyebrow}
                  <span className="text-[#6B5C4C]"> · {currentSection.title}</span>
                </p>
              </div>
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="shrink-0 text-[#6B1A1A]">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <select
              aria-label="Изабери раздобље"
              value={activeSection}
              onChange={(event) => {
                const id = event.target.value;
                setActiveSection(id);
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="absolute inset-x-6 inset-y-2 cursor-pointer opacity-0"
            >
              {sections.map((section) => (
                <option key={section.id} value={section.id}>
                  {section.eyebrow} · {section.title} ({section.images.length})
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {/* Tablet and desktop: all periods side by side */}
        <nav
          ref={navRef}
          aria-label="Раздобља"
          className="hidden gap-1 overflow-x-auto px-6 py-2 [scrollbar-width:none] md:flex [&::-webkit-scrollbar]:hidden"
        >
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                data-chip={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`shrink-0 px-4 py-2 transition-colors ${
                  isActive
                    ? "bg-[#6B1A1A] text-[#F5EDD8]"
                    : "text-[#4A3C2A] hover:bg-[#F2EDE3] hover:text-[#6B1A1A]"
                }`}
              >
                <span className="font-nav block text-[15px] leading-tight whitespace-nowrap">
                  {section.eyebrow}
                </span>
                <span
                  className={`block text-[10px] tracking-[0.14em] whitespace-nowrap uppercase ${
                    isActive ? "text-[#C9A84C]" : "text-[#8D6A2B]"
                  }`}
                >
                  {section.title}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="space-y-20">
        {sections.map((section) => {
          const [cover, ...rest] = section.images;
          // Small periods are shown whole; a button for a handful of photos is not worth it.
          const initial = rest.length - INITIAL_COUNT <= 12 ? rest.length : INITIAL_COUNT;
          const shown = visible[section.id] ?? initial;
          const remaining = rest.length - shown;

          return (
            // scroll-mt adds to the site-wide scroll-padding (header): together they clear the period bar.
            <section key={section.id} id={section.id} className="scroll-mt-14">
              {/* Period cover */}
              {cover ? (
                <button
                  type="button"
                  onClick={() => open(cover)}
                  className="group relative mb-4 block aspect-[4/3] w-full overflow-hidden bg-[#2C0808] text-left md:aspect-[21/9]"
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1232px"
                    className="object-cover object-[50%_30%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140404]/85 via-[#140404]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                    <p className="font-nav text-sm tracking-[0.2em] text-[#C9A84C] uppercase">
                      {section.eyebrow}
                    </p>
                    <h2 className="mt-1 font-serif text-3xl leading-tight text-[#F5EDD8] md:text-5xl">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-xs tracking-[0.18em] text-[#F5EDD8]/75 uppercase">
                      {photoCount(section.images.length)}
                    </p>
                  </div>
                </button>
              ) : null}

              {/* Editorial grid: every 7th photo is shown larger */}
              <div className="grid grid-flow-dense grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-4">
                {rest.slice(0, shown).map((image, i) => {
                  const featured = i % 7 === 0;
                  return (
                    <button
                      key={image.src}
                      type="button"
                      onClick={() => open(image)}
                      className={`group relative overflow-hidden bg-[#F3EEE4] ${
                        featured ? "col-span-2 row-span-2" : ""
                      }`}
                    >
                      <div className="relative aspect-square">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          sizes={
                            featured
                              ? "(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 50vw"
                              : "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          }
                        />
                        <div className="absolute inset-0 bg-[#2C0808]/0 transition-colors duration-500 group-hover:bg-[#2C0808]/15" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {remaining > 0 ? (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisible((current) => ({ ...current, [section.id]: shown + STEP }))
                    }
                    className="font-nav border border-[#6B1A1A]/40 px-6 py-3 text-[17px] text-[#6B1A1A] transition-colors hover:bg-[#6B1A1A] hover:text-[#F5EDD8]"
                  >
                    Прикажи још ({remaining})
                  </button>
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      {/* Lightbox */}
      {selectedImage ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#0E0303]/[0.97] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
          onClick={() => setSelectedIndex(null)}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStartX.current;
            const end = event.changedTouches[0]?.clientX;
            touchStartX.current = null;
            if (start === null || end === undefined) return;
            if (Math.abs(end - start) > 50) go(end < start ? 1 : -1);
          }}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between gap-4 px-5 py-4 text-[#F5EDD8]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-nav truncate text-sm tracking-[0.16em] text-[#C9A84C] uppercase">
                {selectedSection?.eyebrow} · {selectedSection?.title}
              </p>
              <p className="mt-0.5 text-xs text-[#F5EDD8]/60">
                {positionInSection} / {selectedSection?.images.length}
                {yearOf(selectedImage.label) ? ` · ${yearOf(selectedImage.label)}` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="font-nav shrink-0 border border-[#F5EDD8]/30 px-4 py-2 text-sm text-[#F5EDD8] transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
            >
              Затвори
            </button>
          </div>

          {/* Photo */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20">
            <Image
              key={selectedImage.src}
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={1800}
              height={1200}
              sizes="100vw"
              onClick={(event) => event.stopPropagation()}
              className="lightbox-photo max-h-full w-auto max-w-full object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                go(-1);
              }}
              className="absolute top-1/2 left-2 hidden -translate-y-1/2 px-4 py-6 text-4xl text-[#F5EDD8]/70 transition-colors hover:text-[#C9A84C] md:block"
              aria-label="Претходна фотографија"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                go(1);
              }}
              className="absolute top-1/2 right-2 hidden -translate-y-1/2 px-4 py-6 text-4xl text-[#F5EDD8]/70 transition-colors hover:text-[#C9A84C] md:block"
              aria-label="Следећа фотографија"
            >
              ›
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
