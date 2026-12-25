import type { MetadataRoute } from "next";

const baseUrl = "https://manastirkuvezdin.rs";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/galerija`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/istorijat`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ispovest`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/jeleosvecenje`,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/psaltir`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/post`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/molitva`,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/molitveno-pravilo`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/zakon-boziji`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/zaduzbinarstvo`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
