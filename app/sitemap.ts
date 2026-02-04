import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sahoo.vercel.app",
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: "https://sahoo.vercel.app/projects",
      lastModified: new Date(),
      priority: 0.8,
    },
  ];
}
