"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api, uploadImage, useFetch } from "@/lib/api";
import { Badge, ConfirmDialog, Empty, Spinner, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
const blank = { name: "", description: "", image: "", isActive: true };
export default function Categories() {
  const q = useFetch("/admin/categories");
  const [f, setF] = useState(null);
  const [del, setDel] = useState(null);
  const [busy, setBusy] = useState(false);
  const save = async (e) => {
    e.preventDefault();
    if (!f.name.trim()) return toast.error("Name is required");
    setBusy(true);
    try { await api(f._id ? `/admin/categories/${f._id}` : "/admin/categories", { method: f._id ? "PUT" : "POST", body: f }); toast.success("Category saved"); setF(null); q.reload(); } catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  return (<><PageTitle title="Manage Categories" action={<button className="btn-accent" onClick={() => setF({ ...blank })}>+ Add category</button>} />
    <Load q={q}>{(cs) => !cs.length ? <Empty title="No categories" /> : (
      <Table head={["Category", "Description", "Status", "Actions"]}>{cs.map((c) => (
        <tr key={c._id}><td className="td"><div className="flex items-center gap-3">{c.image && <img src={c.image} alt="" className="h-10 w-12 rounded-lg object-cover" />}<b>{c.name}</b></div></td><td className="td max-w-xs truncate">{c.description}</td><td className="td"><Badge tone={c.isActive ? "active" : "rejected"}>{c.isActive ? "active" : "inactive"}</Badge></td><td className="td"><div className="flex gap-2"><button className="btn-outline btn-sm" onClick={() => setF(c)}>Edit</button><button className="btn-danger btn-sm" onClick={() => setDel(c)}>Delete</button></div></td></tr>))}</Table>)}</Load>
    {f && <div className="fixed inset-0 z-[100] grid place-items-center bg-jade-deep/50 p-4"><form onSubmit={save} className="card w-full max-w-md space-y-4 p-6"><h3 className="text-xl font-bold">{f._id ? "Edit" : "New"} category</h3>
      <div><label className="label">Name</label><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
      <div><label className="label">Description</label><textarea rows={2} className="input" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
      <div><label className="label">Image</label>{f.image && <img src={f.image} alt="" className="mb-2 h-20 rounded-xl object-cover" />}<input type="file" accept="image/*" onChange={async (e) => { const file = e.target.files?.[0]; if (!file) return; try { setF({ ...f, image: await uploadImage(file) }); } catch (err) { toast.error(err.message); } }} className="text-sm" /></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.isActive} onChange={(e) => setF({ ...f, isActive: e.target.checked })} /> Active</label>
      <div className="flex justify-end gap-3"><button type="button" className="btn-outline" onClick={() => setF(null)}>Cancel</button><button className="btn-primary" disabled={busy}>{busy && <Spinner />}Save</button></div></form></div>}
    <ConfirmDialog open={!!del} danger title="Delete category?" text="Categories that still have listings cannot be deleted." confirmLabel="Delete" onConfirm={async () => { try { await api(`/admin/categories/${del._id}`, { method: "DELETE" }); toast.success("Category deleted"); q.reload(); } catch (e) { toast.error(e.message); } setDel(null); }} onCancel={() => setDel(null)} />
  </>);
}
