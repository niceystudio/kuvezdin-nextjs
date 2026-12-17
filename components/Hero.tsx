"use client";
import Image from "next/image";
import SiteNav from "./SiteNav";
import RussianOrthodoxCross from "./RussianOrthodoxCross";
import { ButtonAnchor } from "./Button";

const liturgy = [
  { value: "6:00", note: "Радним данима" },
  { value: "9:00", note: "Недељом и празницима" },
];

const quickInfo = [
  {
    label: "Јелеосвећење",
    value: "9:30",
    note: "Радним данима - молитва за здравље",
  },
  {
    label: "Вечерња служба",
    value: "16:45",
    note: "Сваког дана",
  },
];

export default function Hero() {
  return (
    <>
      <SiteNav />

      <section
        id="pocetna"
        className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-[#2C0808] sm:min-h-[calc(100svh-5rem)]"
      >
        <Image
          src="/P1010068.webp"
          alt="Манастир Кувеждин, поглед на манастирски комплекс"
          title="Манастир Кувеждин на Фрушкој гори"
          fill
          preload={true}
          sizes="100vw"
          className="hero-photo object-cover"
        />
        {/* Darkening for legibility: stronger at the center and bottom */}
        <div className="absolute inset-0 bg-[#140404]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,4,4,0.55)_0%,rgba(20,4,4,0)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#140404]/85 to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 pt-10 pb-32 text-center md:pt-16 md:pb-48">
          <div className="mb-4 flex items-center gap-3 text-[#C9A84C] md:mb-6">
            <div className="h-px w-10 bg-current" />
            <RussianOrthodoxCross size={24} />
            <div className="h-px w-10 bg-current" />
          </div>

          <p className="font-nav mb-4 text-xs md:mb-5 tracking-[0.3em] text-[#C9A84C] uppercase sm:text-sm">
            Фрушка гора
          </p>

          <h1 className="text-[#F5EDD8] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            Манастир Кувеждин
          </h1>

          <div className="my-5 h-px w-full max-w-[260px] bg-[#C9A84C]/50 md:my-7" />

          <p className="max-w-2xl font-serif text-base leading-relaxed sm:text-lg text-[#F5EDD8]/95 md:text-xl md:leading-relaxed">
            Светиња посвећена Светом Сави, коју је 1520. године подигао свети
            благоверни кнез Стефан Штиљановић, кроз векове обнове, страдања и
            рушења остала је жива молитвена обитељ на Фрушкој гори.
          </p>

          <div className="mt-8 flex w-full md:mt-10 flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <ButtonAnchor
              href="#raspored"
              variant="primary"
              className="font-nav w-full text-[17px]! sm:w-auto sm:px-8!"
            >
              Распоред богослужења
            </ButtonAnchor>
            <ButtonAnchor
              href="#mapa"
              variant="secondary"
              className="font-nav w-full border-[#F5EDD8]/60! text-[17px]! text-[#F5EDD8]! hover:bg-[#F5EDD8]/10! sm:w-auto sm:px-8!"
            >
              Како доћи
            </ButtonAnchor>
          </div>
        </div>
      </section>

      {/* Quick info: overlaps the bottom of the hero */}
      <section aria-label="Најважније информације" className="relative z-10 px-4 sm:px-6">
        <div className="enter-late mx-auto -mt-28 grid max-w-5xl grid-cols-2 border border-[#C9A84C]/30 bg-[#FBF7EE] shadow-[0_20px_50px_-20px_rgba(44,8,8,0.45)] md:-mt-32 md:grid-cols-4">
          {/* Liturgy: one title over both times */}
          <div className="col-span-2 flex flex-col items-center px-4 pt-6 pb-6 text-center md:pt-8 md:pb-8">
            <p className="font-nav text-[11px] tracking-[0.18em] text-[#8D6A2B] uppercase sm:text-xs">
              Света Литургија
            </p>
            <div className="mt-2 grid w-full grid-cols-2">
              {liturgy.map((item, i) => (
                <div
                  key={item.value}
                  className={`flex flex-col items-center ${i === 1 ? "border-l border-[#6B1A1A]/10" : ""}`}
                >
                  <p className="font-serif text-3xl text-[#6B1A1A] md:text-4xl">{item.value}</p>
                  <p className="mt-2 text-xs leading-snug text-[#6B5C4C]">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
          {quickInfo.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col items-center border-t border-[#6B1A1A]/10 px-4 py-6 text-center md:border-t-0 md:border-l md:py-8 ${
                i === 1 ? "border-l" : ""
              }`}
            >
              <p className="font-nav text-[11px] tracking-[0.18em] text-[#8D6A2B] uppercase sm:text-xs">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-3xl text-[#6B1A1A] md:text-4xl">{item.value}</p>
              <p className="mt-2 text-xs leading-snug text-[#6B5C4C]">{item.note}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-4 max-w-5xl text-center text-sm text-[#6B5C4C]">
          Манастир је отворен од 6:00 до 20:00 · Групне посете уз најаву
        </p>
      </section>
    </>
  );
}
