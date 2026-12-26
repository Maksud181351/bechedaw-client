"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, taka, fmtDate, useFetch } from "@/lib/api";
import { Badge, Empty, Spinner, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function Sales() {
  const q = useFetch("/seller/sales");
  const [busy, setBusy] = useState(null);
  const ship = async (id) => { setBusy(id); try { await api(`/seller/orders/${id}/ship`, { method: "PATCH" }); toast.success("Marked as shipped"); q.reload(); } catch (e) { toast.error(e.message); } setBusy(null); };
  return (<><PageTitle title="My Sales" sub="Orders placed on your listings. The buyer marks delivery once received." />
    <Load q={q}>{(o) => !o.length ? <Empty title="No sales yet" /> : (
      <Table head={["Order", "Item", "Buyer", "Amount", "Payment", "Status", "Date", "Action"]}>{o.map((x) => (
        <tr key={x._id}><td className="td font-mono text-xs">#{x._id.slice(-6)}</td><td className="td max-w-[12rem] truncate">{x.listingTitle}</td><td className="td">{x.buyerName}<br /><span className="text-xs text-ink/50">{x.shippingAddress?.phone}</span></td><td className="td">{taka(x.amount)}</td><td className="td"><Badge>{x.paymentStatus}</Badge></td><td className="td"><Badge>{x.status}</Badge></td><td className="td">{fmtDate(x.createdAt)}</td>
          <td className="td">{x.status === "confirmed" && <button className="btn-primary btn-sm" disabled={busy === x._id} onClick={() => ship(x._id)}>{busy === x._id ? <Spinner /> : "Mark shipped"}</button>}</td></tr>))}</Table>)}</Load></>);
}
