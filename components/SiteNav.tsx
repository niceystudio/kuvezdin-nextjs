"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const adviceLabel = "Духовни савети";

const adviceItems = [
  { href: "/post", label: "О посту" },
  { href: "/ispovest", label: "О исповести" },
  { href: "/jeleosvecenje", label: "О јелеосвећењу" },
  { href: "/molitva", label: "О молитви" },
  { href: "/molitveno-pravilo", label: "О молитвеном правилу" },
  { href: "/psaltir", label: "О псалтиру" },
];

const navItems = [
  { href: "/istorijat", label: "Историјат" },
  { href: "/galerija", label: "Галерија" },
  { href: "/zakon-boziji", label: "Закон Божији" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path d="M2.5 4.5L6 8l3.5-3.5" />
    </svg>
  );
}

/** Desktop dropdown: opens on hover, click or keyboard. */
function AdviceDropdown({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  const isActive = adviceItems.some((item) => item.href === pathname);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-20 items-center"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="duhovni-saveti-meni"
        // With a mouse the menu is already open from hover, so a click must not close it
        onClick={() => setOpen((v) => hovering.current || !v)}
        className={`font-nav flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[15px] tracking-normal transition-colors 2xl:text-[17px] ${
          isActive || open ? "text-[#C9A84C]" : "text-white/90 hover:text-[#C9A84C]"
        }`}
      >
        {adviceLabel}
        <Chevron open={open} />
      </button>
      <ul
        id="duhovni-saveti-meni"
        hidden={!open}
        className="absolute top-full -left-5 min-w-[220px] border border-t-2 border-[#C9A84C]/25 border-t-[#C9A84C] bg-[#4A0E0E] py-2 shadow-[0_20px_40px_-12px_rgba(20,4,4,0.6)]"
      >
        {adviceItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`font-nav block whitespace-nowrap px-5 py-2.5 text-[15px] tracking-normal transition-colors hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] 2xl:text-[17px] ${
                pathname === item.href ? "text-[#C9A84C]" : "text-white/90"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isAdvicePage = adviceItems.some((item) => item.href === pathname);
  const [adviceOpen, setAdviceOpen] = useState(isAdvicePage);

  // On home page the logo scrolls to the top section
  const homeHref = pathname === "/" ? "#pocetna" : "/";

  const logo = (
    <>
      <Image
        src="/kuvezdin-futer-znak.webp"
        alt="Знак Манастира Кувеждин"
        title="Манастир Кувеждин"
        width={229}
        height={200}
        fetchPriority="high"
        className="h-9 w-auto shrink-0 object-contain sm:h-12"
      />
      <div className="min-w-0 text-[#F5EDD8] sm:whitespace-nowrap">
        <p className="font-serif text-base leading-tight sm:text-[19px] sm:leading-tight xl:max-2xl:text-[17px]">Манастир Кувеждин</p>
        <p className="mt-0.5 text-[9px] tracking-wider text-[#C9A84C] uppercase sm:text-[10px]">
          Српска Православна Црква
          <span className="hidden sm:inline xl:max-2xl:hidden"> · </span>
          <span className="block sm:inline xl:max-2xl:block">Епархија Сремска</span>
        </p>
      </div>
    </>
  );

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-[#C9A84C]/20 bg-[#4A0E0E]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-6">
            {/* Logo links to home */}
            <a href={homeHref} aria-label="Почетна" className="flex min-w-0 items-center gap-3 xl:shrink-0">
              {logo}
            </a>

            {/* Desktop nav */}
            <div className="hidden items-center gap-1.5 xl:flex 2xl:gap-4">
              <AdviceDropdown pathname={pathname} />
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <span key={item.href} className="flex items-center gap-1.5 2xl:gap-4">
                    <div className="h-3 w-px bg-[#C9A84C]/30" />
                    <a
                      href={item.href}
                      className={`font-nav whitespace-nowrap text-[15px] tracking-normal transition-colors 2xl:text-[17px] ${
                        isActive ? "text-[#C9A84C]" : "text-white/90 hover:text-[#C9A84C]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </span>
                );
              })}
              <a
                href="/zaduzbinarstvo"
                className={`font-nav ml-1.5 whitespace-nowrap border px-3 py-1 text-[15px] tracking-normal transition-colors 2xl:ml-2 2xl:text-[17px] ${
                  pathname === "/zaduzbinarstvo"
                    ? "border-[#E8C96A] bg-[#E8C96A] text-[#1A1209]"
                    : "border-[#C9A84C] bg-[#C9A84C] text-[#1A1209] hover:border-[#E8C96A] hover:bg-[#E8C96A]"
                }`}
              >
                Задужбинарство
              </a>
            </div>

            {/* Mobile burger */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-[#F5EDD8] transition-colors hover:text-[#C9A84C] xl:hidden"
              aria-label="Отвори мени"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/60 xl:hidden"
            onClick={() => setOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 z-50 w-[280px] overflow-y-auto bg-[#4A0E0E] shadow-2xl xl:hidden">
            <div className="flex items-center justify-between border-b border-[#C9A84C]/20 p-6">
              <span className="text-base tracking-wider text-[#C9A84C] uppercase">Мени</span>
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center text-[#F5EDD8] transition-colors hover:text-[#C9A84C]"
                onClick={() => setOpen(false)}
                aria-label="Затвори мени"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5L5 15M5 5l10 10" />
                </svg>
              </button>
            </div>
            <nav className="space-y-1 p-6">
              <button
                type="button"
                aria-expanded={adviceOpen}
                aria-controls="duhovni-saveti-mobilni"
                onClick={() => setAdviceOpen((v) => !v)}
                className={`font-nav flex w-full items-center justify-between px-4 py-3 text-left text-[19px] tracking-normal transition-colors hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] ${
                  isAdvicePage ? "text-[#C9A84C]" : "text-white/90"
                }`}
              >
                {adviceLabel}
                <Chevron open={adviceOpen} />
              </button>
              <ul id="duhovni-saveti-mobilni" hidden={!adviceOpen} className="ml-4 border-l border-[#C9A84C]/30">
                {adviceItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`font-nav block px-4 py-2.5 text-[17px] tracking-normal transition-colors hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] ${
                        pathname === item.href ? "text-[#C9A84C]" : "text-white/80"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`font-nav block px-4 py-3 text-[19px] tracking-normal transition-colors hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] ${
                      isActive ? "text-[#C9A84C]" : "text-white/90"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/zaduzbinarstvo"
                className={`font-nav mt-4 block border px-4 py-3 text-center text-[19px] tracking-normal transition-colors ${
                  pathname === "/zaduzbinarstvo"
                    ? "border-[#E8C96A] bg-[#E8C96A] text-[#1A1209]"
                    : "border-[#C9A84C] bg-[#C9A84C] text-[#1A1209] hover:border-[#E8C96A] hover:bg-[#E8C96A]"
                }`}
                onClick={() => setOpen(false)}
              >
                Задужбинарство
              </a>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
