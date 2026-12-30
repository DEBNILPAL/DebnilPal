import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { citedPapers } from "../data/papersData";
import { studyTracks } from "../data/studyGuideData";

function escapeXml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
    const siteUrl = (site?.toString() || "https://debnil-portfolio.netlify.app").replace(/\/$/, "");

    const [articles, concepts, papers, comparisons] = await Promise.all([
        getCollection("articles", ({ data }) => !data.isDraft),
        getCollection("concepts", ({ data }) => !data.isDraft),
        getCollection("papers", ({ data }) => !data.isDraft),
        getCollection("comparisons", ({ data }) => !data.isDraft)
    ]);

    const feedItems = [
        ...articles.map((item) => ({
            title: item.data.title,
            description: item.data.description,
            link: `${siteUrl}/articles/${item.data.slug}`,
            pubDate: item.data.publishDate,
            category: "Article"
        })),
        ...concepts.map((item) => ({
            title: item.data.title,
            description: item.data.summary,
            link: `${siteUrl}/concepts/${item.data.slug}`,
            pubDate: item.data.publishDate,
            category: "Concept"
        })),
        ...comparisons.map((item) => ({
            title: item.data.title,
            description: item.data.summary,
            link: `${siteUrl}/comparisons/${item.data.slug}`,
            pubDate: item.data.publishDate,
            category: "Comparison"
        })),
        ...papers.map((item) => ({
            title: item.data.title,
            description: item.data.summary,
            link: `${siteUrl}/papers/${item.data.slug}`,
            pubDate: item.data.publishDate,
            category: "Paper"
        })),
        ...citedPapers.map((paper) => ({
            title: `${paper.title} (${paper.year})`,
            description: paper.summary,
            link: `${siteUrl}/papers/${paper.slug}`,
            pubDate: new Date(`${paper.year}-01-01`),
            category: "Cited Paper"
        })),
        ...studyTracks.map((track) => ({
            title: `Study Guide: ${track.role}`,
            description: track.summary,
            link: `${siteUrl}/study-guide/${track.slug}`,
            pubDate: new Date("2026-12-30"),
            category: "Study Guide"
        }))
    ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

    const itemsXml = feedItems
        .map(
            (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid>${escapeXml(item.link)}</guid>
      <pubDate>${item.pubDate.toUTCString()}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
    </item>`
        )
        .join("");

    const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Debnil Pal — AI/ML, Deep Learning, Cybersecurity &amp; Robotics</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>Study guides, cited research papers, concepts, comparisons, and articles by Debnil Pal.</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(siteUrl)}/rss.xml" rel="self" type="application/rss+xml" />${itemsXml}
  </channel>
</rss>`;

    return new Response(rss, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8"
        }
    });
};
