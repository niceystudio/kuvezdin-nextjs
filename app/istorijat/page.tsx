import { readFile } from "node:fs/promises";
import { join } from "node:path";
import HistoryImageGroup, {
  type HistoryImageCard,
} from "@/components/HistoryImageGroup";
import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import {
  ChapterHeader,
  StoryAside,
  StoryLayout,
  StoryMobileBar,
  type StoryChapter,
} from "@/components/HistoryStory";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Istorija manastira Kuveždin od 1520. godine do danas",
  description:
    "Istorija manastira Kuveždin od osnivanja u 16. veku, preko stradanja i obnove, do savremenog života ove fruškogorske svetinje.",
  path: "/istorijat",
  image: "gravira-1840.jpg",
  imageAlt: "Гравира манастира Кувеждин из 1840. године",
});

type Paragraph =
  | { type: "paragraph"; text: string }
  | { type: "quote"; lines: string[] };

type Section = {
  heading: string | null;
  paragraphs: Paragraph[];
};

type HistoryImage = HistoryImageCard;

const imageCatalog: Record<number, HistoryImage> = {
  1: {
    src: "/istorijat/1.jpg",
    imageFit: "contain",
    figureClassName: "mx-auto w-full max-w-md",
    caption: "СВЕТИ БЛАГОВЕРНИ КНЕЗ СТЕФАН ШТИЉАНОВИЋ",
    alt: "Свети благоверни кнез Стефан Штиљановић, везано за историју Манастира Кувеждин",
  },
  2: {
    src: "/istorijat/2.jpg",
    caption: "МАНАСТИР КУВЕЖДИН 18. ВЕК",
    alt: "Манастир Кувеждин у 18. веку",
  },
  3: {
    src: "/istorijat/3.JPG",
    caption: "ЦРТЕЖ - 1828. ГОДИНА",
    alt: "Цртеж манастира Кувеждин из 1828. године",
  },
  4: {
    src: "/istorijat/4.jpg",
    caption: "ГРАВИРА 1840. ГОДИНА",
    alt: "Гравира манастира Кувеждин из 1840. године",
  },
  5: {
    src: "/istorijat/5.JPG",
    imageFit: "contain",
    caption: "ИКОНОСТАС 1853. ГОДИНА",
    alt: "Иконостас Манастира Кувеждин из 1853. године",
  },
  6: {
    src: "/istorijat/6.jpg",
    caption: "ПОЧЕТАК 20. ВЕКА",
    alt: "Манастир Кувеждин на почетку 20. века",
  },
  7: {
    src: "/istorijat/7.JPG",
    caption: "МАНАСТИР КУВЕЖДИН ИЗМЕЂУ ДВА СВЕТСКА РАТА",
    alt: "Манастир Кувеждин између два светска рата",
  },
  8: {
    src: "/istorijat/8.JPG",
    caption: "МАТИ МЕЛАНИЈА КРИВОКУЋИН",
    alt: "Мати Меланија Кривокућин, повезано са историјом Манастира Кувеждин",
  },
  9: {
    src: "/istorijat/9.jpg",
    caption: "МАТИ МЕЛАНИЈА СА СЕСТРИНСТВОМ",
    alt: "Мати Меланија са сестринством Манастира Кувеждин",
  },
  10: {
    src: "/istorijat/10.JPG",
    caption: "ДЕЧИЈИ ДОМ, САРАЈЕВО 1930. ГОДИНА",
    alt: "Дечији дом у Сарајеву 1930. године, повезано са историјом Манастира Кувеждин",
  },
  11: {
    src: "/istorijat/11.jpg",
    caption: "РУЧНИ ЗАПИСИ У ЦВЕТНОМ ТРИОДУ ИЗ 1943. И 1944. ГОДИНЕ",
    alt: "Ручни записи у Цветном Триоду из Манастира Кувеждин",
  },
  12: {
    src: "/istorijat/12.jpg",
    caption: "МАНАСТИР КУВЕЖДИН ПОСЛЕ РУШЕЊА 1946. ГОДИНА",
    alt: "Манастир Кувеждин после рушења 1946. године",
  },
  13: {
    src: "/istorijat/13.JPG",
    caption: "1989. ГОДИНА",
    alt: "Манастир Кувеждин 1989. године",
  },
  14: {
    src: "/istorijat/14.JPG",
    imageClassName: "object-[50%_18%]",
    caption: "ЕПИСКОП СРЕМСКИ ГОСПОДИН ВАСИЛИЈЕ ВАДИЋ",
    alt: "Епископ сремски господин Василије Вадић, у историји Манастира Кувеждин",
  },
  15: {
    src: "/istorijat/15.jpg",
    imageFit: "contain",
    figureClassName: "mx-auto w-full max-w-md",
    caption: "ИЗГЛЕД МАНАСТИРА 90-их ГОДИНА",
    alt: "Изглед Манастира Кувеждин деведесетих година",
  },
  16: {
    src: "/istorijat/16.JPG",
    caption: "ИЗГЛЕД ЦРКВЕ 2004. ГОДИНЕ",
    alt: "Изглед цркве Манастира Кувеждин 2004. године",
  },
  17: {
    src: "/istorijat/17.JPG",
    caption: "УНУТРАШЊОСТ ЦРКВЕ 2004. ГОДИНЕ",
    alt: "Унутрашњост цркве Манастира Кувеждин 2004. године",
  },
  18: {
    src: "/istorijat/18.JPG",
    caption: "НАСТОЈАТЕЉ МАНАСТИРА КУВЕЖДИН ЈЕРОМОНАХ ВАРНАВА ЛУКИЋ",
    alt: "Настојатељ манастира Кувеждин јеромонах Варнава Лукић",
  },
  19: {
    src: "/istorijat/19.JPG",
    caption: "ИГУМАН ВАРНАВА",
    alt: "Игуман Варнава, Манастир Кувеждин",
  },
  20: {
    src: "/istorijat/20.jpg",
    caption: "КРВОТОЧЕЊЕ КАЗАНСКЕ ИКОНЕ ПРЕСВЕТЕ БОГОРОДИЦЕ 2008. ГОДИНЕ",
    alt: "Крвоточење Казанске иконе Пресвете Богородице у Манастиру Кувеждин",
  },
  21: {
    src: "/istorijat/21.JPG",
    caption: "ЗИДАЊЕ КАПЕЛЕ СВЕТОГ ЈОВАНА ЗЛАТОУСТОГ 2008-2009 ГОДИНА",
    alt: "Зидање капеле Јована Златоустог у Манастиру Кувеждин",
  },
  22: {
    src: "/istorijat/22.JPG",
    caption: "УРЕЂЕЊЕ КАПЕЛЕ СВ. ЈОВАНА ЗЛАТОУСТОГ 2010. ГОДИНА",
    alt: "Уређење капеле Светог Јована Златоустог у Манастиру Кувеждин 2010. године",
  },
  23: {
    src: "/istorijat/23.JPG",
    caption: "УРЕЂЕЊЕ ПОРТЕ 2011. ГОДИНА",
    alt: "Уређење порте Манастира Кувеждин 2011. године",
  },
  24: {
    src: "/istorijat/24.jpg",
    caption: "ЧИШЋЕЊЕ ИСТОЧНОГ КРИЛА 2017. ГОДИНЕ",
    alt: "Чишћење источног крила Манастира Кувеждин 2017. године",
  },
  25: {
    src: "/istorijat/25.jpg",
    caption: "ОБНОВА ИСТОЧНОГ КОНАКА 2018. ГОДИНА",
    alt: "Обнова источног конака Манастира Кувеждин 2018. године",
  },
  26: {
    src: "/istorijat/26.JPG",
    caption: "СНИМАК ИЗ ВАЗДУХА 2021. ГОДИНА",
    alt: "Снимак Манастира Кувеждин из ваздуха 2021. године",
  },
  27: {
    src: "/istorijat/27.jpg",
    caption: "ПОДНО ГРЕЈАЊЕ У ТРПЕЗАРИЈИ 2022. ГОДИНА",
    alt: "Подно грејање у трпезарији Манастира Кувеждин 2022. године",
  },
  28: {
    src: "/istorijat/28.JPG",
    caption: "ВАЗНЕСЕНСКА КАПЕЛА 2025. ГОДИНА",
    alt: "Вазнесенска капела Манастира Кувеждин 2025. године",
  },
  29: {
    src: "/istorijat/29.jpg",
    caption: "ТРЕНУТНИ ИЗГЛЕД МАНАСТИРА 2026. ГОДИНА",
    alt: "Тренутни изглед Манастира Кувеждин 2026. године",
  },
};

