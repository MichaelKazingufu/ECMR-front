export interface Story {
  id: string;
  title: string;
  summary: string;
  author?: string;
  category?: string;
  imageUrl?: string;
  publishedAt?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  slug: string;
  content: string
  category: string
  thumbnail: string;
  contentType: 'TEXT' | 'VIDEO'
  publishedAt: string;
  views: string
}

export interface NewsSummary {
  id: string;
  title: string;
  summary: string;
  category?: string;
  imageUrl?: string;
  publishedAt?: string;
}

export interface ReportDocument {
  id: string;
  fileName: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category?: string;
  fileUrl?: string;
  fileType?: string;
  updatedAt?: string;
}

export type ApiLoadError =
  | { kind: "not-configured"; variable: string }
  | { kind: "invalid-endpoint"; variable: string }
  | { kind: "request-failed" }
  | { kind: "http-error"; status: number }
  | { kind: "invalid-response" };

export interface ApiCollection<T> {
  items: T[];
  error?: ApiLoadError;
}
