"use client";
import { Star, Loader2, Inbox } from "lucide-react";
import { motion } from "framer-motion";

const TONES = {
  approved: "bg-emerald-100 text-emerald-800", active: "bg-emerald-100 text-emerald-800", paid: "bg-emerald-100 text-emerald-800", delivered: "bg-emerald-100 text-emerald-800", confirmed: "bg-sky-100 text-sky-800",
  pending: "bg-amber-100 text-amber-800", unpaid: "bg-amber-100 text-amber-800", shipped: "bg-indigo-100 text-indigo-800",
  rejected: "bg-red-100 text-red-700", cancelled: "bg-red-100 text-red-700", failed: "bg-red-100 text-red-700", banned: "bg-red-100 text-red-700",
  sold: "bg-slate-200 text-slate-700", refunded: "bg-purple-100 text-purple-800",
};
export const Badge = ({ children, tone }) => <span className={`badge ${TONES[tone || String(children).toLowerCase()] || "bg-jade-soft text-jade-dark"}`}>{children}</span>;

export const Spinner = ({ className = "" }) => <Loader2 className={`animate-spin ${className}`} size={18} />;
export const PageLoader = () => <div className="flex min-h-[40vh] items-center justify-center text-jade"><Spinner className="h-8 w-8" /></div>;

export const Stars = ({ value = 0, size = 16 }) => (
  <span className="inline-flex" aria-label={`${value} out of 5`}>
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} className={i <= Math.round(value) ? "fill-marigold text-marigold" : "text-ink/20"} />)}
  </span>
);

export const Empty = ({ title = "Nothing here yet", text, children }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-jade/25 bg-white/60 px-6 py-14 text-center">
    <Inbox className="mb-3 text-jade/50" size={36} />
    <h3 className="text-lg font-semibold">{title}</h3>
    {text && <p className="mt-1 max-w-sm text-sm text-ink/60">{text}</p>}
    {children && <div className="mt-4">{children}</div>}
  </div>
);
export const ErrorBox = ({ message, onRetry }) => (
  <div className="rounded-2xl border border-clay/30 bg-clay/5 p-6 text-center">
    <p className="font-medium text-clay">{message || "Something went wrong"}</p>
    {onRetry && <button onClick={onRetry} className="btn-outline btn-sm mt-3">Try again</button>}
  </div>
);
export const Fade = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay }}>{children}</motion.div>
);
export const SectionHead = ({ eyebrow, title, text, action }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      {eyebrow && <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-marigold-dark">{eyebrow}</p>}
      <h2 className="text-3xl font-bold text-jade-deep">{title}</h2>
      {text && <p className="mt-2 max-w-xl text-ink/60">{text}</p>}
    </div>
    {action}
  </div>
);
export function ConfirmDialog({ open, title, text, confirmLabel = "Confirm", danger, onConfirm, onCancel, busy }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-jade-deep/50 p-4" role="dialog" aria-modal="true">
      <div className="card w-full max-w-md p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-sm text-ink/70">{text}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button className="btn-outline" onClick={onCancel}>Cancel</button>
          <button className={danger ? "btn-danger" : "btn-primary"} onClick={onConfirm} disabled={busy}>{busy && <Spinner />}{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
export const Table = ({ head, children }) => (
  <div className="card overflow-x-auto"><table className="w-full min-w-[640px]"><thead className="border-b border-jade/10 bg-jade-soft/50"><tr>{head.map((h) => <th key={h} className="th">{h}</th>)}</tr></thead><tbody className="divide-y divide-jade/10">{children}</tbody></table></div>
);
export const Pager = ({ page, pages, onChange }) => pages > 1 && (
  <div className="mt-6 flex items-center justify-center gap-3">
    <button className="btn-outline btn-sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
    <span className="text-sm">Page {page} of {pages}</span>
    <button className="btn-outline btn-sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button>
  </div>
);
