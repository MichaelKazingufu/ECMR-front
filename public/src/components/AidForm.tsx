"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CHANNELS, NEED_TYPES } from "@/lib/validation";

const field = "mt-1 w-full rounded-xl border border-line bg-card px-4 py-3 text-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/40";

export default function AidForm() {
  const t = useTranslations("aid.form");
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [tracking, setTracking] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      const res = await fetch("/api/aide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.status === 201) {
        setTracking((await res.json()).tracking);
        return;
      }
      setError(res.status === 400 ? t("errorInvalid") : res.status === 429 ? t("errorLimit") : t("errorServer"));
    } catch {
      setError(t("errorServer"));
    }
    setState("error");
  }

  if (tracking) {
    return (
      <div role="status" className="rounded-2xl border border-brand bg-soft p-6">
        <p className="font-semibold">{t("success")}</p>
        <p className="mt-2 text-2xl font-extrabold tracking-wider text-brand">{tracking}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-alert/40 bg-card p-4 text-sm">
        <p className="max-w-md text-muted">{t("warning")}</p>
        <button type="button" onClick={() => window.location.replace("https://www.wikipedia.org")} className="rounded-full bg-alert px-4 py-2 font-semibold text-white">{t("quickExit")}</button>
      </div>
      <label className="block text-sm font-semibold">{t("needType")}
        <select name="needType" required className={field} defaultValue="emergency">
          {NEED_TYPES.map((n) => <option key={n} value={n}>{t(`needs.${n}`)}</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold">{t("province")}
        <input name="province" required minLength={2} maxLength={80} autoComplete="off" className={field} />
      </label>
      <label className="block text-sm font-semibold">{t("name")}
        <input name="name" maxLength={120} autoComplete="off" className={field} />
      </label>
      <label className="block text-sm font-semibold">{t("description")}
        <textarea name="description" required minLength={20} maxLength={4000} rows={6} className={field} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">{t("channel")}
          <select name="contactChannel" className={field} defaultValue="signal">
            {CHANNELS.map((c) => <option key={c} value={c}>{t(`channels.${c}`)}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">{t("contactValue")}
          <input name="contactValue" required minLength={3} maxLength={120} autoComplete="off" className={field} />
        </label>
      </div>
      {/* Champ piège anti-robots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {state === "error" && <p role="alert" className="text-sm font-semibold text-alert">{error}</p>}
      <button disabled={state === "sending"} className="rounded-full bg-brand px-8 py-3 font-semibold text-white shadow hover:bg-brand-dark disabled:opacity-60 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/40">
        {state === "sending" ? t("sending") : t("submit")}
      </button>
    </form>
  );
}
