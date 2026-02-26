import { WikiSearchResponse, WikiSummary } from "../types/wikipedia";

const WIKI_SEARCH_URL =
  "https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*";
const WIKI_SUMMARY_URL = "https://en.wikipedia.org/api/rest_v1/page/summary/";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "CameraFinder",
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText} - ${text}`);
  }

  return (await res.json()) as T;
}

export async function fetchBestWikipediaSummary(query: string): Promise<WikiSummary | null> {
  const searchUrl = `${WIKI_SEARCH_URL}&srlimit=1&srsearch=${encodeURIComponent(query)}`;
  const searchData = await fetchJson<WikiSearchResponse>(searchUrl);

  const first = searchData.query?.search?.[0];
  if (!first?.title) return null;

  const title = first.title.replace(/ /g, "_");
  const summaryUrl = `${WIKI_SUMMARY_URL}${encodeURIComponent(title)}`;

  const summary = await fetchJson<WikiSummary>(summaryUrl);
  if (!summary?.title) return null;

  return summary;
}