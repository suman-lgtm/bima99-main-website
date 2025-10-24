// src/app/sitemap.xml/route.ts
import { NextResponse } from "next/server";

// Force static generation
export const dynamic = "force-static";
export const runtime = "edge"; // optional: can use "nodejs" too

export async function GET() {
  // Static pages
  const staticPages = [
    { url: "https://bima99.in", lastModified: new Date().toISOString() },
    {
      url: "https://bima99.in/free-quote-form",
      lastModified: new Date().toISOString(),
    },
    {
      url: "https://bima99.in/contact",
      lastModified: new Date().toISOString(),
    },
  ];

  // Example blog posts (replace with dynamic fetch if needed)
  const blogPosts = [
    { slug: "post-1", updatedAt: "2025-10-20T12:00:00Z" },
    { slug: "post-2", updatedAt: "2025-10-22T08:30:00Z" },
  ];

  const urls = [
    ...staticPages,
    ...blogPosts.map((post) => ({
      url: `https://bima99.in/blog/${post.slug}`,
      lastModified: post.updatedAt ?? new Date().toISOString(),
    })),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(
      (u) => `
    <url>
      <loc>${u.url}</loc>
      <lastmod>${u.lastModified}</lastmod>
    </url>
  `
    )
    .join("")}
</urlset>`;

  return new NextResponse(sitemapXml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
