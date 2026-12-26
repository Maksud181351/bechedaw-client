"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api, taka, fmtDate, useFetch } from "@/lib/api";
import { Badge, ConfirmDialog, Empty, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function MyListings() {
  const q = useFetch("/seller/listings");
  const [del, setDel] = useState(null);
  const [busy, setBusy] = useState(false);
  const remove = async () => { setBusy(true); try { await api(`/seller/listings/${del._id}`, { method: "DELETE" }); toast.success("Listing deleted"); setDel(null); q.reload(); } catch (e) { toast.error(e.message); } setBusy(false); };
  return (<><PageTitle title="My Listings" action={<Link href="/dashboard/seller/listings/create" className="btn-accent">+ Create listing</Link>} />
    <Load q={q}>{(ls) => !ls.length ? <Empty title="You haven't listed anything" text="Create your first listing — it goes live after admin approval."><Link href="/dashboard/seller/listings/create" className="btn-primary">Create listing</Link></Empty> : (
      <Table head={["Title", "Price", "Status", "Views", "Created", "Actions"]}>{ls.map((l) => (
        <tr key={l._id}><td className="td max-w-[16rem]"><div className="flex items-center gap-3"><img src={l.images?.[0]} alt="" className="h-10 w-12 rounded-lg object-cover" /><span className="truncate font-medium">{l.title}</span></div></td><td className="td">{taka(l.price)}</td><td className="td"><Badge>{l.status}</Badge></td><td className="td">{l.views}</td><td className="td">{fmtDate(l.createdAt)}</td>
          <td className="td"><div className="flex gap-2">{l.status !== "sold" && <Link href={`/dashboard/seller/listings/${l._id}/edit`} className="btn-outline btn-sm">Edit</Link>}<button onClick={() => setDel(l)} className="btn-danger btn-sm">Delete</button></div></td></tr>))}</Table>)}</Load>
    <ConfirmDialog open={!!del} danger busy={busy} title="Delete this listing?" text="It will be removed from the marketplace. Past orders keep their records." confirmLabel="Delete" onConfirm={remove} onCancel={() => setDel(null)} />
  </>);
}
