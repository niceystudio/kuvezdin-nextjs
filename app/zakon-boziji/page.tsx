import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Fragment } from "react";
import HistoryImageGroup, {
  type HistoryImageCard,
} from "@/components/HistoryImageGroup";
import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import PdfDownloadButton from "@/components/PdfDownloadButton";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Zakon Božiji: knjiga za porodicu i školu | Manastir Kuveždin",
  description:
    "Predgovor, sadržaj i fotografije knjige Zakon Božiji, uz mogućnost preuzimanja. Duhovno i poučno štivo na sajtu manastira Kuveždin.",
  path: "/zakon-boziji",
  image: "zakon-boziji.jpg",
  imageAlt: "Отворена књига Закон Божији",
});

type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "blockquote"; text: string };

function stripInline(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/\\(.)/g, "$1");
}

function parseMdContent(md: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  let pendingList: string[] = [];

  const flushList = () => {
    if (pendingList.length > 0) {
      blocks.push({ type: "list", items: pendingList });
      pendingList = [];
    }
  };

  for (const raw of md.split("\n")) {
    const line = raw.trim();

    if (!line) {
      flushList();
      continue;
    }

    if (line.startsWith("#")) {
      flushList();
      blocks.push({
        type: "heading",
        text: stripInline(line.replace(/^#+\s*/, "")),
      });
      continue;
    }

    if (line.startsWith("> ")) {
      flushList();
      blocks.push({ type: "blockquote", text: stripInline(line.slice(2)) });
      continue;
    }

    const listMatch = line.match(/^\d+\.\s+(.*)/);
    if (listMatch) {
      pendingList.push(stripInline(listMatch[1]));
      continue;
    }

    flushList();

    if (/^\*\*[^*]+\*\*$/.test(line)) {
      blocks.push({ type: "heading", text: stripInline(line) });
      continue;
    }

    blocks.push({ type: "paragraph", text: stripInline(line) });
  }

  flushList();
  return blocks;
}

async function getContentBlocks() {
  const mdPath = join(
    process.cwd(),
    "documents",
    "copy",
    "6. ЗАКОН БОЖИЈИ",
    "ЗАКОН БОЖИЈИ sadržaj.md",
  );
  const md = await readFile(mdPath, "utf8");
  return parseMdContent(md);
}

const bookPhotos = [
  {
    src: "/zakon-boziji/knjiga-01.jpg",
    alt: "Књига Закон Божији, корица, издање Манастира Кувеждин",
    caption: "ЗАКОН БОЖИЈИ",
  },
  {
    src: "/zakon-boziji/knjiga-ugao-96.jpg",
    alt: "Књига Закон Божији фотографисана из угла, издање Манастира Кувеждин",
    caption: "ИЗДАЊЕ МАНАСТИРА КУВЕЖДИН",
  },
  {
    src: "/zakon-boziji/knjiga-ugao-97.jpg",
    alt: "Књига Закон Божији, бочни угао, Манастир Кувеждин",
    caption: "ФОТОГРАФИЈА КЊИГЕ",
  },
  {
    src: "/zakon-boziji/knjiga-ugao-98.jpg",
    alt: "Књига Закон Божији, детаљ корице, Манастир Кувеждин",
    caption: "ДЕТАЉ ИЗДАЊА",
  },
  {
    src: "/zakon-boziji/knjiga-ugao-99.jpg",
    alt: "Књига Закон Божији, приказ књиге, Манастир Кувеждин",
    caption: "ПРИКАЗ КЊИГЕ",
  },
  {
    src: "/zakon-boziji/knjiga-ugao-100.jpg",
    alt: "Књига Закон Божији, приказ из угла, Манастир Кувеждин",
    caption: "ШТАМПАНО ИЗДАЊЕ",
  },
] as const;

const contentScreens = Array.from({ length: 10 }, (_, index) => ({
  src: `/zakon-boziji/sadrzaj-${String(index + 1).padStart(2, "0")}.png`,
  alt: `Садржај књиге Закон Божији, страна ${index + 1}, Манастир Кувеждин`,
  caption: `САДРЖАЈ КЊИГЕ ${index + 1}`,
  imageFit: "contain" as const,
  aspectClassName: "aspect-[3/4]",
}));

type InlineFigure = {
  after: string;
  width: string;
  images: HistoryImageCard[];
};

const inlineFigures: InlineFigure[] = [
  {
    after: "Драга браћо и драге сестре",
    width: "max-w-sm",
    images: [
      {
        src: "/zakon-boziji/protojerej-serafim-slobodskoj.jpg",
        alt: "Портрет протојереја Серафима Слободског, аутора књиге Закон Божији за породицу и школу",
        caption: "Протојереј Серафим Слободској, аутор Закона Божијег",
        aspectClassName: "aspect-[2/3]",
      },
    ],
  },
  {
    after: "Свети Николај Жички",
    width: "max-w-sm",
    images: [
      {
        src: "/zakon-boziji/sveti-sava-srpski.jpg",
        alt: "Фреска Светог Саве Српског у архијерејском одејању, са јеванђељем у руци",
        caption: "Свети Сава, први архиепископ српски",
        aspectClassName: "aspect-[2/3]",
      },
    ],
  },
  {
    after: "Издавач Закона Божијег",
    width: "max-w-4xl",
    images: [
      {
        src: "/zakon-boziji/sveta-tajna-pricesca.jpg",
        alt: "Илустрација Тајне вечере: Господ Исус Христос са апостолима установљава Свету Тајну Причешћа",
        caption: "Исус Христос установљава Свету Тајну Причешћа",
        aspectClassName: "aspect-[4/3]",
      },
      {
        src: "/zakon-boziji/patrijarh-pavle.jpg",
        alt: "Портрет блаженопочившег Патријарха српског Павла са патријарашким жезлом",
        caption: "Блаженопочивши Патријарх српски Павле",
        aspectClassName: "aspect-[4/3]",
      },
    ],
  },
  {
    after: "„Треба се молити Богу",
    width: "max-w-md",
    images: [
      {
        src: "/zakon-boziji/crkvena-molitva.jpg",
        alt: "Илустрација: свештеник служи пред олтаром, а деца и верници се моле у храму",
        caption: "Деца на богослужењу, у молитви са свештеником",
        aspectClassName: "aspect-[5/6]",
      },
    ],
  },
  {
    after: "Господ је, у жељи",
    width: "max-w-md",
    images: [
      {
        src: "/zakon-boziji/porodica-put-do-hrama.jpg",
        alt: "Илустрација: отац, мајка и двоје деце иду путем ка храму са три куполе",
        caption: "Породица на путу ка храму",
        aspectClassName: "aspect-[3/4]",
      },
    ],
  },
  {
    after: "Све ти наведени услови",
    width: "max-w-md",
    images: [
      {
        src: "/zakon-boziji/kucna-molitva.jpg",
        alt: "Илустрација: мајка са двоје деце крсти се пред иконама у кућном молитвеном кутку",
        caption: "Кућна молитва пред иконама",
        aspectClassName: "aspect-[4/5]",
      },
    ],
  },
  {
    after: "У наше време неопходно",
    width: "max-w-[240px]",
    images: [
      {
        src: "/zakon-boziji/krsni-znak-tri-prsta.jpg",
        alt: "Цртеж десне руке са три сабрана прста за крсни знак",
        caption: "Крсни знак: три сабрана прста",
        aspectClassName: "aspect-[1/2]",
      },
    ],
  },
  {
    after: "Све те околности",
    width: "max-w-2xl",
    images: [
      {
        src: "/zakon-boziji/porodica.jpg",
        alt: "Илустрација: насмејана породица, отац, мајка, син и ћерка, шетају заједно",
        caption: "",
        aspectClassName: "aspect-[3/2]",
      },
    ],
  },
];

function figureAfter(block: ContentBlock) {
  if (!("text" in block)) {
    return undefined;
  }
  return inlineFigures.find((figure) => block.text.startsWith(figure.after));
}

function TextBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        const figure = figureAfter(block);
        if (!figure) {
          return renderBlock(block, index);
        }
        return (
          <Fragment key={`figure-${index}`}>
            {renderBlock(block, index)}
            <div className={`mx-auto w-full ${figure.width} py-4`}>
              <HistoryImageGroup
                images={figure.images.map((image) => ({
                  ...image,
                  imageFit: "contain" as const,
                }))}
                className={`grid gap-4 ${figure.images.length > 1 ? "md:grid-cols-2" : ""}`}
              />
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

function renderBlock(block: ContentBlock, index: number) {
  if (block.type === "heading") {
    return (
      <h2
        key={`${block.text}-${index}`}
        className="pt-6 text-center font-serif text-3xl text-[#6B1A1A]"
      >
        {block.text}
      </h2>
    );
  }

  if (block.type === "blockquote") {
    return (
      <blockquote
        key={`blockquote-${index}`}
        className="border-l-4 border-[#C9A84C] bg-[#F5EDD8] px-6 py-5 font-serif text-lg italic leading-relaxed text-[#6B1A1A]"
      >
        {block.text}
      </blockquote>
    );
  }

  if (block.type === "list") {
    return (
      <ol
        key={`list-${index}`}
        className="space-y-3 pl-6 text-lg md:text-xl leading-relaxed text-[#6B1A1A]"
      >
        {block.items.map((item, itemIndex) => (
          <li key={`${itemIndex}-${item}`}>{item}</li>
        ))}
      </ol>
    );
  }

  return (
    <p
      key={`${index}-${block.text.slice(0, 24)}`}
      className="text-lg md:text-xl leading-relaxed text-[#6B1A1A]"
    >
      {block.text}
    </p>
  );
}

const bookDownloadUrl =
  "https://drive.google.com/file/d/12wae6wNEgAWZ-Lclf5CSs3ZZbsDXHvbl/view?usp=sharing";

export default async function ZakonBozijiPage() {
  const blocks = await getContentBlocks();
  const [titleBlock, ...restBlocks] = blocks;
  const titleText =
    titleBlock && "text" in titleBlock ? titleBlock.text : "Закон Божији";
  const headingIndex = restBlocks.findIndex(
    (block) => block.type === "heading",
  );
  const introBlocks =
    headingIndex === -1 ? restBlocks : restBlocks.slice(0, headingIndex);
  const headingBlock =
    headingIndex === -1 ? undefined : restBlocks[headingIndex];
  const prefaceHeading =
    headingBlock && headingBlock.type === "heading" ? headingBlock : undefined;
  const prefaceBlocks =
    headingIndex === -1 ? [] : restBlocks.slice(headingIndex + 1);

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
            КЊИГА ЗА ПОРОДИЦУ И ШКОЛУ
          </p>
          <h1 className="font-serif text-[#F5EDD8]">{titleText}</h1>
        </div>
      </section>

      <main className="container mx-auto max-w-[800px] px-6 py-16">
        <section className="border-b border-[#6B1A1A]/15 py-16">
          <div className="mb-8 flex items-baseline gap-4">
            <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">
              I
            </span>
            <h2 className="font-serif text-4xl text-[#6B1A1A]">
              Предговор српском издању
            </h2>
          </div>
          <TextBlocks blocks={introBlocks} />
        </section>

        {prefaceHeading && (
          <section className="border-b border-[#6B1A1A]/15 py-16">
            <div className="mb-8 flex items-baseline gap-4">
              <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">
                II
              </span>
              <h2 className="font-serif text-4xl text-[#6B1A1A]">
                Предговор руском издању
              </h2>
            </div>
            <TextBlocks blocks={prefaceBlocks} />
          </section>
        )}

        <section className="border-b border-[#6B1A1A]/15 py-16">
          <div className="mb-8 flex items-baseline gap-4">
            <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">
              {prefaceHeading ? "III" : "II"}
            </span>
            <h2 className="font-serif text-4xl text-[#6B1A1A]">Садржај</h2>
          </div>
          <HistoryImageGroup
            images={contentScreens}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          />
        </section>

        <section className="border-b border-[#6B1A1A]/15 py-16">
          <div className="mb-8 flex items-baseline gap-4">
            <span className="font-serif text-5xl leading-none text-[#C9A84C]/50">
              {prefaceHeading ? "IV" : "III"}
            </span>
            <h2 className="font-serif text-4xl text-[#6B1A1A]">Галерија</h2>
          </div>
          <HistoryImageGroup
            images={bookPhotos.map((photo) => ({
              ...photo,
              aspectClassName: "aspect-[4/3]",
            }))}
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          />
        </section>

        <section className="border border-[#C9A84C]/30 bg-[#FBF7EE] px-8 py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#8D6A2B] uppercase">
                Преузимање
              </p>
              <h2 className="mt-3 font-serif text-3xl text-[#6B1A1A]">
                Закон Божији
              </h2>
            </div>
            <a
              href={bookDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center border border-[#6B1A1A] bg-[#6B1A1A] px-6 py-3 text-sm tracking-[0.18em] text-[#F5EDD8] uppercase transition-colors hover:bg-[#8C2424]"
            >
              Преузми књигу
            </a>
          </div>
        </section>
      </main>

      <Footer />

      <PdfDownloadButton
        href={bookDownloadUrl}
        label="Преузми књигу"
        title="Закон Божији"
        download={false}
      />

      <ScrollToTop />
    </div>
  );
}
