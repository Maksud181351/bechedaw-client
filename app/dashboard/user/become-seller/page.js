"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api, fmtDate, uploadImage, useFetch } from "@/lib/api";
import { Badge, Spinner } from "@/components/ui";
import { Block, Load, PageTitle } from "@/components/dash";
export default function BecomeSeller() {
  const q = useFetch("/seller-applications/mine");
  const [f, setF] = useState({ businessName: "", businessDescription: "" });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (!f.businessName.trim() || f.businessDescription.trim().length < 10) return toast.error("Add a business name and a description (10+ characters)");
    if (!file) return toast.error("Upload your NID or business document");
    setBusy(true);
    try { const nidOrDocument = await uploadImage(file); await api("/seller-applications", { method: "POST", body: { ...f, nidOrDocument } }); toast.success("Application submitted!"); q.reload(); } catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  return (<><PageTitle title="Become a Seller" sub="Apply once; an admin reviews your application." />
    <Load q={q}>{(apps) => {
      const last = apps[0];
      return (<div className="space-y-6">
        {last && <Block title="Application status"><div className="flex items-center gap-3"><Badge>{last.status}</Badge><span className="text-sm text-ink/60">{last.businessName} · submitted {fmtDate(last.createdAt)}</span></div>{last.status === "approved" && <Link href="/dashboard/seller" className="btn-primary mt-4">Go to seller dashboard</Link>}</Block>}
        {(!last || last.status === "rejected") && (
          <form onSubmit={submit} className="card max-w-2xl space-y-4 p-6">
            {last?.status === "rejected" && <p className="rounded-xl bg-clay/10 p-3 text-sm text-clay">Your previous application was rejected. You can apply again.</p>}
            <div><label className="label">Business name</label><input className="input" value={f.businessName} onChange={(e) => setF({ ...f, businessName: e.target.value })} /></div>
            <div><label className="label">Business description</label><textarea rows={4} className="input" value={f.businessDescription} onChange={(e) => setF({ ...f, businessDescription: e.target.value })} /></div>
            <div><label className="label">NID / document (image)</label><input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0])} className="input" /></div>
            <button className="btn-primary" disabled={busy}>{busy && <Spinner />}Submit application</button>
          </form>)}
      </div>);
    }}</Load></>);
}
