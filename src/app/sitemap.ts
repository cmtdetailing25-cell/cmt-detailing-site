import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {

  return [

    {
      url:             `${BASE}/`,
      lastModified:    new Date(),
      changeFrequency: "weekly",
      priority:        1.0,
    },

    {
      url:             `${BASE}/services`,
      lastModified:    new Date(),
      changeFrequency: "weekly",
      priority:        0.9,
    },

    {
      url:             `${BASE}/book`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.9,
    },

    {
      url:             `${BASE}/about`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.6,
    },

    {
      url:             `${BASE}/locations`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/raynham`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/bridgewater`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/middleborough`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/lakeville`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/norton`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/easton`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/dighton`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/berkley`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/interior-detail`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/exterior-detail`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/full-detail`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/paint-enhancement`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.7,
    },

    {
      url:             `${BASE}/services/paint-correction`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.7,
    },

    {
      url:             `${BASE}/services/ceramic-coating`,
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.7,
    },

  ];

}
