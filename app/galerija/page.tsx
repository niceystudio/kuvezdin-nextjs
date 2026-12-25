import { readdir } from "node:fs/promises";
import { join } from "node:path";
import GalleryBrowser from "@/components/GalleryBrowser";
import SiteNav from "@/components/SiteNav";
import RussianOrthodoxCross from "@/components/RussianOrthodoxCross";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Fotografije manastira Kuveždin kroz istoriju | Galerija",
  description:
    "Fotografije manastira Kuveždin kroz različita istorijska razdoblja, od starih snimaka do savremenog izgleda manastira.",
  path: "/galerija",
  image: "hram-svetog-save.jpg",
  imageAlt: "Храм Светог Саве у манастиру Кувеждин",
  type: "website",
});

// eyebrow: the period (years); title: what the period was about.
const galleryPeriods = [
  {
    id: "prva-polovina-20-veka-ruske-monahinje",
    eyebrow: "Прва половина XX века",
    title: "Период руских монахиња",
    folder: "prva-polovina-20-veka-ruske-monahinje",
  },
  {
    id: "druga-polovina-20-veka",
    eyebrow: "Друга половина XX века",
    title: "После рушења",
    folder: "druga-polovina-20-veka",
  },
  {
    id: "1994-2004",
    eyebrow: "1994-2004",
    title: "Прва обнова",
    folder: "1994-2004",
  },
  {
    id: "2005-2012",
    eyebrow: "2005-2012",
    title: "Васкрсење светиње",
    folder: "2005-2012",
  },
  {
    id: "2016-2020",
    eyebrow: "2016-2020",
    title: "Обнова конака",
    folder: "2016-2020",
  },
  {
    id: "2022-2026",
    eyebrow: "2022-2026",
    title: "Манастир данас",
    folder: "2022-2026",
  },
] as const;

function toLabel(fileName: string) {
  return fileName
    .replace(/\.[^.]+$/, "")
    .replace(/\s*\(Medium\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function getGallerySections() {
  const collator = new Intl.Collator("sr", { numeric: true, sensitivity: "base" });
  const imageExtensions = [".jpg", ".jpeg", ".png", ".webp"];

  return Promise.all(
    galleryPeriods.map(async (period) => {
      const dirPath = join(process.cwd(), "public", "galerija", period.folder);
      const entries = await readdir(dirPath, { withFileTypes: true });
      const images = entries
        .filter(
          (entry) =>
            entry.isFile() &&
            imageExtensions.some((extension) =>
              entry.name.toLowerCase().endsWith(extension),
            ),
        )
        .map((entry) => entry.name)
        .sort((a, b) => collator.compare(a, b))
        .map((fileName) => ({
          src: `/galerija/${period.folder}/${fileName}`,
          alt: `Фотографија из галерије Манастира Кувеждин, ${toLabel(fileName)}`,
          label: toLabel(fileName),
          sectionId: period.id,
          sectionTitle: period.title,
        }));

      return {
        id: period.id,
        eyebrow: period.eyebrow,
        title: period.title,
        images,
      };
    }),
  );
}

export default async function GalerijaPage() {
  const sections = await getGallerySections();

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
            Галерија
          </p>
          <h1 className="font-serif text-[#F5EDD8]">
            Манастир Кувеждин кроз време
          </h1>
          <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-[#F5EDD8]/85 md:text-xl">
            Сто година у фотографијама - од руских монахиња, преко рушевина, до обновљене светиње.
          </p>
        </div>
      </section>

      <main className="container mx-auto max-w-7xl px-6 pb-16">
        <GalleryBrowser sections={sections} />
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}
