import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import PdfDownloadButton from "@/components/PdfDownloadButton";
import { ButtonAnchor } from "@/components/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kako se čita Psaltir: uputstvo i pitanja | Manastir Kuveždin",
  description:
    "Uputstvo za čitanje Psaltira, molitvena praksa i čitanje za zdravlje i pokoj. Stranica manastira Kuveždin sa praktičnim smernicama.",
  path: "/psaltir",
  image: "hram-svetog-save.jpg",
  imageAlt: "Храм Светог Саве у манастиру Кувеждин",
});

const uvodniCitat = [
  "Ако желиш да се кајеш и исповедаш, или те је снашла нека патња и искушења, уколико те прогоне,",
  "или су туга и немир овладали тобом, или нешто слично трпиш, уколико тежиш ка врлини и напретку у",
  "њој, а видиш да ти враг смета, желиш ли да хвалиш, прослављаш Господа и да Му благодариш -",
  "у Божанственим псалмима наћи ћеш упутства за све то.",
] as const;

const sadrzaj = [
  {
    type: "pasus",
    text: 'Псалтир се састоји од 20 катизми (глава), а свака од њих подељена је на три дела (славе). Када читамо псалме и дођемо до речи "Слава" тада изговарамо следеће речи:',
  },
  {
    type: "istaknuto",
    text: "Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин. Алилуја, алилуја, алилуја слава Теби Боже (3x). Господе помилуј (3x)",
  },
  {
    type: "pasus",
    text: "И затим можемо својим речима изговорити молитву за здравље својих ближњих или своје здравље.",
  },
  {
    type: "oznaka",
    text: "На пример:",
  },
  {
    type: "istaknuto",
    text: "Помени Господе слугу Твог (име) и подај му здравље и спасење.",
  },
  {
    type: "oznaka",
    text: "Или:",
  },
  {
    type: "istaknuto",
    text: "Помени Господе кћер моју (име) и подај јој успех у учењу и слогу у браку.",
  },
  {
    type: "oznaka",
    text: "А за упокојене сроднике:",
  },
  {
    type: "istaknuto",
    text: "Упокој Господе душу уснулог слуге Твог (име) и даруј му Царство небеско.",
  },
  {
    type: "pasus",
    text: "И ако постоји нека духовна потреба или молба, на овом месту можемо је изговарати, одабравши сами прикладне речи.",
  },
  {
    type: "oznaka",
    text: "На пример:",
  },
  {
    type: "istaknuto",
    text: "Господе помози ми да престанем да пушим дуван.",
  },
  {
    type: "pasus",
    text: "Затим, када поменемо све оне које желимо, говоримо:",
  },
  {
    type: "istaknuto",
    text: "Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин.",
  },
  {
    type: "pasus",
    text: 'И затим настављамо да читамо псалтир до следеће "Славе" где поново можемо поменути имена која желимо.',
  },
  {
    type: "pasus",
    text: "Постоји благочестива пракса читања псалтира према којој се на пример, на првој слави молимо за здравље наших ближњих, на другој за своје здравље и спасење, а на трећој за упокојење душа наших православних сродника.",
  },
  {
    type: "pasus",
    text: "Приликом читања псалтира у свом дому, добро је имати упаљену свећу или кандило.",
  },
  {
    type: "serafim",
    text: "Преподобни Серафим Саровски саветује да се псалми читају наглас или шапатом, да би и ум и уши пазили на изговорене речи. Приликом читања може се седети.",
  },
  {
    type: "naslov",
    text: "Када се не чита псалтир",
  },
  {
    type: "pasus",
    text: "Једини период у току године када се не практикује читање псалтира је период од Великог Четвртка Страсне седмице до Томине недеље (Антипасхе), када се псалтир не чита ни у храмовима.",
  },
] as const;

const zaNovoupokojene = [
  'По благочестивом обичају, за православног новоупокојеног хришћанина, чита се цео псалтир за један дан, од момента констатације смрти до сахране, а име упокојеног се помиње на свим "славама". У манастирима постоји пракса непрекидног читања псалтира у истом том периоду.',
  "Сматра се да речи псалама помажу души новоупокојеног на путу ка Суду Божијем, да је укрепљују и теше. Управо из тог разлога псалтир за упокојеног се чита постојано у току 40 дана после упокојења, будући да душа упокојеног у том периоду пролази митарства и у четрдесети дан над њом се окончава Суд Божији.",
] as const;

