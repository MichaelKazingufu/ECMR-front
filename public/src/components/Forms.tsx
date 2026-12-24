"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "./Icons";

const field = "mt-1 w-full rounded-xl border border-line bg-card px-4 py-3 text-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/40";
const btn = "rounded-full bg-brand px-8 py-3 font-semibold text-white shadow hover:bg-brand-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/40";

export default function Forms({ kind }: { kind: string }) {
  const ui = useTranslations("ui");
  const [notice, setNotice] = useState(false);
  const [amount, setAmount] = useState(50);
  const [monthly, setMonthly] = useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setNotice(true); };
  const L = (k: string) => <span className="text-sm font-semibold">{ui(k)}</span>;

  return (
    <form onSubmit={submit} className="mx-auto max-w-xl space-y-4 rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-8">
      {kind === "newsletter" && (<>
        <label className="block">{L("email")}<input type="email" required className={field} /></label>
        <label className="flex items-start gap-2 text-sm text-muted"><input type="checkbox" required className="mt-1" />{ui("consent")}</label>
        <button className={btn}>{ui("subscribe")}</button>
      </>)}
      {kind === "contact" && (<>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">{L("name")}<input required className={field} /></label>
          <label className="block">{L("email")}<input type="email" required className={field} /></label>
        </div>
        <label className="block">{L("subject")}<input required className={field} /></label>
        <label className="block">{L("message")}<textarea required rows={5} className={field} /></label>
        <button className={btn}>{ui("send")}</button>
      </>)}
      {kind === "tracking" && (<>
        <label className="block">{L("tracking")}<input required placeholder="ECMR-XXXX-XXXX" className={field} /></label>
        <button className={btn}>{ui("trackBtn")}</button>
      </>)}
      {kind === "petition" && (<>
        <label className="block">{L("name")}<input required className={field} /></label>
        <label className="block">{L("email")}<input type="email" required className={field} /></label>
        <label className="block">{L("country")}<input className={field} /></label>
        <label className="flex items-start gap-2 text-sm text-muted"><input type="checkbox" required className="mt-1" />{ui("consentPetition")}</label>
        <button className={`${btn} w-full bg-alert hover:bg-alert hover:brightness-110`}><span className="inline-flex items-center justify-center gap-2"><Icon name="pen" />{ui("sign")}</span></button>
      </>)}
      {kind === "donate" && (<>
        <div className="flex rounded-full border border-line p-1 text-sm font-semibold" role="group">
          {[false, true].map((m) => (
            <button type="button" key={String(m)} aria-pressed={monthly === m} onClick={() => setMonthly(m)} className={`flex-1 rounded-full px-4 py-2 ${monthly === m ? "bg-brand text-white" : "text-muted"}`}>{ui(m ? "monthly" : "once")}</button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[10, 25, 50, 100].map((a) => (
            <button type="button" key={a} aria-pressed={amount === a} onClick={() => setAmount(a)} className={`rounded-xl border px-3 py-3 font-bold ${amount === a ? "border-brand bg-soft text-brand" : "border-line"}`}>{a} $</button>
          ))}
        </div>
        <label className="block">{L("custom")}<input type="number" min={1} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className={field} /></label>
        <button className={`${btn} w-full bg-alert hover:bg-alert hover:brightness-110`}>{ui("donateBtn")} · {amount} $ {monthly ? `/ ${ui("perMonth")}` : ""}</button>
      </>)}
      {notice && <p role="status" className="rounded-xl bg-soft p-3 text-sm text-muted">{ui("mockup")}</p>}
    </form>
  );
}
