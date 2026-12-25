"use client"

import { useEffect, useState } from "react"
import { Download, FileText, Loader2 } from "lucide-react"
import { useTranslations } from "next-intl"
import { getDownloadUrl, getRapports } from "@/lib/api/next-server-api"
import type { ReportDocument } from "@/types/external-content"

export function ReportList() {
  const t = useTranslations("ReportsPage")
  const [reports, setReports] = useState<ReportDocument[]>([])
  const [loading, setLoading] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)
  const [hasError, setHasError] = useState(false)

  const handleDownload = async (reportId: string, fileName: string)=>{
    try {
        setIsDownloading(true)
        const getUrl = await getDownloadUrl(reportId)
        // 2. Create a temporary link and trigger the browser download
        const link = document.createElement('a');
        link.href = getUrl.downloadUrl
        link.setAttribute('download', fileName); 
        document.body.appendChild(link);
        link.click();
        
        // Clean up
        document.body.removeChild(link);
        setIsDownloading(false)
    } catch (error) {
        alert('error occured when downloading')
        setIsDownloading(false)
    }
  }

  useEffect(() => {
    async function loadReports() {
      try {
        const result = await getRapports()
        console.log("result ",result)
        setReports(result)
      } catch {
        setHasError(true)
      } finally {
        setLoading(false)
      }
    }

    loadReports()
  }, [])

  return (
    <section className="w-full" aria-labelledby="reports-title">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-alert">
            {t("eyebrow")}
          </p>
          <h2 id="reports-title" className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {t("title")}
          </h2>
        </div>

        {loading && (
          <div role="status" className="space-y-5">
            <div className="flex items-center gap-3 text-sm font-medium text-muted">
              <Loader2 className="h-5 w-5 animate-spin text-brand" />
              <span>{t("loading")}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className="h-36 animate-pulse rounded-2xl border border-line bg-card" />
              ))}
            </div>
          </div>
        )}

        {!loading && (hasError || reports.length === 0) && (
          <p role={hasError ? "alert" : "status"} className="rounded-2xl border border-dashed border-line bg-card px-6 py-12 text-center text-muted">
            {hasError ? t("error") : t("empty")}
          </p>
        )}

        {!loading && !hasError && reports.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {reports.map((report) => (
              <article
                key={report.id}
                className="group flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-line bg-card p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg sm:p-6"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 pt-1">
                    <h3 className="break-words text-base font-bold leading-snug text-ink sm:text-lg" title={report.fileName}>
                      {report.fileName}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => handleDownload(report.id, report.fileName)}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-bold text-white transition hover:bg-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={isDownloading}
                >
                  {isDownloading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  {t("download")}
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}