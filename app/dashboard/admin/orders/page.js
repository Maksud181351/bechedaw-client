"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, taka, fmtDate, useFetch } from "@/lib/api";
import { Badge, ConfirmDialog, Empty, Pager, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function AdminOrders() {
  const [f, setF] = useState({ search: "", status: "", paymentStatus: "", from: "", to: "" });
  const [applied, setApplied] = useState(f);
  const [page, setPage] = useState(1);
  const qs = new URLSearchParams({ ...Object.fromEntries(Object.entries(applied).filter(([, v]) => v)), page, limit: 10 }).toString();
  const q = useFetch(`/admin/orders?${qs}`);
  const [ref, setRef] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (<><PageTitle title="Manage Orders" />
    <form onSubmit={(e) => { e.preventDefault(); setPage(1); setApplied(f); }} className="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
      <input className="input lg:col-span-2" placeholder="Order ID, buyer or seller" value={f.search} onChange={set("search")} />
      <select className="input" value={f.status} onChange={set("status")}><option value="">Any status</option>{["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"].map((s) => <option key={s}>{s}</option>)}</select>
      <select className="input" value={f.paymentStatus} onChange={set("paymentStatus")}><option value="">Any payment</option>{["unpaid", "paid", "failed", "refunded"].map((s) => <option key={s}>{s}</option>)}</select>
      <input type="date" className="input" value={f.from} onChange={set("from")} aria-label="From date" /><input type="date" className="input" value={f.to} onChange={set("to")} aria-label="To date" />
      <button className="btn-primary sm:col-span-2 lg:col-span-1">Filter</button></form>
    <Load q={q}>{(d) => !d.items.length ? <Empty title="No orders found" /> : (<>
      <Table head={["Order", "Item", "Buyer", "Seller", "Amount", "Payment", "Status", "Date", "Action"]}>{d.items.map((o) => (
        <tr key={o._id}><td className="td font-mono text-xs">#{o._id.slice(-6)}</td><td className="td max-w-[10rem] truncate">{o.listingTitle}</td><td className="td">{o.buyerName}</td><td className="td">{o.sellerName}</td><td className="td">{taka(o.amount)}</td><td className="td"><Badge>{o.paymentStatus}</Badge></td><td className="td"><Badge>{o.status}</Badge></td><td className="td">{fmtDate(o.createdAt)}</td>
          <td className="td">{o.paymentStatus === "paid" && <button className="btn-danger btn-sm" onClick={() => setRef(o)}>Refund</button>}</td></tr>))}</Table>
      <Pager page={d.page} pages={d.pages} onChange={setPage} /></>)}</Load>
    <ConfirmDialog open={!!ref} danger title="Refund this order?" text={`${taka(ref?.amount)} will be returned to the buyer via Stripe and the listing re-opened.`} confirmLabel="Refund" onConfirm={async () => { try { await api(`/admin/orders/${ref._id}/refund`, { method: "PATCH" }); toast.success("Order refunded"); q.reload(); } catch (e) { toast.error(e.message); } setRef(null); }} onCancel={() => setRef(null)} />
  </>);
}
