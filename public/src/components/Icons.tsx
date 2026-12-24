/** Icônes SVG simples et pastille « direct » ; composants purs, utilisables côté serveur comme côté client. */
export function Icon({ name, className = "h-5 w-5" }: { name: "play" | "doc" | "pen"; className?: string }) {
  const common = { viewBox: "0 0 24 24", className, "aria-hidden": true as const };
  if (name === "play") return (<svg {...common} fill="currentColor"><path d="M8 5v14l11-7z" /></svg>);
  if (name === "doc") return (<svg {...common} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>);
  return (<svg {...common} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>);
}

/** Pastille : clignote en rouge uniquement quand un direct est réellement en cours, sinon reste grise. */
export function LiveDot({ live, onDark = false }: { live: boolean; onDark?: boolean }) {
  const c = live ? (onDark ? "bg-white" : "bg-alert") : onDark ? "bg-white/60" : "bg-muted";
  return (
    <span aria-hidden className="relative flex h-2.5 w-2.5">
      {live && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${c}`} />}
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${c}`} />
    </span>
  );
}
