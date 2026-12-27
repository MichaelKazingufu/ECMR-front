/* eslint-disable @typescript-eslint/no-explicit-any */
import pagesFr from "../../messages/pages.json";
import pagesEn from "../../messages/pages.en.json";

export type Item = { title: string; text?: string; image?: string; tag?: string; meta?: string; href?: string };
export type Block = { type: string; title?: string; text?: string; tone?: "soft"; [k: string]: any };
export type PageDef = {
  crumb?: string;
  collection?: string;
  sample?: boolean;
  card?: Item;
  hero: { eyebrow?: string; title: string; text?: string; image?: string };
  blocks: Block[];
};

function mergeLocalizedContent(base: any, over: any): any {
  if (over === undefined) return base;
  if (Array.isArray(over)) {
    const original = Array.isArray(base) ? base : [];
    return Array.from({ length: Math.max(original.length, over.length) }, (_, index) =>
      index < over.length ? mergeLocalizedContent(original[index], over[index]) : original[index],
    );
  }
  if (over && typeof over === "object") {
    const merged = { ...(base ?? {}) };
    for (const key of Object.keys(over)) merged[key] = mergeLocalizedContent(base?.[key], over[key]);
    return merged;
  }
  return over;
}

/** Contenu des pages (messages/pages.json = français ; pages.en.json = traductions anglaises, avec repli sur le français). */
export function getPages(locale: string): Record<string, PageDef> {
  return (locale === "en" ? mergeLocalizedContent(pagesFr, pagesEn) : pagesFr) as any;
}

export const pageKeys = () => Object.keys(pagesFr).filter((k) => !k.startsWith("_"));
export const labelOf = (p?: PageDef) => p?.crumb ?? p?.hero.title ?? "";
export const pageCrumbs = (pages: Record<string, PageDef>, key: string, aidLabel: string) => {
  const segments = key.split("/");
  return segments.map((segment, index) => {
    const path = segments.slice(0, index + 1).join("/");
    if (path === "aide") return { label: aidLabel, href: "/aide" };
    return {
      label: labelOf(pages[path]) || segment,
      href: index < segments.length - 1 && pages[path] ? `/${path}` : undefined,
    };
  });
};

/** Vrai quand la page « direct » déclare une diffusion en cours (status: "live"). */
export const liveNow = (pages: Record<string, PageDef>) => !!pages.direct?.blocks.some((b) => b.type === "live" && b.status === "live");
