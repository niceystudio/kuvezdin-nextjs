import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Molitveno pravilo: koje molitve i kada čitati | Manastir Kuveždin",
  description:
    "Šta je lično molitveno pravilo, koje molitve i kada čitati u toku godine i kako se pripremiti za Sveto Pričešće. Pouke Svetog Ignjatija Brjančaninova i Svetog Teofana Zatvornika.",
  path: "/molitveno-pravilo",
  image: "hram-svetog-save.jpg",
  imageAlt: "Храм Светог Саве у манастиру Кувеждин",
});

const linkClass =
  "underline decoration-[#C9A84C] underline-offset-4 transition-colors hover:text-[#8D6A2B]";

const tokomGodine: { naslov: string; sadrzaj: React.ReactNode }[] = [
  {
    naslov: "Свето Писмо",
    sadrzaj: (
      <>
        <p>
          Јеванђеље, Дела апостолска и Посланице могу се читати{" "}
          <strong>сваки дан у току године</strong>.
        </p>
        <p>
          Свети оци саветују да се свакодневно прочита једна глава из Јеванђеља,
          о којој ћемо промишљати у току тог дана.
        </p>
      </>
    ),
  },
  {
    naslov: "Јутарње и вечерње молитве",
    sadrzaj: (
      <p>
        Налазе се у сваком православном молитвенику и могу се читати{" "}
        <strong>сваки дан у току године</strong>.
      </p>
    ),
  },
  {
    naslov: "Псалтир",
    sadrzaj: (
      <>
        <p>
          Псалтир у дому не би требало читати само у периоду од{" "}
          <strong>Великог четвртка</strong> до <strong>Томине недеље</strong>{" "}
          (прва недеља после Пасхе), када се он не чита ни у храмовима.
        </p>
        <p>
          Детаљније упутство о читању Псалтира видети на страници{" "}
          <a href="/psaltir" className={linkClass}>
            О псалтиру
          </a>
          .
        </p>
      </>
    ),
  },
  {
    naslov: "Акатист",
    sadrzaj: (
      <p>
        У <strong>последњој седмици Великог поста</strong>, у којој се сећамо
        страдања Господа нашег Исуса Христа за нас, боље је{" "}
        <strong>не читати акатисте</strong>, будући да они човеку буде радосна
        осећања. Акатист се иначе може читати одмах после јутарњег или
        вечерњег правила.
      </p>
    ),
  },
  {
    naslov: "Канон",
    sadrzaj: (
      <p>
        Канони се могу читати <strong>сваки дан у току године</strong>.
      </p>
    ),
  },
  {
    naslov: "Велике метаније (земни поклони)",
    sadrzaj: (
      <p>
        Не би требало савршавати их <strong>недељом</strong>, на{" "}
        <strong>велике црквене празнике</strong>, као ни у периоду од{" "}
        <strong>Великог четвртка</strong> до <strong>Педесетнице</strong>.
      </p>
    ),
  },
  {
    naslov: "Мале метаније (појасни поклони)",
    sadrzaj: (
      <p>
        Могу се савршавати <strong>сваки дан у току године</strong>.
      </p>
    ),
  },
];

const molitveUzPoklone = [
  {
    kome: "Молитва Господу - Исусова молитва",
    molitve: [
      "Господе Исусе Христе, Сине Божији, помилуј ме грешног",
      "Господе Исусе Христе, Сине Божији, помилуј ме",
    ],
    veznik: "или скраћено",
  },
  {
    kome: "Молитва Пресветој Богородици",
    molitve: ["Пресвета Богородице, спаси нас", "Богородице Дјево..."],
    veznik: "или",
  },
  {
    kome: "Анђелу чувару",
    molitve: ["Свети Анђеле, чувару мој, моли Бога за мене"],
    veznik: "",
  },
  {
    kome: "Светима",
    molitve: [
      "Сви свети, молите Бога за мене",
      "Свети оче Саво, моли Бога за мене",
    ],
    veznik: "или поједином светитељу, нпр.",
  },
];

