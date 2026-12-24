"use client";

import type { Resource } from "@/types/external-content";
import { useTranslations } from "next-intl";

export default function ResourcesCollection({
  items,
  emptyMessage,
  errorMessage,
}: {
  items: Resource[];
  emptyMessage: string;
  errorMessage?: string;
}) {
  const ui = useTranslations("ui");

  if (errorMessage) {
    return <p role="alert" className="rounded-2xl border border-line bg-card p-6 text-center text-muted">{errorMessage}</p>;
  }
  if (!items.length) {
    return <div className="space-y-4 text-lg leading-relaxed text-muted">{emptyMessage}</div>;
  }

  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-card">
      {items.map((resource) => (
        <li key={resource.id} className="flex items-center justify-between gap-4 p-4">
          <div>
            {resource.category && <p className="text-xs font-semibold uppercase text-alert">{resource.category}</p>}
            <p className="font-semibold">{resource.title}</p>
            <p className="mt-1 text-sm text-muted">{resource.description}</p>
            {(resource.fileType || resource.updatedAt) && <p className="mt-1 text-xs text-muted">{resource.fileType}{resource.fileType && resource.updatedAt ? " · " : ""}{resource.updatedAt}</p>}
          </div>
          {resource.fileUrl && <a href={resource.fileUrl} target="_blank" rel="noreferrer" className="shrink-0 rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-soft">{ui("download")}</a>}
        </li>
      ))}
    </ul>
  );
}
