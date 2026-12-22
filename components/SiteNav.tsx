"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/ispovest", label: "О исповести" },
  { href: "/jeleosvecenje", label: "О јелеосвећењу" },
  { href: "/psaltir", label: "О псалтиру" },
  { href: "/post", label: "О посту" },
  { href: "/molitva", label: "О молитви" },
  { href: "/istorijat", label: "Историјат" },
  { href: "/galerija", label: "Галерија" },
  { href: "/zakon-boziji", label: "Закон Божији" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
              {navItems.map((item, i) => {
                const isActive = pathname === item.href;
                return (
                  <span key={item.href} className="flex items-center gap-1.5 2xl:gap-4">
                    {i > 0 && <div className="h-3 w-px bg-[#C9A84C]/30" />}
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