const cestaPitanja = [
  {
    pitanje: "Шта је Псалтир?",
    odgovor:
      "Псалтир је старозаветна богослужбена књига која садржи 150 псалама светог пророка и цара Давида и представља једну од најважнијих молитвених књига у Православној цркви.",
  },
  {
    pitanje: "Како се правилно чита Псалтир и шта се изговара на „Слави“?",
    odgovor:
      "Псалтир се састоји од 20 катизми, а свака катизма је подељена на три дела (славе). Када се током читања дође до речи „Слава“, изговара се: „Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин. Алилуја, алилуја, алилуја слава Теби Боже (3x). Господе помилуј (3x)“. Након тога се својим речима изговара молитва за здравље ближњих, своје здравље, упокојене сроднике или неку духовну потребу, па се поново каже „Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин“ и наставља читање.",
  },
  {
    pitanje:
      "Како се чита Псалтир код куће (наглас или у себи, седећи или стојећи)?",
    odgovor:
      "Приликом читања Псалтира у свом дому добро је имати упаљену свећу или кандило. Преподобни Серафим Саровски саветује да се псалми читају наглас или шапатом, како би и ум и уши пазили на изговорене речи, а приликом читања може се седети.",
  },
  {
    pitanje: "За кога се молимо на првој, другој и трећој Слави?",
    odgovor:
      "Према благочестивој пракси читања Псалтира, на првој слави се молимо за здравље својих ближњих, на другој за своје здравље и спасење, а на трећој за упокојење душа наших православних сродника. Поред тога, на овом месту можемо својим речима изговорити и било коју другу духовну потребу или молбу.",
  },
  {
    pitanje: "Када се не чита Псалтир?",
    odgovor:
      "Једини период у току године када се не практикује читање Псалтира јесте период од Великог Четвртка Страсне седмице до Томине недеље (Антипасхе), када се Псалтир не чита ни у храмовима.",
  },
  {
    pitanje: "Шта ако не разумемо смисао псалама док читамо?",
    odgovor:
      "Не треба се бринути и узнемиравати уколико смисао псалама није јасан. Светитељ Варсануфије Оптински о томе говори овако: „Ти не разумеш али бесови разумеју и беже“.",
  },
  {
    pitanje: "Како се чита Псалтир за новоупокојене и зашто 40 дана?",
    odgovor:
      "По благочестивом обичају, за православног новоупокојеног хришћанина чита се цео Псалтир за један дан, од момента констатације смрти до сахране, а име упокојеног се помиње на свим „славама“ (у манастирима постоји пракса непрекидног читања у том периоду). Након упокојења, Псалтир се чита постојано 40 дана, јер речи псалама укрепљују и теше душу док пролази митарства, све до четрдесетог дана када се над њом окончава Суд Божији.",
  },
] as const;

// Generated from the same array as the visible FAQ, so the texts always match.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: cestaPitanja.map(({ pitanje, odgovor }) => ({
    "@type": "Question",
    name: pitanje,
    acceptedAnswer: {
      "@type": "Answer",
      text: odgovor,
    },
  })),
};

