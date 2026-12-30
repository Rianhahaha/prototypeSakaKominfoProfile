export const NEWS_SITE_URL = "https://berita.sakakominfosleman.or.id/";

const NEWS_HOST = "berita.sakakominfosleman.or.id";

const NEWS_API_URL =
  "https://berita.sakakominfosleman.or.id/wp-json/wp/v2/posts?_embed=wp:featuredmedia&_fields=id,date,link,title,excerpt,_links,_embedded&per_page=3";

export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  link: string;
  image: string | null;
  publishedAt: string;
  publishedLabel: string;
}

interface WpMedia {
  source_url?: string;
  media_details?: {
    sizes?: Record<string, { source_url?: string }>;
  };
}

interface WpPost {
  id?: number;
  date?: string;
  link?: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  _embedded?: {
    "wp:featuredmedia"?: WpMedia[];
  };
}

function isNewsHostUrl(value: unknown): value is string {
  if (typeof value !== "string" || !value) return false;

  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === NEWS_HOST;
  } catch {
    return false;
  }
}

function toPlainText(html: string): string {
  if (!html) return "";

  const parsed = new DOMParser().parseFromString(html, "text/html");
  return (parsed.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;

  const slice = text.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(" ");
  const shortened = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice;

  return `${shortened.trim()}…`;
}

function getFeaturedImage(media: WpMedia | undefined): string | null {
  if (!media) return null;

  const candidates = [
    media.media_details?.sizes?.medium_large?.source_url,
    media.media_details?.sizes?.large?.source_url,
    media.media_details?.sizes?.full?.source_url,
    media.source_url,
  ];

  for (const candidate of candidates) {
    if (isNewsHostUrl(candidate)) return candidate;
  }

  return null;
}

function formatPublishedDate(
  rawDate: unknown,
): Pick<NewsItem, "publishedAt" | "publishedLabel"> | null {
  if (typeof rawDate !== "string" || !rawDate) return null;

  const hasTimezone = /(?:Z|[+-]\d{2}:\d{2})$/.test(rawDate);
  const date = new Date(hasTimezone ? rawDate : `${rawDate}+07:00`);

  if (Number.isNaN(date.getTime())) return null;

  return {
    publishedAt: date.toISOString(),
    publishedLabel: new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }).format(date),
  };
}

function mapPost(post: WpPost): NewsItem | null {
  const link = post.link;
  if (!isNewsHostUrl(link)) return null;

  const title = toPlainText(post.title?.rendered ?? "");
  if (!title) return null;

  const published = formatPublishedDate(post.date);
  if (!published) return null;

  const media = post._embedded?.["wp:featuredmedia"]?.[0];

  return {
    id: typeof post.id === "number" ? post.id : 0,
    title,
    excerpt: truncate(toPlainText(post.excerpt?.rendered ?? ""), 150),
    link,
    image: getFeaturedImage(media),
    ...published,
  };
}

export async function fetchLatestNews(signal?: AbortSignal): Promise<NewsItem[]> {
  const response = await fetch(NEWS_API_URL, {
    signal,
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch latest news: ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error("Unexpected response format from the news API");
  }

  const items = payload.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];

    const item = mapPost(entry as WpPost);
    return item ? [item] : [];
  });

  if (items.length === 0) {
    throw new Error("No news items available");
  }

  return items.slice(0, 3);
}
