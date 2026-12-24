import "server-only";
import { z } from "zod";
import type { ApiCollection, ApiLoadError, NewsArticle, Resource, Story } from "@/types/external-content";

const httpUrl = z.string().url().refine((value) => /^https?:\/\//i.test(value));
const endpointSchema = httpUrl;

const storySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string(),
  author: z.string().optional(),
  category: z.string().optional(),
  imageUrl: z.string().optional(),
  publishedAt: z.string().optional(),
});

const newsArticleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string(),
  category: z.string().optional(),
  imageUrl: z.string().optional(),
  publishedAt: z.string().optional(),
});

const resourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  category: z.string().optional(),
  fileUrl: httpUrl.optional(),
  fileType: z.string().optional(),
  updatedAt: z.string().optional(),
});

async function fetchCollection<T>(
  endpoint: string | undefined,
  variable: string,
  source: string,
  schema: z.ZodType<T>,
  locale: string,
): Promise<ApiCollection<T>> {
  if (!endpoint) {
    const error: ApiLoadError = { kind: "not-configured", variable };
    console.error(`${source}: ${variable} is not configured`);
    return { items: [], error };
  }

  if (!endpointSchema.safeParse(endpoint).success) {
    const error: ApiLoadError = { kind: "invalid-endpoint", variable };
    console.error(`${source}: ${variable} must be an absolute HTTP(S) URL`);
    return { items: [], error };
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      cache: "no-store",
      headers: { Accept: "application/json", "Accept-Language": locale },
    });
  } catch (error) {
    console.error(`${source}: external API request failed`, error instanceof Error ? error.name : "Unknown error");
    return { items: [], error: { kind: "request-failed" } };
  }

  if (!response.ok) {
    console.error(`${source}: external API responded with HTTP ${response.status}`);
    return { items: [], error: { kind: "http-error", status: response.status } };
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    console.error(`${source}: external API returned invalid JSON`, error instanceof Error ? error.name : "Unknown error");
    return { items: [], error: { kind: "invalid-response" } };
  }

  const parsed = z.array(schema).safeParse(payload);
  if (!parsed.success) {
    const issues = parsed.error.issues.map(({ code, path }) => ({ code, path }));
    console.error(`${source}: external API response did not match the expected array format`, issues);
    return { items: [], error: { kind: "invalid-response" } };
  }

  return { items: parsed.data };
}

export function getStories(locale: string): Promise<ApiCollection<Story>> {
  return fetchCollection(process.env.STORIES_API_URL, "STORIES_API_URL", "Stories", storySchema, locale);
}

export function getNews(locale: string): Promise<ApiCollection<NewsArticle>> {
  return fetchCollection(process.env.NEWS_API_URL, "NEWS_API_URL", "News", newsArticleSchema, locale);
}

export function getResources(locale: string): Promise<ApiCollection<Resource>> {
  return fetchCollection(process.env.RESOURCES_API_URL, "RESOURCES_API_URL", "Resources", resourceSchema, locale);
}

export function apiLoadErrorMessage(locale: string, error: ApiLoadError): string {
  if (locale === "fr") {
    if (error.kind === "not-configured") return `La variable ${error.variable} n’est pas configurée.`;
    if (error.kind === "invalid-endpoint") return `La variable ${error.variable} doit contenir une URL HTTP(S) valide.`;
    if (error.kind === "http-error") return `L’API a répondu avec le statut HTTP ${error.status}.`;
    if (error.kind === "invalid-response") return "La réponse de l’API ne respecte pas le format attendu.";
    return "L’API est temporairement inaccessible.";
  }

  if (error.kind === "not-configured") return `The ${error.variable} variable is not configured.`;
  if (error.kind === "invalid-endpoint") return `The ${error.variable} variable must be a valid HTTP(S) URL.`;
  if (error.kind === "http-error") return `The API responded with HTTP status ${error.status}.`;
  if (error.kind === "invalid-response") return "The API response does not match the expected format.";
  return "The API is temporarily unavailable.";
}