function Portret({
  src,
  alt,
  width,
  height,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full border border-[#C9A84C]/40 bg-[#FBF7EE] p-2 ${className}`}>
      <Image src={src} alt={alt} width={width} height={height} sizes="220px" className="h-auto w-full" />
    </div>
  );
}

export default function PsaltirPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <SiteNav />

      <section className="relative overflow-hidden bg-[#2C0808]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "url(/ornament-2.svg)",
            backgroundRepeat: "repeat-x",
            backgroundSize: "auto 100%",
            backgroundPosition: "center",
          }}
        />
        <div className="container relative mx-auto flex min-h-[320px] flex-col items-center justify-center px-6 py-16 text-center md:py-20">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <RussianOrthodoxCross size={24} />
            <div className="h-px w-8 bg-[#C9A84C]" />
          </div>
          <p className="mb-4 text-[10px] tracking-[0.25em] text-[#C9A84C] uppercase">
            О Псалтиру
          </p>
          <h1 className="font-serif text-[#F5EDD8]">
            Упутство за читање псалтира
          </h1>
        </div>
      </section>

      <main className="container mx-auto max-w-[800px] px-6 py-16">
        <section className="border-b border-[#6B1A1A]/15 pb-16">
          <blockquote className="mx-auto max-w-4xl border border-[#6B1A1A]/10 bg-[#FBF7EE] px-6 py-8 text-center md:px-10 md:py-10">
            <div className="mb-6 flex items-center justify-center gap-3 text-[#C9A84C]">
              <div className="h-px w-10 bg-current/50" />
              <span
                aria-hidden="true"
                className="font-serif text-4xl leading-none text-[#C9A84C]/70"
              >
                "
              </span>
              <div className="h-px w-10 bg-current/50" />
            </div>
            <div className="mx-auto max-w-[30ch] font-serif text-[1.3rem] leading-[2.35rem] text-[#6B1A1A] text-pretty md:max-w-[34ch] md:text-[1.75rem] md:leading-[3.1rem]">
              <p>{uvodniCitat.join(" ")}</p>
            </div>
            <Portret
              src="/psaltir/sveti-atanasije-veliki.webp"
              alt="Икона Светог Атанасија Великог са свитком у рукама"
              width={600}
              height={793}
              className="mt-8 max-w-[220px]"
            />
            <div className="mt-5 flex items-center justify-center gap-3">
              <div className="h-px w-8 bg-[#C9A84C]/40" />
              <p className="text-sm tracking-[0.18em] text-[#8D6A2B] uppercase">
              свети Атанасије Велики
            </p>
              <div className="h-px w-8 bg-[#C9A84C]/40" />
            </div>
          </blockquote>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="osnovno">
          <div className="mt-12 mb-8 flex items-baseline gap-4">
            <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">
              I
            </span>
            <h2 className="font-serif text-4xl text-[#6B1A1A]">
              Основно о читању Псалтира
            </h2>
          </div>

          <div className="space-y-5">
            {sadrzaj.map((item, index) => {
              if (item.type === "istaknuto") {
                const highlightedBackground =
                  item.text ===
                    "Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин. Алилуја, алилуја, алилуја слава Теби Боже (3x). Господе помилуј (3x)" ||
                  item.text ===
                    "Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин.";

                return (
                  <div
                    key={index}
                    className={`border border-[#6B1A1A]/10 px-6 py-5 font-serif text-xl leading-9 text-[#6B1A1A] ${
                      highlightedBackground ? "bg-[#F5EAD6]" : "bg-[#FBF7EE]"
                    }`}
                  >
                    {item.text}
                  </div>
                );
              }

              if (item.type === "serafim") {
                return (
                  <div
                    key={index}
                    className="grid gap-6 py-3 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-8"
                  >
                    <Portret
                      src="/psaltir/sveti-serafim-sarovski.webp"
                      alt="Икона Преподобног Серафима Саровског са бројаницом"
                      width={480}
                      height={600}
                      className="max-w-[180px]"
                    />
                    <p className="text-lg md:text-xl leading-relaxed text-[#6B1A1A]">
                      {item.text}
                    </p>
                  </div>
                );
              }

              if (item.type === "naslov") {
                return (
                  <h2
                    key={index}
                    className="pt-6 font-serif text-2xl text-[#6B1A1A] md:text-3xl"
                  >
                    {item.text}
                  </h2>
                );
              }

              if (item.type === "oznaka") {
                return (
                  <p
                    key={index}
                    className="pt-2 text-[10px] tracking-wider text-[#6B5C4C] uppercase"
                  >
                    {item.text}
                  </p>
                );
              }

              return (
                <p key={index} className="text-lg md:text-xl leading-relaxed text-[#6B1A1A]">
                  {item.text}
                </p>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 border-l-4 border-[#C9A84C] bg-[#FBF7EE] px-6 py-6 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-8">
            <Portret
              src="/psaltir/sveti-varsanufije-optinski.webp"
              alt="Фотографија Светог Варсануфија Оптинског"
              width={480}
              height={600}
              className="max-w-[180px]"
            />
            <blockquote className="text-lg md:text-xl leading-relaxed text-[#6B1A1A] italic">
              Не треба се бринути и узнемиравати уколико смисао псалама није
              јасан. Светитељ Варсануфије Оптински о томе говори овако:{" "}
              &quot;Ти не разумеш али бесови разумеју и беже&quot;.
            </blockquote>
          </div>
        </section>

        <section className="pb-16" id="novoupokojeni">
          <div className="mt-12 mb-8 flex items-baseline gap-4">
            <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">
              II
            </span>
            <h2 className="font-serif text-4xl text-[#6B1A1A]">
              Како читати Псалтир за новоупокојене?
            </h2>
          </div>

          <div className="space-y-5">
            {zaNovoupokojene.map((paragraph) => (
              <p key={paragraph} className="text-lg md:text-xl leading-relaxed text-[#6B1A1A]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 bg-[#2C0808] p-8 text-center md:p-10">
            <div className="mb-4 flex items-center justify-center gap-3">
              <div className="h-px w-10 bg-[#C9A84C]/60" />
              <RussianOrthodoxCross size={20} />
              <div className="h-px w-10 bg-[#C9A84C]/60" />
            </div>
            <p className="mb-6 font-serif text-xl text-[#F5EDD8] italic">
              Упутство за читање псалтира доступно је и у PDF формату.
            </p>
            <ButtonAnchor
              href="/preuzimanja/uputstvo-za-citanje-psaltira.pdf"
              download
              variant="primary"
              className="px-8"
            >
              Преузми PDF
            </ButtonAnchor>
          </div>
        </section>

        <section
          className="border-t border-[#6B1A1A]/15 pb-4"
          id="cesta-pitanja"
          aria-labelledby="cesta-pitanja-naslov"
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
            }}
          />

          <div className="mt-12 mb-6 flex items-baseline gap-4">
            <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">
              III
            </span>
            <h2
              id="cesta-pitanja-naslov"
              className="font-serif text-3xl text-[#6B1A1A] md:text-4xl"
            >
              Честа питања и одговори
            </h2>
          </div>

          <div className="border-t border-[#6B1A1A]/15">
            {cestaPitanja.map(({ pitanje, odgovor }) => (
              <details
                key={pitanje}
                className="group border-b border-[#6B1A1A]/15"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-lg leading-[1.6] text-[#6B1A1A] [&::-webkit-details-marker]:hidden">
                  <span>{pitanje}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl leading-none text-[#C9A84C] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-lg md:text-xl leading-[1.6] text-[#6B1A1A]">
                  {odgovor}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <PdfDownloadButton
        href="/preuzimanja/uputstvo-za-citanje-psaltira.pdf"
        label="Преузми"
        title="Упутство за читање псалтира"
      />

      <ScrollToTop />
    </div>
  );
}
