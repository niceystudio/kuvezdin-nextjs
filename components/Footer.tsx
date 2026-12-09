import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#2C0808] border-t border-[#C9A84C]/20 py-8 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="flex justify-between items-start gap-8 flex-wrap mb-6">
          <div className="flex items-center gap-3 text-[#F5EDD8]">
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
              <p className="text-[10px] text-[#C9A84C] tracking-wider uppercase mt-1">Српска Православна Црква · Епархија Сремска</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { label: "О исповести", href: "/ispovest" },
              { label: "О псалтиру", href: "/psaltir" },
              { label: "О посту", href: "/post" },
              { label: "Историјат", href: "/istorijat" },
              { label: "Галерија", href: "/galerija" },
              { label: "Закон Божији", href: "/zakon-boziji" },
              { label: "Задужбинарство", href: "/zaduzbinarstvo" },
            ].map(({ label, href }) => (
              <a key={label} href={href} className="font-nav text-[15px] text-[#F5EDD8]/75 transition-colors hover:text-[#C9A84C] md:text-[17px]">{label}</a>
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