const imageGroups = new Map<number, number[]>([
  [0, [1]],
  [8, [2]],
  [11, [3, 4]],
  [12, [5]],
  [13, [6]],
  [15, [7, 8]],
  [16, [9, 10]],
  [17, [11]],
  [23, [12]],
  [26, [13, 14]],
  [27, [15]],
  [28, [16, 17, 18]],
  [29, [19, 20]],
  [30, [21, 22, 23]],
  [31, [24, 25, 26]],
  [32, [27, 28]],
  [34, [29]],
]);

function cleanQuoteLine(line: string) {
  return line
    .replace(/^>\s*/, "")
    .replace(/^\*/, "")
    .replace(/\*$/, "")
    .trim();
}

async function getSections(): Promise<Section[]> {
  const filePath = join(
    process.cwd(),
    "documents",
    "copy",
    "4. ИСТОРИЈАТ",
    "istorija-manastira-kuvezdin.md",
  );
  const content = await readFile(filePath, "utf8");

  const blocks = content
    .split(/\r?\n\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  const sections: Section[] = [];
  let current: Section = { heading: null, paragraphs: [] };

  for (const block of blocks) {
    if (block.startsWith("# ")) {
      if (current.heading || current.paragraphs.length > 0) {
        sections.push(current);
      }
      current = {
        heading: block.replace(/^# /, "").trim(),
        paragraphs: [],
      };
      continue;
    }

    if (block === "---") {
      if (current.heading || current.paragraphs.length > 0) {
        sections.push(current);
      }
      current = { heading: null, paragraphs: [] };
      continue;
    }

    if (block.startsWith(">")) {
      const lines = block
        .split(/\r?\n/)
        .map(cleanQuoteLine)
        .filter(Boolean);

      current.paragraphs.push({ type: "quote", lines });
      continue;
    }

    current.paragraphs.push({ type: "paragraph", text: block });
  }

  if (current.heading || current.paragraphs.length > 0) {
    sections.push(current);
  }

  return sections;
}

function renderParagraph(paragraph: Paragraph, key: string) {
  if (paragraph.type === "quote") {
    return (
      <blockquote
        key={key}
        className="border-l-4 border-[#C9A84C] bg-[#FBF7EE] px-6 py-6 font-serif text-lg leading-8 text-[#6B1A1A]"
      >
        <div className="space-y-1">
          {paragraph.lines.map((line, index) => (
            <p key={`${key}-${index}`} className="m-0">
              {line}
            </p>
          ))}
        </div>
      </blockquote>
    );
  }

  return (
    <p key={key} className="text-lg md:text-xl leading-relaxed text-[#6B1A1A]">
      {paragraph.text}
    </p>
  );
}

function renderImageGroup(ids: number[], key: string) {
  const images = ids
    .map((id) => imageCatalog[id])
    .filter(Boolean)
    .map((image) => ({
      ...image,
      imageFit: "contain" as const,
    }));

  if (images.length === 0) {
    return null;
  }

  const gridClass =
    images.length === 1
      ? "grid-cols-1"
      : images.length === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-3";

  return (
    <HistoryImageGroup
      key={key}
      images={images}
      className={`grid gap-4 ${gridClass}`}
    />
  );
}

// The story in chapters: paragraph ranges refer to the flat paragraph index
// used by imageGroups. The lead photo moves into the sticky card (and the
// mobile chapter opener) and is left out of the inline photos.
const chapterDefs: Array<{
  numeral: string;
  years: string;
  title: string;
  from: number;
  to: number;
  lead?: number;
}> = [
  { numeral: "I", years: "1520-1569", title: "Задужбина последњег деспота", from: 0, to: 2, lead: 1 },
  { numeral: "II", years: "1650-1740", title: "Између разарања и сеоба", from: 3, to: 6 },
  { numeral: "III", years: "XVIII-XIX век", title: "Барокни процват", from: 7, to: 12, lead: 4 },
  { numeral: "IV", years: "XIX век-1941", title: "Светосавска химна и женски манастир", from: 13, to: 15, lead: 7 },
  { numeral: "V", years: "1941-1946", title: "Страдање", from: 16, to: 23, lead: 12 },
  { numeral: "VI", years: "1946-2004", title: "Рушевине и прва обнова", from: 24, to: 27, lead: 13 },
  { numeral: "VII", years: "2005-2026", title: "Васкрсење светиње", from: 28, to: 32, lead: 26 },
  { numeral: "VIII", years: "Данас", title: "Пет векова молитве", from: 33, to: 34, lead: 29 },
];

const closingFacts = [
  { value: "500", label: "година трајања" },
  { value: "7", label: "архимандрита" },
  { value: "34", label: "игумана" },
  { value: "100+", label: "јеромонаха, јерођакона и монаха" },
];

export default async function IstorijatPage() {
  const sections = await getSections();
  const paragraphs = sections.flatMap((section) => section.paragraphs);

  const chapters = chapterDefs.map((def, i) => {
    const lead = def.lead ? imageCatalog[def.lead] : undefined;
    const story: StoryChapter = {
      id: `poglavlje-${i + 1}`,
      numeral: def.numeral,
      years: def.years,
      title: def.title,
      image: lead
        ? {
            src: lead.src,
            alt: lead.alt,
            caption: lead.caption,
            fit: lead.imageFit === "contain" ? "contain" : "cover",
          }
        : undefined,
    };
    return { def, story };
  });
  const storyChapters = chapters.map((c) => c.story);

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
            Историјат
          </p>
          <h1 className="font-serif text-[#F5EDD8]">
            Историја манастира
          </h1>
          <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-[#F5EDD8]/85 md:text-xl">
            Пет векова молитве, страдања и обнове - прича о светињи на Фрушкој гори, у осам поглавља.
          </p>
        </div>
      </section>

      <StoryMobileBar chapters={storyChapters} />

      <main className="container mx-auto max-w-6xl px-6 py-16">
        <StoryLayout aside={<StoryAside chapters={storyChapters} />}>
          {chapters.map(({ def, story }, chapterIndex) => (
            <section
              key={story.id}
              id={story.id}
              className={`scroll-mt-12 lg:scroll-mt-0 ${
                chapterIndex === chapters.length - 1
                  ? ""
                  : "mb-16 border-b border-[#6B1A1A]/15 pb-16"
              }`}
            >
              <ChapterHeader chapter={story} />

              {chapterIndex === chapters.length - 1 ? (
                <dl className="mb-10 grid grid-cols-2 border border-[#C9A84C]/30 bg-[#FBF7EE] md:grid-cols-4">
                  {closingFacts.map((fact, i) => (
                    <div
                      key={fact.label}
                      className={`px-4 py-6 text-center ${i % 2 === 1 ? "border-l border-[#6B1A1A]/10" : ""} ${
                        i >= 2 ? "border-t border-[#6B1A1A]/10 md:border-t-0" : ""
                      } ${i === 2 ? "md:border-l" : ""}`}
                    >
                      <dt className="sr-only">{fact.label}</dt>
                      <dd className="font-serif text-4xl text-[#6B1A1A]">{fact.value}</dd>
                      <dd className="font-nav mt-1 text-sm text-[#6B5C4C]">{fact.label}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              <div className="space-y-5">
                {paragraphs.slice(def.from, def.to + 1).flatMap((paragraph, offset) => {
                  const globalIndex = def.from + offset;
                  const nodes = [renderParagraph(paragraph, `p-${globalIndex}`)];
                  const group = imageGroups.get(globalIndex)?.filter((id) => id !== def.lead);
                  if (group && group.length > 0) {
                    nodes.push(renderImageGroup(group, `images-${globalIndex}`)!);
                  }
                  return nodes;
                })}
              </div>
            </section>
          ))}
        </StoryLayout>
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}
