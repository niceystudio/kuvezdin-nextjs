import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";

const siteUrl = "https://manastirkuvezdin.rs";
const pageUrl = `${siteUrl}/jeleosvecenje`;
const title = "Jeleosvećenje (sveštanje masla) | Manastir Kuveždin";
const description =
  "Šta je Sveta Tajna Jeleosvećenja (sveštanje masla), kome je namenjena i kako se koristi osvećeno ulje. U manastiru Kuveždin radnim danima u 9:30.";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/jeleosvecenje",
  },
  openGraph: {
    title,
    description,
    url: "/jeleosvecenje",
    siteName: "Manastir Kuveždin",
    locale: "sr_RS",
    type: "article",
    images: [
      {
        url: "/jeleosvecenje/jeleosvecenje-og.jpg",
        width: 1200,
        height: 630,
        alt: "Свештеник помазује руке вернику освећеним уљем",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/jeleosvecenje/jeleosvecenje-og.jpg"],
  },
};

const koraci = [
  "Освећеном брашну додати један килограм брашна (уколико је освећена мала количина брашна).",
  "Умесити га са свежом водом, додајући мало освећене водице (Богојављенске или друге) и мало освећеног уља, и направити погачу.",
  "Погачу испећи и исећи на комадиће, сличне нафори, и оставити дуже времена да се добро осуше (или осушити у рерни на ниској температури).",
  "Осушене комадиће ставити у папирну кесу.",
  "Следећих, препоручљиво 40 дана, уз појачану молитву, узимати свако јутро после јутарње молитве (и нафоре, ако има) по један комадић на празан стомак, затим који гутљај освештане водице (ако има), па тек онда узети уобичајени доручак или друго (чак и лекове).",
] as const;

const napomenaOLecenju =
  "Јелеосвећење не замењује лечење. Лекове узимајте онако како је лекар прописао.";

const neSluziSe = [
  "Недељом и празницима",
  "У периоду од Божића до Светог Јована",
  "У првој седмици Великог поста",
  "У периоду од Великог четвртка до понедељка после Томине недеље",
] as const;

const cestaPitanja = [
  {
    pitanje: "Шта је јелеосвећење?",
    odgovor:
      "Јелеосвећење је Света Тајна у којој се на болесника, уз помазивања његовог тела јелејем (освећеним уљем), призива благодат Божија која исцељује душевне и телесне немоћи.",
  },
  {
    pitanje: "Када се служи јелеосвећење у манастиру Кувеждин?",
    odgovor:
      "Радним данима у 9:30, у току целе године, осим од Божића до Светог Јована, у првој седмици Великог поста и од Великог четвртка до понедељка после Томине недеље. Недељом и празницима се не служи.",
  },
  {
    pitanje: "Ко може да присуствује јелеосвећењу у манастиру Кувеждин?",
    odgovor:
      "Православно крштене особе са крстом око врата, које посте сва четири поста у току године, као и среду и петак. Они који не посте могу присуствовати, али ће бити помазивани тек после 40 дана поста у складу са календаром СПЦ.",
  },
  {
    pitanje: "Да ли су јелеосвећење и свештање масла исто?",
    odgovor:
      "Да. Света Тајна Јелеосвећења позната је у нашем народу под именом свештање масла.",
  },
  {
    pitanje: "Где се јелеосвећење помиње у Светом Писму?",
    odgovor:
      "У Јеванђељу по Марку (6, 13) апостоли исцељују болне мажући их јелејем, а апостол Јаков (5, 14-15) упућује болесника да дозове презвитере црквене, који ће се молити над њим и помазати га уљем у име Господње.",
  },
  {
    pitanje: "Да ли је пре јелеосвећења потребна исповест?",
    odgovor:
      "Да. Болесник који хоће да му се сврши ова Тајна треба прво да се исповеди, да принесе искрено покајање за учињене грехе и обећа да их, колико је могуће људској слабости, више неће чинити.",
  },
  {
    pitanje: "Да ли се после јелеосвећења треба причестити?",
    odgovor: "После ове Тајне добро је да се болесник и причести.",
  },
  {
    pitanje: "Зашто се болесник помазује седам пута?",
    odgovor:
      "Број седам изабран је у знак седам дарова Духа Светога. Чин се састоји од седам читања из Апостола, седам читања из Јеванђеља, седам молитава и исто толико помазивања.",
  },
  {
    pitanje: "Зашто се помазује баш уљем?",
    odgovor:
      "Свети владика Николај објашњава да је тако заповеђено, да бисмо показали послушност и веру. Јелеј је сам по себи немоћан, али кроз њега Господ даје благодат Духа Светога.",
  },
  {
    pitanje: "Како се користе освећено уље и брашно?",
    odgovor:
      "Од освећеног брашна, воде, мало освећене водице и мало освећеног уља умеси се и испече погача, исече на комадиће и осуши. Препоручљиво је 40 дана, после јутарње молитве, узимати по један комадић на празан стомак. Остатак уља може се у неколико капи додати јелу или се њиме може помазати оболели део тела.",
  },
  {
    pitanje: "Да ли јелеосвећење замењује лечење и лекове?",
    odgovor: `Не. ${napomenaOLecenju}`,
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: "Света Тајна Јелеосвећења (свештање масла)",
      description,
      inLanguage: "sr",
      mainEntityOfPage: pageUrl,
      datePublished: "2026-12-22",
      dateModified: "2026-12-22",
      image: [
        `${siteUrl}/jeleosvecenje/jeleosvecenje-og.jpg`,
        `${siteUrl}/jeleosvecenje/jelej-i-sedam-sveca.webp`,
      ],
      author: { "@type": "Organization", name: "Манастир Кувеждин", url: siteUrl },
      publisher: {
        "@type": "Organization",
        name: "Манастир Кувеждин",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/kuvezdin-grb-ikonica.png`,
        },
      },
      about: {
        "@type": "Thing",
        name: "Јелеосвећење",
        alternateName: ["Свештање масла", "Jeleosvećenje", "Sveštanje masla"],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Почетна", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "О јелеосвећењу", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#cesta-pitanja`,
      inLanguage: "sr",
      mainEntity: cestaPitanja.map(({ pitanje, odgovor }) => ({
        "@type": "Question",
        name: pitanje,
        acceptedAnswer: { "@type": "Answer", text: odgovor },
      })),
    },
  ],
};

const linkClass =
  "underline decoration-[#C9A84C] underline-offset-4 transition-colors hover:text-[#8D6A2B]";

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

function Fotografija({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="border border-[#C9A84C]/40 bg-[#FBF7EE] p-2 md:p-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 976px, 100vw"
        className="h-auto w-full"
      />
    </figure>
  );
}

function Portret({
  src,
  alt,
  width,
  height,
  natpis,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  natpis: string;
}) {
  return (
    <figure className="mx-auto w-full max-w-[240px]">
      <div className="border border-[#C9A84C]/40 bg-[#FBF7EE] p-2">
        <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-center text-[10px] tracking-wider text-[#8D6A2B] uppercase">
        {natpis}
      </figcaption>
    </figure>
  );
}

export default function JeleosvecenjePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
            Молитва за здравље
          </p>
          <h1 className="font-serif text-[#F5EDD8] max-sm:text-[2.6rem] max-sm:leading-tight">
            Света Тајна Јелеосвећења
          </h1>
          <p className="mt-4 text-sm tracking-[0.18em] text-[#C9A84C]/80 uppercase">
            Свештање масла
          </p>
        </div>
      </section>

      <main className="container mx-auto max-w-5xl px-6 py-16">
        <section className="border-b border-[#6B1A1A]/15 pb-16" id="sta-je-jeleosvecenje">
          <figure className="mx-auto max-w-4xl border border-[#6B1A1A]/10 bg-[#FBF7EE] px-6 py-8 text-center md:px-10 md:py-10">
            <blockquote className="font-serif text-xl leading-9 text-[#6B1A1A] italic text-pretty md:text-2xl md:leading-10">
              „Болује ли ко међу вама? Нека дозове презвитере црквене и нека се
              моле над њим, помазавши га уљем у име Господње. И молитва вере ће
              спасти болесника и подигнуће га Господ; и ако је грех учинио,
              опростиће му се.“
            </blockquote>
            <figcaption className="mt-5 text-sm text-[#6B5C4C]">Јак. 5, 14-15</figcaption>
          </figure>

          <SectionHeading number="I">Шта је јелеосвећење?</SectionHeading>
          <div className="space-y-6">
            <p className="font-serif text-xl leading-9 text-[#6B1A1A] md:text-2xl md:leading-10">
              <strong>Јелеосвећење</strong> је Света Тајна у којој се на
              болесника, уз помазивања његовог тела јелејем (освећеним уљем),
              призива благодат Божија која исцељује душевне и телесне немоћи.
            </p>
            <Paragraph>
              Ова Света Тајна позната је у нашем народу под именом{" "}
              <strong>свештање масла</strong>.
            </Paragraph>
            <Paragraph>
              Тајна ова установљена је још од самих Апостола, или, шта више, од
              самог Спаситеља, које се види из тога, што су Његови ученици, када
              их је послао два и два да проповедају, исцељивали болне,{" "}
              <em>мажући их јелејем</em> (Мк. 6, 13).
            </Paragraph>
            <Fotografija
              src="/jeleosvecenje/jelej-i-sedam-sveca.webp"
              alt="Сто припремљен за јелеосвећење: седам упаљених свећа, посуда са јелејем и помазаница"
              width={1065}
              height={699}
            />
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="ispovest-pre-jeleosvecenja">
          <SectionHeading number="II">Без покајања нема исцељења</SectionHeading>
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-[#6B1A1A]">Узрок и последица</h3>
            <Paragraph>
              Свака слабост долази од греха. Дакле да би се последица греха,
              слабост, отклонила, треба прво отклонити узрок слабости, грех.
            </Paragraph>
            <Paragraph>
              Зато, болесник, који хоће да му се сврши ова Тајна, треба прво да
              се{" "}
              <a href="/ispovest" className={linkClass}>
                исповеди
              </a>
              . Да принесе искрено покајање за учињене грехе, и обећа да више,
              колико је могуће људској слабости, неће грешити, па тек онда да му
              се ова Тајна сврши, после које је добро и да се причести.
            </Paragraph>
            <Paragraph>
              Истина да Апостол Јаков вели:{" "}
              <em>и ако је грех учинио, опростиће му се</em>, али одмах за тим
              додаје:{" "}
              <em>
                исповедајте пак једни другима сагрешења, и молите се Богу један
                за другога, да оздравите
              </em>{" "}
              (Јак. 5, 16). Којим поставља, да је ради оздрављења главни услов
              исповедање греха, па тек онда молитва.
            </Paragraph>
            <p className="border-l-4 border-[#C9A84C] pl-4 text-base text-[#6B5C4C] md:text-lg">
              Извор текста о смислу јелеосвећења и покајању: „Обредословље“,
              Манастир Раваница, 1895. год.
            </p>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="sedam-pomazivanja">
          <SectionHeading number="III">Седам помазивања</SectionHeading>
          <div className="space-y-6">
            <Paragraph>
              Сам чин се састоји од седам читања из Апостола, седам читања из
              Јеванђеља, седам молитава и исто толико помазивања. Број седам
              изабран је у знак седам дарова Духа Светога, по примеру седам
              молитава пророка Илије којима је закључао небо, и седам погружења
              Немана Сиријанца у Јордану, након што се очистио од губе.
            </Paragraph>
            <Fotografija
              src="/jeleosvecenje/pomazivanje-ruku-jelejem.webp"
              alt="Свештеник помазује дланове вернику освећеним уљем на јелеосвећењу"
              width={1400}
              height={736}
            />
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="u-manastiru-kuvezdin">
          <SectionHeading number="IV">Јелеосвећење у манастиру Кувеждин</SectionHeading>
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-[#6B1A1A]/10 border-t-4 border-t-[#6B1A1A] bg-[#FBF7EE] p-6">
                <h3 className="mb-3 font-serif text-xl text-[#6B1A1A]">Када се служи</h3>
                <p className="font-serif text-4xl text-[#6B1A1A]">9:30</p>
                <p className="mt-1 text-[#6B5C4C]">Радним данима, у току целе године</p>
              </div>
              <div className="border border-[#6B1A1A]/10 border-t-4 border-t-[#C9A84C] bg-[#FBF7EE] p-6">
                <h3 className="mb-3 font-serif text-xl text-[#6B1A1A]">Када се не служи</h3>
                <ul className="space-y-2 font-serif text-lg leading-7 text-[#6B1A1A]">
                  {neSluziSe.map((period) => (
                    <li
                      key={period}
                      className="relative border-b border-[#6B1A1A]/8 pb-2 pl-6 last:border-b-0 last:pb-0"
                    >
                      <span aria-hidden="true" className="absolute top-0 left-0 text-[7px] text-[#C9A84C]">✦</span>
                      {period}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Paragraph>
              Јелеосвећењу могу да присуствују православно крштене особе са
              крстом око врата, које посте сва четири поста у току године, као и
              среду и петак. Они који не посте могу присуствовати, али ће бити
              помазивани тек после 40 дана поста у складу са календаром СПЦ.
            </Paragraph>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="vladika-nikolaj">
          <SectionHeading number="V">Из беседе Светог владике Николаја</SectionHeading>
          <div className="grid gap-10 md:grid-cols-[240px_1fr] md:items-start">
            <Portret
              src="/jeleosvecenje/vladika-nikolaj-velimirovic.webp"
              alt="Портрет Светог владике Николаја Велимировића са панагијом и бројаницом"
              width={500}
              height={759}
              natpis="Свети владика Николај"
            />
            <blockquote className="space-y-6">
              <Paragraph>
                „... Не треба дозвати ма кога него свештенике, старешине
                црквене; не треба га помазивати ма у чије име (да не буде
                враџбина) него у име Господње; неће га подићи ма ко други, него
                сам Господ, нити му ма ко други може опростити греха осим једино
                Господ. Зашто уљем а не нечим другим? Зато што је тако
                заповеђено, те да бисмо ми показали послушност и веру.
              </Paragraph>
              <Paragraph>
                Зашто је заповеђено да се крштавамо водом, и миропомазујемо
                миром, и причешћујемо хлебом и вином? То је Божји избор и Божје
                смотрење, а наше је да слушамо и верујемо. Различити се елементи
                употребљују у разним тајнама, но благодат је једна као што је
                Господ један, а од Господа је све.
              </Paragraph>
              <Paragraph>
                Зашто Господ потребује неку материју да би излио благодат Своју
                на нас? Не потребује Господ материју, него ми: док смо у
                материји, потребујемо материју. Снисходећи нашој немоћи Господ се
                служи материјом. Нематеријалним ангелима Он даје благодат
                нематеријалним начином.
              </Paragraph>
              <Paragraph>
                Немоћан је јелеј сам по себи, као што је немоћна свака материја
                сама по себи, но благодат је Божја свемоћна. Кроз јелеј Господ
                даје благодат Духа Свог Светог, и та благодат лечи болне, подиже
                раслабљене, повраћа сумашедше.
              </Paragraph>
              <Paragraph>
                О браћо моја, како је неисказана благост Божја! Шта није Господ
                учинио за нас! И шта бисмо ми могли пожелети више? Све потребе
                наше Он је знао унапред, и за све њих унапред предвидео лекове. А
                од нас Он тражи само да Му верујемо и његове прописе извршујемо.
                Није ли безочно и стидно за нас, да ми често савесније испуњавамо
                прописе лекара, људи смртних као и ми што смо, а прописе
                бесмртног Бога да пренебрегавамо?“
              </Paragraph>
            </blockquote>
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="osveceno-ulje-i-brasno">
          <SectionHeading number="VI">Како користити јелеј и освештано брашно</SectionHeading>
          <div className="space-y-6">
            <Paragraph>Освештано уље и брашно употребљавати на следећи начин:</Paragraph>
            <ol className="border-t border-[#6B1A1A]/15">
              {koraci.map((korak, i) => (
                <li
                  key={korak}
                  className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#6B1A1A]/15 py-5 font-serif text-lg leading-8 text-[#6B1A1A] md:text-xl md:leading-9"
                >
                  <span aria-hidden="true" className="text-3xl leading-8 text-[#8D6A2B] md:leading-9">
                    {i + 1}
                  </span>
                  <span>{korak}</span>
                </li>
              ))}
            </ol>
            <Paragraph>
              Остатак освештаног уља може се употребити стављањем неколико капи у
              јело, а ако је потребно и помазивањем оболелог дела тела.
            </Paragraph>
            <p className="border border-[#C9A84C]/40 bg-[#F5EAD6] px-6 py-5 font-serif text-lg leading-8 text-[#6B1A1A]">
              <strong>Напомена:</strong> {napomenaOLecenju}
            </p>
            <Fotografija
              src="/jeleosvecenje/svestenik-pomazuje-vernike.webp"
              alt="Свештеник са посудом јелеја помазује вернике који држе упаљене свеће"
              width={1400}
              height={916}
            />
          </div>
        </section>

        <section className="border-b border-[#6B1A1A]/15 pb-16" id="svedocanstvo">
          <SectionHeading number="VII">Сведочанство јављања после смрти</SectionHeading>
          <p className="-mt-4 mb-8 text-[10px] tracking-wider text-[#6B5C4C] uppercase">
            Лично сведочанство и пастирско искуство старца
          </p>
          <div className="grid gap-10 md:grid-cols-[240px_1fr] md:items-start">
            <Portret
              src="/jeleosvecenje/starac-sampson-sivers.webp"
              alt="Старац јеросхимонах Сампсон Сиверс у великој схими"
              width={640}
              height={922}
              natpis="Старац јеросхимонах Сампсон Сиверс"
            />
            <blockquote className="space-y-6">
              <Paragraph>
                Било је веома много случајева јављања после смрти. У једном
                таквом јављању речено је: „Једино што ми је помогло било је
                јелеосвећење - оно ми је помогло да издржим ужасе кроз које сам
                пролазио тих тридесет дана!“ Из таквих јављања ми стичемо знања о
                животу после смрти.
              </Paragraph>
              <Paragraph>
                Једном се десило и ово: архијереј се након своје смрти јавио,
                рекавши да се налази у огњу: „Иако сам помазан, то ми је било
                само на осуду. У огњу сам, помозите!“ и ишчезао. И догодило се да
                се то питање постави у манастиру, после трпезе, на дан неког
                празника. Један се брат обратио осталима: „Хајде да му помогнемо!
                Тај архијереј је у невољи, у огњу, многи од нас участвовали су у
                његовом помазању, а оно му је било на осуду. Помозимо му!“
              </Paragraph>
              <Paragraph>
                Видите, не бива свако јелеосвећење на помоћ, али људи у свету се
                (углавном) помазују на оправдање. Моје пастирско искуство сведочи
                да су многи од мојих упокојених парохијана примили помазање, а
                потом ми се јављали у сну двадесети дан, а најчешће у четрдесети
                дан, и сваки пут ми стављали до знања или чак директно говорили:
                „Јелеосвећењем сте скинули с мене заборављене и непокајане
                грехе.“ Или: „Једино ми је јелеосвећење помогло, иначе бих доспео
                у огањ.“
              </Paragraph>
            </blockquote>
          </div>
        </section>

        <section className="pb-4" id="cesta-pitanja" aria-labelledby="cesta-pitanja-naslov">
          <div className="mt-12 mb-6 flex items-baseline gap-4">
            <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">VIII</span>
            <h2
              id="cesta-pitanja-naslov"
              className="font-serif text-3xl text-[#6B1A1A] md:text-4xl"
            >
              Честа питања о јелеосвећењу
            </h2>
          </div>
          <div className="border-t border-[#6B1A1A]/15">
            {cestaPitanja.map(({ pitanje, odgovor }) => (
              <details key={pitanje} className="group border-b border-[#6B1A1A]/15">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-lg leading-[1.6] text-[#6B1A1A] [&::-webkit-details-marker]:hidden">
                  <span>{pitanje}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl leading-none text-[#C9A84C] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-lg leading-[1.6] text-[#6B1A1A] md:text-xl">{odgovor}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 font-serif text-lg leading-8 text-[#6B1A1A]">
            Прочитајте и:{" "}
            <a href="/ispovest" className={linkClass}>О исповести</a>,{" "}
            <a href="/post" className={linkClass}>О посту</a>,{" "}
            <a href="/molitva" className={linkClass}>О молитви</a>.
          </p>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
