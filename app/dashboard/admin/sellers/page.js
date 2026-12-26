"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, fmtDate, taka, useFetch } from "@/lib/api";
import { Badge, ConfirmDialog, Empty, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function Sellers() {
  const [status, setStatus] = useState("");
  const q = useFetch(`/admin/sellers${status ? `?status=${status}` : ""}`);
  const [confirm, setConfirm] = useState(null);
  const [detail, setDetail] = useState(null);
  const run = async () => { try { await api(confirm.url, { method: "PATCH" }); toast.success(confirm.done); setConfirm(null); q.reload(); } catch (e) { toast.error(e.message); } };
  const act = (s, a, title, done, danger) => setConfirm({ title, text: `${s.name} (${s.businessName || "no business name"})`, url: `/admin/sellers/${s._id}/${a}`, done, danger });
  return (<><PageTitle title="Manage Sellers" />
    <div className="mb-4 flex gap-2">{["", "pending", "approved", "rejected"].map((s) => <button key={s} onClick={() => setStatus(s)} className={`btn-sm rounded-full ${status === s ? "btn-primary" : "btn-outline"} btn`}>{s || "All"}</button>)}</div>
    <Load q={q}>{(sellers) => !sellers.length ? <Empty title="No sellers in this view" /> : (
      <Table head={["Seller", "Business", "Status", "Listings", "Sales", "Applied", "Actions"]}>{sellers.map((s) => (
        <tr key={s._id}><td className="td font-medium">{s.name}<br /><span className="text-xs text-ink/50">{s.email}</span></td><td className="td max-w-[14rem]"><p className="truncate font-medium">{s.businessName || "-"}</p><p className="line-clamp-2 text-xs text-ink/60">{s.businessDescription}</p>{s.application?.nidOrDocument && <a href={s.application.nidOrDocument} target="_blank" rel="noreferrer" className="text-xs text-jade underline">View document</a>}</td>
          <td className="td"><Badge>{s.sellerStatus}</Badge></td><td className="td">{s.listingCount}</td><td className="td">{s.salesCount} · {taka(s.salesTotal)}</td><td className="td">{fmtDate(s.application?.createdAt || s.createdAt)}</td>
          <td className="td"><div className="flex flex-wrap gap-2">
            {s.sellerStatus === "pending" && <><button className="btn-primary btn-sm" onClick={() => act(s, "approve", "Approve seller?", "Seller approved")}>Approve</button><button className="btn-danger btn-sm" onClick={() => act(s, "reject", "Reject application?", "Application rejected", true)}>Reject</button></>}
            {s.sellerStatus === "approved" && <button className="btn-danger btn-sm" onClick={() => act(s, "suspend", "Suspend seller?", "Seller suspended", true)}>Suspend</button>}
            {s.sellerStatus === "rejected" && <button className="btn-outline btn-sm" onClick={() => act(s, "approve", "Approve seller?", "Seller approved")}>Approve</button>}
            <button className="btn-outline btn-sm" onClick={async () => setDetail({ s, ...(await api(`/admin/sellers/${s._id}/details`)) })}>Details</button></div></td></tr>))}</Table>)}</Load>
    {detail && <div className="fixed inset-0 z-[100] grid place-items-center bg-jade-deep/50 p-4"><div className="card max-h-[85vh] w-full max-w-xl overflow-y-auto p-6"><h3 className="text-xl font-bold">{detail.s.name}</h3><h4 className="mt-3 font-bold">Listings ({detail.listings.length})</h4><ul className="mt-1 space-y-1 text-sm">{detail.listings.map((l) => <li key={l._id} className="flex justify-between"><span className="truncate">{l.title}</span><Badge>{l.status}</Badge></li>)}</ul><h4 className="mt-3 font-bold">Sales ({detail.sales.length})</h4><ul className="mt-1 space-y-1 text-sm">{detail.sales.map((o) => <li key={o._id} className="flex justify-between"><span className="truncate">{o.listingTitle}</span><span>{taka(o.amount)}</span></li>)}</ul><button className="btn-outline mt-5" onClick={() => setDetail(null)}>Close</button></div></div>}
    <ConfirmDialog open={!!confirm} {...confirm} onConfirm={run} onCancel={() => setConfirm(null)} />
  </>);
}
