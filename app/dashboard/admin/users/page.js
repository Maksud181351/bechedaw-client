"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, fmtDate, taka, useFetch } from "@/lib/api";
import { Badge, ConfirmDialog, Empty, Pager, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function Users() {
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(1);
  const q = useFetch(`/admin/users?page=${page}&limit=10&search=${encodeURIComponent(term)}`);
  const [view, setView] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const run = async () => { try { await api(confirm.url, { method: "PATCH", body: confirm.body }); toast.success(confirm.done); setConfirm(null); q.reload(); } catch (e) { toast.error(e.message); } };
  const open = async (u) => { try { setView(await api(`/admin/users/${u._id}`)); } catch (e) { toast.error(e.message); } };
  return (<><PageTitle title="Manage Users" />
    <form onSubmit={(e) => { e.preventDefault(); setPage(1); setTerm(search); }} className="mb-4 flex max-w-md gap-2"><input className="input" placeholder="Search name or email" value={search} onChange={(e) => setSearch(e.target.value)} /><button className="btn-primary">Search</button></form>
    <Load q={q}>{(d) => !d.items.length ? <Empty title="No users found" /> : (<>
      <Table head={["Name", "Email", "Role", "Joined", "Status", "Actions"]}>{d.items.map((u) => (
        <tr key={u._id}><td className="td font-medium">{u.name}</td><td className="td">{u.email}</td><td className="td"><Badge tone="approved">{u.role}</Badge></td><td className="td">{fmtDate(u.createdAt)}</td><td className="td">{u.isBanned ? <Badge tone="banned">banned</Badge> : <Badge tone="active">active</Badge>}</td>
          <td className="td"><div className="flex flex-wrap gap-2"><button className="btn-outline btn-sm" onClick={() => open(u)}>View</button>{u.role === "user" && <>
            <button className="btn-outline btn-sm" onClick={() => setConfirm({ title: "Promote to seller?", text: `${u.name} will become an approved seller.`, url: `/admin/users/${u._id}/promote`, done: "User promoted" })}>Promote</button>
            <button className={u.isBanned ? "btn-primary btn-sm" : "btn-danger btn-sm"} onClick={() => setConfirm({ title: u.isBanned ? "Unban user?" : "Ban user?", text: u.isBanned ? "They'll regain access." : "They will lose access immediately.", danger: !u.isBanned, url: `/admin/users/${u._id}/ban`, body: { isBanned: !u.isBanned }, done: u.isBanned ? "User unbanned" : "User banned" })}>{u.isBanned ? "Unban" : "Ban"}</button></>}</div></td></tr>))}</Table>
      <Pager page={d.page} pages={d.pages} onChange={setPage} /></>)}</Load>
    {view && <div className="fixed inset-0 z-[100] grid place-items-center bg-jade-deep/50 p-4"><div className="card max-h-[85vh] w-full max-w-lg overflow-y-auto p-6"><h3 className="text-xl font-bold">{view.user.name}</h3><p className="text-sm text-ink/60">{view.user.email} · {view.user.phone || "no phone"}</p><h4 className="mt-4 font-bold">Orders ({view.orders.length})</h4>{view.orders.length ? <ul className="mt-2 space-y-2 text-sm">{view.orders.map((o) => <li key={o._id} className="flex justify-between"><span className="truncate">{o.listingTitle}</span><span>{taka(o.amount)} <Badge>{o.status}</Badge></span></li>)}</ul> : <p className="text-sm text-ink/50">No orders.</p>}<button className="btn-outline mt-5" onClick={() => setView(null)}>Close</button></div></div>}
    <ConfirmDialog open={!!confirm} {...confirm} onConfirm={run} onCancel={() => setConfirm(null)} />
  </>);
}
