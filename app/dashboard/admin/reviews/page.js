"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, fmtDate, useFetch } from "@/lib/api";
import { ConfirmDialog, Empty, Stars, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function AdminReviews() {
  const q = useFetch("/admin/reviews");
  const [del, setDel] = useState(null);
  return (<><PageTitle title="Manage Reviews" />
    <Load q={q}>{(rs) => !rs.length ? <Empty title="No reviews yet" /> : (
      <Table head={["Reviewer", "Seller", "Rating", "Comment", "Date", "Action"]}>{rs.map((r) => (
        <tr key={r._id}><td className="td">{r.reviewerName}</td><td className="td">{r.sellerName}</td><td className="td"><Stars value={r.rating} size={14} /></td><td className="td max-w-xs truncate">{r.comment || "-"}</td><td className="td">{fmtDate(r.createdAt)}</td><td className="td"><button className="btn-danger btn-sm" onClick={() => setDel(r)}>Remove</button></td></tr>))}</Table>)}</Load>
    <ConfirmDialog open={!!del} danger title="Remove this review?" text="Use this for abusive or fraudulent reviews." confirmLabel="Remove" onConfirm={async () => { try { await api(`/admin/reviews/${del._id}`, { method: "DELETE" }); toast.success("Review removed"); q.reload(); } catch (e) { toast.error(e.message); } setDel(null); }} onCancel={() => setDel(null)} />
  </>);
}
