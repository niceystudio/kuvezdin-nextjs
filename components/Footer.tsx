import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#2C0808] border-t border-[#C9A84C]/20 px-6 pt-8 pb-24 sm:pb-8">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-8 lg:flex-nowrap lg:items-center">
          <div className="flex shrink-0 items-center gap-3 text-[#F5EDD8]">
            <Image
              src="/kuvezdin-futer-znak.webp"
              alt="Знак Манастира Кувеждин"
              title="Манастир Кувеждин"
              width={229}
              height={200}
              loading="lazy"
              className="h-12 w-auto object-contain"
            />
            <div>
              <p className="text-lg font-serif">Манастир Кувеждин</p>
              <p className="mt-1 text-[10px] tracking-wider text-[#C9A84C] uppercase">
                Српска Православна Црква<span className="hidden sm:inline lg:hidden"> · </span>
                <span className="block sm:inline lg:block">Епархија Сремска</span>
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 lg:flex-nowrap lg:gap-x-5 xl:gap-x-6">
            {[
              { label: "О исповести", href: "/ispovest" },
              { label: "О псалтиру", href: "/psaltir" },
              { label: "О посту", href: "/post" },
              { label: "О молитви", href: "/molitva" },
              { label: "Историјат", href: "/istorijat" },
              { label: "Галерија", href: "/galerija" },
              { label: "Закон Божији", href: "/zakon-boziji" },
              { label: "Задужбинарство", href: "/zaduzbinarstvo" },
            ].map(({ label, href }) => (
              <a key={label} href={href} className="font-nav whitespace-nowrap text-[15px] text-[#F5EDD8]/75 transition-colors hover:text-[#C9A84C] md:text-[17px] lg:text-[15px] xl:text-[17px]">{label}</a>
            ))}
          </nav>
        </div>
        <div className="pt-4 border-t border-[#C9A84C]/10 text-center">
          <p className="text-xs tracking-wide text-[#F5EDD8]/40">Манастир Кувеждин · Сремска епархија СПЦ</p>
        </div>
      </div>
    </footer>
  );
}
