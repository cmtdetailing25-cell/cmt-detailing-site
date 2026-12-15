import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

// lastmod = real date of the last content change, not the build time.
// Dec 15, 2026: every page changed (season banner, sitewide footer links; service,
// town, home and /locations content). Update a page's date only when its content changes.
const LAST_CONTENT_CHANGE = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {

  return [

    {
      url:             `${BASE}/`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "weekly",
      priority:        1.0,
    },

    {
      url:             `${BASE}/services`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "weekly",
      priority:        0.9,
    },

    {
      url:             `${BASE}/book`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.9,
    },

    {
      url:             `${BASE}/about`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.6,
    },

    {
      url:             `${BASE}/locations`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/raynham`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/bridgewater`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/middleborough`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/lakeville`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/norton`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/easton`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/dighton`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/locations/berkley`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/interior-detail`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/exterior-detail`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/full-detail`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.8,
    },

    {
      url:             `${BASE}/services/paint-enhancement`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.7,
    },

    {
      url:             `${BASE}/services/paint-correction`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.7,
    },

    {
      url:             `${BASE}/services/ceramic-coating`,
      lastModified:    LAST_CONTENT_CHANGE,
      changeFrequency: "monthly",
      priority:        0.7,
    },

  ];

}
