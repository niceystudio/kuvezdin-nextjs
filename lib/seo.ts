import type { Metadata } from "next";

export const siteUrl = "https://manastirkuvezdin.rs";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  // File in public/og, 1200x630.
  image: string;
  imageAlt: string;
  type?: "website" | "article";
};

// Next.js merges metadata shallowly, so every page needs its complete openGraph object.
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "article",
}: PageSeo): Metadata {
  const imageUrl = `/og/${image}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Manastir Kuveždin",
      locale: "sr_RS",
      type,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
