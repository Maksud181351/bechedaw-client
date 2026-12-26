"use client";
import { use, useEffect, useState } from "react";
import { toast } from "sonner";
import { api, taka, useFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { ErrorBox, PageLoader, Spinner } from "@/components/ui";

export default function Checkout({ params }) {
  const { id } = use(params);
  const { data: l, loading, error } = useFetch(`/listings/${id}`, { auth: false });
  const { data: s } = useSession();
  const [f, setF] = useState({ name: "", phone: "", address: "", city: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => { const u = s?.user; if (u) setF((o) => ({ ...o, name: o.name || u.name || "", phone: o.phone || u.phone || "", address: o.address || u.address || "" })); }, [s]);
  if (loading) return <PageLoader />;
  if (error) return <div className="container-x py-16"><ErrorBox message={error} /></div>;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const pay = async (e) => {
    e.preventDefault();
    if (Object.values(f).some((v) => !v.trim())) return toast.error("Please complete all shipping details");
    setBusy(true);
    try { const r = await api("/orders/checkout", { method: "POST", body: { listingId: id, shippingAddress: f } }); window.location.href = r.url; }
    catch (err) { toast.error(err.message); setBusy(false); }
  };
  return (
    <div className="container-x grid gap-8 py-12 lg:grid-cols-[1.2fr_1fr]">
      <form onSubmit={pay} className="card space-y-4 p-6">
        <h1 className="text-3xl font-bold text-jade-deep">Checkout</h1>
        <p className="text-sm text-ink/60">Confirm where the seller should send your item.</p>
        <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Full name</label><input className="input" value={f.name} onChange={set("name")} /></div><div><label className="label">Phone</label><input className="input" value={f.phone} onChange={set("phone")} /></div></div>
        <div><label className="label">Address</label><input className="input" value={f.address} onChange={set("address")} /></div>
        <div><label className="label">City</label><input className="input" value={f.city} onChange={set("city")} /></div>
        <button className="btn-accent w-full py-3" disabled={busy}>{busy && <Spinner />}Continue to secure payment</button>
        <p className="text-center text-xs text-ink/50">You'll be redirected to Stripe. The final amount is always taken from our database.</p>
      </form>
      <aside className="card h-fit p-6">
        <h2 className="text-xl font-bold">Order summary</h2>
        <div className="mt-4 flex gap-4"><img src={l.images?.[0]} alt="" className="h-20 w-24 rounded-xl object-cover" /><div><p className="font-semibold">{l.title}</p><p className="text-sm text-ink/60">{l.location} · {l.condition}</p></div></div>
        <div className="mt-5 flex justify-between border-t border-jade/10 pt-4 text-lg font-bold"><span>Total</span><span className="text-jade">{taka(l.price)}</span></div>
      </aside>
    </div>
  );
}