const predPricesce: { naslov: string; sadrzaj: React.ReactNode }[] = [
  {
    naslov: "Вечерње правило",
    sadrzaj: (
      <>
        Уводне молитве, 50. псалам, <strong>покајни канон</strong>, молитве
        повечерја Пресветој Богородици и Господу нашем Исусу Христу.
      </>
    ),
  },
  {
    naslov: "Јутарње правило",
    sadrzaj: (
      <>
        Уводне молитве, три псалма (22, 23. и 115.), тропаре и{" "}
        <strong>12 молитава</strong>.
      </>
    ),
  },
  {
    naslov: "Молитве после Светог Причешћа",
    sadrzaj: (
      <>
        <strong>Пет благодарствених молитава</strong>, у којима се захваљујемо
        Спаситељу нашем Господу Исусу Христу што нас је удостојио да будемо
        причасници <strong>Пречистог Тела и Крви Његове</strong>.
      </>
    ),
  },
];

const cestaPitanja = [
  {
    pitanje: "Шта је Свето Писмо?",
    odgovor:
      "Свето Писмо је збирка књига које су, надахнути Духом Светим, написали пророци, апостоли и други свети људи. Дели се на Стари Завет, написан пре доласка Христовог, и Нови Завет, који чине четири Јеванђеља, Дела апостолска, Посланице и Откривење Јованово.",
  },
  {
    pitanje: "Шта су јутарње и вечерње молитве?",
    odgovor:
      "То су молитве које православни хришћанин чита ујутру, по устајању, и увече, пред спавање. Јутарњим молитвама благодаримо Богу за протеклу ноћ и тражимо благослов за дан који почиње, а вечерњим благодаримо за протекли дан, кајемо се за учињене грехе и молимо за миран сан. Налазе се у сваком православном молитвенику.",
  },
  {
    pitanje: "Шта је Псалтир?",
    odgovor:
      "Псалтир је старозаветна богослужбена књига која садржи 150 псалама светог пророка и цара Давида и представља једну од најважнијих молитвених књига у Православној цркви.",
  },
  {
    pitanje: "Шта је акатист?",
    odgovor:
      "Акатист (грчки: несједален) јесте молитва која се обавезно узноси стојећи. Садржи по 12 Икоса и Кондака (похвалних песама). Икос садржи до 12 поздрава који почињу речју „Радуј се“, а сваки Кондак се завршава узгласом „Алилуја“ (Хвалите Господа). Последња, 25. строфа чита се три пута.",
  },
  {
    pitanje: "Шта је канон?",
    odgovor:
      "Тако се назива молитвени текст састављен у част Празника или Светога, који се састоји од осам песама (пошто се друга пева само у посебним случајевима, обично у Великом посту). Свака песма се састоји од Ирмоса (прва строфа песме) и Тропара (којих обично има 4-5), пред којим се увек чита припев који одговара датом канону.",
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

function SectionHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="mt-12 mb-8 flex items-baseline gap-4">
      <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">{number}</span>
      <h2 className="font-serif text-3xl text-[#6B1A1A] md:text-4xl">{children}</h2>
    </div>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className="font-serif text-lg leading-8 text-[#6B1A1A] md:text-xl md:leading-9">{children}</p>;
}

function Pouka({
  autor,
  slika,
  children,
}: {
  autor: string;
  slika: { src: string; alt: string; width: number; height: number };
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-8 border-l-4 border-[#C9A84C] bg-[#FBF7EE] px-6 py-6 md:grid-cols-[220px_1fr] md:items-start md:px-8 md:py-8">
      <figure className="mx-auto w-full max-w-[220px]">
        <div className="border border-[#C9A84C]/40 bg-[#FAF7F2] p-2">
          <Image {...slika} alt={slika.alt} sizes="220px" className="h-auto w-full" />
        </div>
        <figcaption className="mt-3 text-center text-xs tracking-wider text-[#8D6A2B] uppercase">
          {autor}
        </figcaption>
      </figure>
      <blockquote className="space-y-4 font-serif text-lg leading-8 text-[#6B1A1A] md:text-xl md:leading-9">
        {children}
      </blockquote>
    </div>
  );
}

export default function MolitvenoPraviloPage() {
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
            Духовни савети
          </p>
          <h1 className="font-serif text-[#F5EDD8]">Молитвено правило</h1>
        </div>
      </section>

      <main className="container mx-auto max-w-5xl px-6 py-16">
        <section className="border-b border-[#6B1A1A]/15 pb-16" id="o-pravilu">
          <SectionHeading number="I">О молитвеном правилу</SectionHeading>

          <div className="space-y-6">
            <p className="font-serif text-xl leading-9 text-[#6B1A1A] md:text-2xl md:leading-10">
              Лично молитвено правило подразумева читање јутарњих и вечерњих
              молитава, Светог Писма, Псалтира, акатиста, канона, молитве
              Исусове и друго,{" "}
              <strong>по благослову духовника и по снази онога који се моли.</strong>
            </p>

            <blockquote className="border border-[#C9A84C]/40 bg-[#FBF7EE] px-6 py-8 text-center font-serif text-xl leading-9 text-[#6B1A1A] md:px-12 md:text-2xl md:leading-10">
              <p>
                <strong>
                  <em>
                    Уђи у клијет своју, и затворивши врата своја, помоли се Оцу
                    своме који је у тајности; и Отац твој који види тајно,
                    узвратиће теби јавно.
                  </em>
                </strong>{" "}
                <span className="whitespace-nowrap text-lg md:text-xl">(Мт. 6, 6)</span>
              </p>
            </blockquote>

            <Paragraph>Ето Божије уредбе о самотној молитви у келији.</Paragraph>
            <Paragraph>
              Господ је заповедио да се молимо у самовању, а и сам је, каже
              Јеванђеље, током свог странствовања на земљи често пребивао у
              молитви. Он није имао где главу да приклони - зато су тихи врхови
              гора и сеновити вртови замењивали тиху, спокојну келију.
            </Paragraph>
            <Paragraph>
              Циљ правила је да достави души оне мисли и осећања која јој
              недостају, и то правилне, свете, поуздано богоугодне мисли и
              осећања. Таквим мислима и осећањима испуњене су благодатне молитве
              светих отаца.
            </Paragraph>
            <Paragraph>
              Разборито изабрано молитвено правило, саобразно снагама и начину
              живота, представља велику помоћ ономе ко се бори за своје спасење.
              Вршење правила у одређено време прелази у навику, у неопходну
              природну потребу.
            </Paragraph>
            <Paragraph>
              Када изабереш за себе молитвено правило које је сразмерно твојим
              снагама и потребама твоје душе, настој да га ревносно и редовно
              извршаваш, и знај да је то неопходно да би одржао моралне снаге
              своје душе, као што је неопходно да сваког дана у одређено време
              узимаш довољну количину здраве хране да би одржао телесне снаге.
            </Paragraph>
            <p className="font-serif text-base leading-7 text-[#8D6A2B] italic md:text-lg">
              Слово о келијном молитвеном правилу - Св. Игњатије Брјанчанинов,
              Аскетски огледи
            </p>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="tokom-godine">
          <SectionHeading number="II">
            Које молитве и када у току године читати
          </SectionHeading>

          <div className="border-t border-[#6B1A1A]/15">
            {tokomGodine.map(({ naslov, sadrzaj }) => (
              <div
                key={naslov}
                className="grid gap-2 border-b border-[#6B1A1A]/15 py-6 md:grid-cols-[260px_1fr] md:gap-8"
              >
                <h3 className="font-serif text-xl text-[#6B1A1A]">{naslov}</h3>
                <div className="space-y-3 font-serif text-lg leading-8 text-[#6B1A1A]">
                  {sadrzaj}
                </div>
              </div>
            ))}
          </div>

          <h3 className="mt-12 mb-6 font-serif text-2xl text-[#6B1A1A] md:text-3xl">
            Земне и појасне поклоне можемо вршити уз:
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {molitveUzPoklone.map(({ kome, molitve, veznik }) => (
              <div key={kome} className="border border-[#6B1A1A]/10 bg-[#FBF7EE] px-6 py-5">
                <h4 className="mb-3 font-serif text-lg text-[#8D6A2B]">{kome}</h4>
                {molitve.map((molitva, index) => (
                  <div key={molitva} className="font-serif text-[#6B1A1A]">
                    {index > 0 && <p className="my-2 text-base">{veznik}</p>}
                    <p className="text-xl leading-8 font-semibold italic">{molitva}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="pred-pricesce">
          <SectionHeading number="III">
            Молитвено правило пред Свето Причешће
          </SectionHeading>

          <div className="space-y-8">
            <Paragraph>
              <strong>
                Чита се сваки пут када приступамо причешћу Телом и Крвљу
                Христовом
              </strong>{" "}
              и састоји се из следећих молитава:
            </Paragraph>

            <div className="grid gap-4 md:grid-cols-3">
              {predPricesce.map(({ naslov, sadrzaj }) => (
                <div
                  key={naslov}
                  className="border border-t-2 border-[#6B1A1A]/10 border-t-[#C9A84C] bg-[#FBF7EE] px-6 py-6"
                >
                  <h3 className="mb-3 font-serif text-xl text-[#6B1A1A]">{naslov}</h3>
                  <p className="font-serif text-lg leading-8 text-[#6B1A1A]">{sadrzaj}</p>
                </div>
              ))}
            </div>

            <Pouka
              autor="Св. Игњатије Брјанчанинов"
              slika={{
                src: "/molitveno-pravilo/sveti-ignjatije-brjancaninov.webp",
                alt: "Портрет Светог Игњатија Брјанчанинова са напрсним крстом и књигом у руци",
                width: 640,
                height: 800,
              }}
            >
              <p>
                Како су узвишене и дубоке молитве пред Свето Причешће! Какву
                дивну припрему пружају ономе ко приступа светим Христовим
                тајнама! Оне поспремају и украшавају дом душе дивним помислима и
                осећањима, толико благоугодним Господу. Величанствено је у тим
                молитвама изражена и објашњена највећа хришћанска тајна;
                супротно тој висини, живо и верно су набројани сви човекови
                недостаци, показане су његова немоћ и недостојност. Из тих
                молитава сија, као сунце с неба, недостижна Божија доброта, због
                које је Он благоволео да се и поред човекове ништавности чврсто
                сједини са човеком.
              </p>
            </Pouka>

            <Pouka
              autor="Свети Теофан Затворник"
              slika={{
                src: "/molitveno-pravilo/sveti-teofan-zatvornik.webp",
                alt: "Портрет Светог Теофана Затворника са панагијом",
                width: 574,
                height: 718,
              }}
            >
              <p>
                Молитвено правило треба да имамо због наше слабости, како бисмо,
                с једне стране, избегли лењост, а са друге, да бисмо дали меру
                ревности.{" "}
                <strong>
                  И највећи молитвеници имали су молитвено правило и држали су
                  га се.
                </strong>
              </p>
              <p>
                <strong>
                  Ми заправо уопште не знамо како бисмо се помолили без
                  прописаних молитава. Када њих не би било, сасвим бисмо остали
                  без молитве.
                </strong>
              </p>
            </Pouka>
          </div>
        </section>

        <section className="pb-4" id="cesta-pitanja">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
            }}
          />

          <SectionHeading number="IV">Честа питања и одговори</SectionHeading>

          <div className="border-t border-[#6B1A1A]/15">
            {cestaPitanja.map(({ pitanje, odgovor }) => (
              <details key={pitanje} className="group border-b border-[#6B1A1A]/15">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-xl leading-[1.6] text-[#6B1A1A] [&::-webkit-details-marker]:hidden">
                  <span>{pitanje}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl leading-none text-[#C9A84C] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pr-8 pb-5 font-serif text-lg leading-8 text-[#6B1A1A]">
                  {odgovor}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
