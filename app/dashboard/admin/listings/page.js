"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, taka, fmtDate, useFetch } from "@/lib/api";
import { Badge, ConfirmDialog, Empty, Pager, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function AdminListings() {
  const [f, setF] = useState({ search: "", status: "", sort: "newest" });
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(1);
  const q = useFetch(`/admin/listings?page=${page}&limit=10&status=${f.status}&sort=${f.sort}&search=${encodeURIComponent(term)}`);
  const [del, setDel] = useState(null);
  const call = async (url, method, body, ok) => { try { await api(url, { method, body }); toast.success(ok); q.reload(); } catch (e) { toast.error(e.message); } };
  return (<><PageTitle title="Manage Listings" />
    <form onSubmit={(e) => { e.preventDefault(); setPage(1); setTerm(f.search); }} className="mb-4 flex flex-wrap gap-2">
      <input className="input max-w-xs" placeholder="Search title" value={f.search} onChange={(e) => setF({ ...f, search: e.target.value })} />
      <select className="input w-40" value={f.status} onChange={(e) => { setPage(1); setF({ ...f, status: e.target.value }); }}><option value="">All statuses</option>{["pending", "approved", "rejected", "sold"].map((s) => <option key={s}>{s}</option>)}</select>
      <select className="input w-44" value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value })}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="price-asc">Price ↑</option><option value="price-desc">Price ↓</option><option value="popular">Most viewed</option></select>
      <button className="btn-primary">Search</button></form>
    <Load q={q}>{(d) => !d.items.length ? <Empty title="No listings match" /> : (<>
      <Table head={["Listing", "Seller", "Price", "Status", "Featured", "Created", "Actions"]}>{d.items.map((l) => (
        <tr key={l._id}><td className="td max-w-[14rem]"><div className="flex items-center gap-3"><img src={l.images?.[0]} alt="" className="h-10 w-12 rounded-lg object-cover" /><span className="truncate font-medium">{l.title}</span></div></td><td className="td">{l.sellerName}</td><td className="td">{taka(l.price)}</td><td className="td"><Badge>{l.status}</Badge></td><td className="td">{l.isFeatured ? "★" : "-"}</td><td className="td">{fmtDate(l.createdAt)}</td>
          <td className="td"><div className="flex flex-wrap gap-2">
            {l.status !== "approved" && l.status !== "sold" && <button className="btn-primary btn-sm" onClick={() => call(`/admin/listings/${l._id}/status`, "PATCH", { status: "approved" }, "Listing approved")}>Approve</button>}
            {l.status !== "rejected" && l.status !== "sold" && <button className="btn-outline btn-sm" onClick={() => call(`/admin/listings/${l._id}/status`, "PATCH", { status: "rejected" }, "Listing rejected")}>Reject</button>}
            <button className="btn-outline btn-sm" onClick={() => call(`/admin/listings/${l._id}/feature`, "PATCH", { isFeatured: !l.isFeatured }, l.isFeatured ? "Unfeatured" : "Featured")}>{l.isFeatured ? "Unfeature" : "Feature"}</button>
            <button className="btn-danger btn-sm" onClick={() => setDel(l)}>Remove</button></div></td></tr>))}</Table>
      <Pager page={d.page} pages={d.pages} onChange={setPage} /></>)}</Load>
    <ConfirmDialog open={!!del} danger title="Remove listing?" text={`"${del?.title}" will be removed from the marketplace.`} confirmLabel="Remove" onConfirm={async () => { await call(`/admin/listings/${del._id}`, "DELETE", undefined, "Listing removed"); setDel(null); }} onCancel={() => setDel(null)} />
  </>);
}
