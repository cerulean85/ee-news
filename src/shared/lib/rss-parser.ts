import { XMLParser } from "fast-xml-parser";
import type { Article } from "@/entities/article/types";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  trimValues: true,
  textNodeName: "#text",
  parseTagValue: false,
  cdataPropName: "__cdata",
});

export type ParsedFeedMeta = {
  title: string;
  description: string | null;
  siteUrl: string | null;
};

export type ParsedFeed = ParsedFeedMeta & {
  articles: Article[];
};

function pickText(node: unknown): string | null {
  if (node == null) return null;
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (typeof node === "object") {
    const obj = node as Record<string, unknown>;
    if (typeof obj.__cdata === "string") return obj.__cdata;
    if (typeof obj["#text"] === "string") return obj["#text"] as string;
    if (typeof obj["@_href"] === "string") return obj["@_href"] as string;
  }
  return null;
}

function stripHtml(value: string | null): string | null {
  if (!value) return null;
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function asArray<T>(value: T | T[] | undefined): T[] {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}

function parseRss(channel: Record<string, unknown>): ParsedFeed {
  const title = pickText(channel.title) ?? "Untitled feed";
  const description = stripHtml(pickText(channel.description));
  const siteUrl = pickText(channel.link);

  const items = asArray(channel.item as unknown);
  const articles: Article[] = items
    .map((raw, idx) => {
      const item = raw as Record<string, unknown>;
      const link = pickText(item.link);
      const t = pickText(item.title);
      if (!link || !t) return null;
      return {
        id: pickText(item.guid) ?? `${link}-${idx}`,
        title: t,
        link,
        description: stripHtml(pickText(item.description)),
        publishedAt:
          pickText(item.pubDate) ?? pickText(item["dc:date"]) ?? null,
        author: pickText(item.author) ?? pickText(item["dc:creator"]) ?? null,
      } satisfies Article;
    })
    .filter((x): x is Article => x !== null);

  return { title, description, siteUrl, articles };
}

function parseAtom(feed: Record<string, unknown>): ParsedFeed {
  const title = pickText(feed.title) ?? "Untitled feed";
  const subtitle = stripHtml(pickText(feed.subtitle));
  const links = asArray(feed.link as unknown);
  const siteUrl =
    links
      .map((l) => l as Record<string, unknown>)
      .find((l) => l["@_rel"] === "alternate" || !l["@_rel"])?.["@_href"];

  const entries = asArray(feed.entry as unknown);
  const articles: Article[] = entries
    .map((raw, idx) => {
      const entry = raw as Record<string, unknown>;
      const entryLinks = asArray(entry.link as unknown);
      const link =
        entryLinks
          .map((l) => l as Record<string, unknown>)
          .find((l) => l["@_rel"] === "alternate" || !l["@_rel"])?.["@_href"] ??
        (typeof entry.link === "string" ? (entry.link as string) : null);
      const t = pickText(entry.title);
      if (!link || !t) return null;
      const author = entry.author as Record<string, unknown> | undefined;
      return {
        id: pickText(entry.id) ?? `${String(link)}-${idx}`,
        title: t,
        link: String(link),
        description: stripHtml(
          pickText(entry.summary) ?? pickText(entry.content)
        ),
        publishedAt:
          pickText(entry.published) ?? pickText(entry.updated) ?? null,
        author: author ? pickText(author.name) : null,
      } satisfies Article;
    })
    .filter((x): x is Article => x !== null);

  return {
    title,
    description: subtitle,
    siteUrl: typeof siteUrl === "string" ? siteUrl : null,
    articles,
  };
}

export function parseFeedXml(xml: string): ParsedFeed {
  const parsed = parser.parse(xml) as Record<string, unknown>;
  const rss = parsed.rss as Record<string, unknown> | undefined;
  if (rss?.channel) {
    return parseRss(rss.channel as Record<string, unknown>);
  }
  if (parsed.feed) {
    return parseAtom(parsed.feed as Record<string, unknown>);
  }
  if (parsed["rdf:RDF"]) {
    const rdf = parsed["rdf:RDF"] as Record<string, unknown>;
    const channel = rdf.channel as Record<string, unknown>;
    const items = asArray(rdf.item as unknown);
    return parseRss({ ...channel, item: items });
  }
  throw new Error("지원하지 않는 피드 형식입니다");
}

export async function fetchFeed(url: string): Promise<ParsedFeed> {
  const res = await fetch(url, {
    headers: {
      "user-agent": "EE-News-Reader/1.0 (+https://ee-news.app)",
      accept:
        "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
    },
    cache: "no-store",
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`피드를 불러오지 못했습니다 (HTTP ${res.status})`);
  }
  const xml = await res.text();
  return parseFeedXml(xml);
}
