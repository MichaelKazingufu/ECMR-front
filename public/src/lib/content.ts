/* eslint-disable @typescript-eslint/no-explicit-any */
import pagesFr from "../../messages/pages.json";
import pagesEn from "../../messages/pages.en.json";
import { deepMerge } from "./merge";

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

/** Contenu des pages (messages/pages.json = français ; pages.en.json = traductions anglaises, avec repli sur le français). */
export function getPages(locale: string): Record<string, PageDef> {
  return (locale === "en" ? deepMerge(pagesFr, pagesEn) : pagesFr) as any;
}

export const pageKeys = () => Object.keys(pagesFr).filter((k) => !k.startsWith("_"));
export const labelOf = (p?: PageDef) => p?.crumb ?? p?.hero.title ?? "";

/** Vrai quand la page « direct » déclare une diffusion en cours (status: "live"). */
export const liveNow = (pages: Record<string, PageDef>) => !!pages.direct?.blocks.some((b) => b.type === "live" && b.status === "live");
