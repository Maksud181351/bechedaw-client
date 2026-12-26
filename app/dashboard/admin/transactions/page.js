"use client";
import { useFetch, taka, fmtDate } from "@/lib/api";
import { Badge, Empty, Table } from "@/components/ui";
import { Load, PageTitle, Stat } from "@/components/dash";
export default function Transactions() {
  const q = useFetch("/admin/transactions");
  return (<><PageTitle title="Transactions" sub="All payment records" />
    <Load q={q}>{(d) => (<div className="space-y-5"><div className="max-w-xs"><Stat label="Platform revenue" value={taka(d.revenue)} tone="gold" /></div>
      {!d.items.length ? <Empty title="No transactions yet" /> : <Table head={["Transaction ID", "Order", "Buyer", "Seller", "Amount", "Method", "Status", "Date"]}>{d.items.map((t) => (
        <tr key={t._id}><td className="td max-w-[11rem] truncate font-mono text-xs">{t.transactionId}</td><td className="td font-mono text-xs">#{String(t.orderId).slice(-6)}</td><td className="td">{t.buyerName}</td><td className="td">{t.sellerName}</td><td className="td">{taka(t.amount)}</td><td className="td capitalize">{t.method}</td><td className="td"><Badge>{t.status}</Badge></td><td className="td">{fmtDate(t.createdAt)}</td></tr>))}</Table>}</div>)}</Load></>);
}
