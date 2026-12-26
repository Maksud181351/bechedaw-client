"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, PieChart, Pie, Cell, Legend } from "recharts";
import { useSession } from "@/lib/auth-client";
import { api, taka, fmtDate, useFetch, uploadImage } from "@/lib/api";
import { Avatar } from "./Navbar";
import Logo from "./Logo";
import { Badge, ConfirmDialog, Empty, ErrorBox, PageLoader, Spinner, Stars, Table } from "./ui";

// ---------- Shell with role guard ----------
export function Shell({ role, nav, children }) {
  const { data, isPending } = useSession();
  const user = data?.user;
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace(`/login?next=${path}`);
    else if (user.role !== role) router.replace("/unauthorized");
  }, [isPending, user, role, router, path]);
  if (isPending || !user || user.role !== role) return <PageLoader />;
  if (user.isBanned) return <div className="container-x py-20 text-center"><h1 className="text-3xl font-bold text-clay">Your account is banned</h1><p className="mt-2 text-ink/60">Contact support if you think this is a mistake.</p></div>;
  if (role === "seller" && user.sellerStatus !== "approved") return <SellerStatus status={user.sellerStatus} />;
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className={`fixed inset-y-0 left-0 z-[70] w-64 transform bg-jade-deep p-4 text-white transition lg:sticky lg:top-16 lg:z-0 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-6 flex items-center justify-between lg:hidden"><Logo light /><button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
        <div className="mb-5 flex items-center gap-3 rounded-2xl bg-white/10 p-3"><Avatar user={user} size={40} /><div className="min-w-0"><p className="truncate text-sm font-bold">{user.name}</p><p className="text-xs capitalize text-marigold">{user.role}</p></div></div>
        <nav className="space-y-1">{nav.map(([label, href, I]) => {
          const active = href.split("/").length <= 3 ? path === href : path === href || path.startsWith(href + "/");
          return <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "bg-marigold text-jade-deep" : "text-white/75 hover:bg-white/10"}`}><I size={17} />{label}</Link>;
        })}</nav>
      </aside>
      {open && <div className="fixed inset-0 z-[65] bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3 border-b border-jade/10 bg-white px-4 py-3 lg:hidden"><button onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button><span className="font-display font-bold capitalize">{role} dashboard</span></div>
        <div className="w-full p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
function SellerStatus({ status }) {
  const rejected = status === "rejected";
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-16 text-center"><div className="card max-w-lg p-10">
      <h1 className="text-3xl font-bold text-jade-deep">{rejected ? "Seller application rejected" : "Application under review"}</h1>
      <p className="mt-3 text-ink/70">{rejected ? "Unfortunately an admin did not approve your seller account. You can still browse and buy on Bechedaw.com." : "Thanks for applying! An admin is reviewing your seller account. You'll get a notification once it's approved — until then you can browse and buy as usual."}</p>
      <Badge tone={status}>{status || "pending"}</Badge>
      <div className="mt-6"><Link href="/listings" className="btn-primary">Browse listings</Link></div>
    </div></div>
  );
}
export const PageTitle = ({ title, sub, action }) => <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-bold text-jade-deep">{title}</h1>{sub && <p className="mt-1 text-sm text-ink/60">{sub}</p>}</div>{action}</div>;
export const Stat = ({ label, value, sub, tone = "jade" }) => (
  <div className="card p-5"><p className="text-xs font-bold uppercase tracking-wider text-ink/50">{label}</p><p className={`mt-2 font-display text-3xl font-bold ${tone === "gold" ? "text-marigold-dark" : "text-jade"}`}>{value}</p>{sub && <p className="mt-1 text-xs text-ink/50">{sub}</p>}</div>
);
export const Block = ({ title, children, className = "" }) => <section className={`card p-5 ${className}`}><h2 className="mb-4 text-lg font-bold">{title}</h2>{children}</section>;

// Data wrapper: loading / error / data
export function Load({ q, children }) {
  if (q.loading) return <PageLoader />;
  if (q.error) return <ErrorBox message={q.error} onRetry={q.reload} />;
  return children(q.data);
}

// ---------- charts ----------
const COLORS = ["#0E6B5C", "#F2A31B", "#C8502F", "#6FB3A5", "#8E6C2C", "#355C7D"];
const Chart = ({ children }) => <div className="h-64 w-full"><ResponsiveContainer>{children}</ResponsiveContainer></div>;
export const MonthBar = ({ data, dataKey = "count", name }) => !data?.length ? <p className="py-10 text-center text-sm text-ink/50">No data yet</p> : (
  <Chart><BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="_id" fontSize={11} /><YAxis fontSize={11} allowDecimals={false} /><Tooltip /><Bar dataKey={dataKey} name={name} fill="#0E6B5C" radius={[6, 6, 0, 0]} /></BarChart></Chart>
);
export const MonthLine = ({ data, dataKey = "revenue", name }) => !data?.length ? <p className="py-10 text-center text-sm text-ink/50">No data yet</p> : (
  <Chart><LineChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="_id" fontSize={11} /><YAxis fontSize={11} /><Tooltip /><Line type="monotone" dataKey={dataKey} name={name} stroke="#F2A31B" strokeWidth={3} dot={{ r: 3 }} /></LineChart></Chart>
);
export const Donut = ({ data }) => data.every((d) => !d.value) ? <p className="py-10 text-center text-sm text-ink/50">No data yet</p> : (
  <Chart><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>{data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /><Legend /></PieChart></Chart>
);

// ---------- orders (shared by user + seller purchases) ----------
export function OrdersList({ base }) {
  const q = useFetch("/orders/mine");
  const [busy, setBusy] = useState(null);
  const deliver = async (id) => { setBusy(id); try { await api(`/orders/${id}/deliver`, { method: "PATCH" }); toast.success("Marked as delivered"); q.reload(); } catch (e) { toast.error(e.message); } setBusy(null); };
  return (
    <Load q={q}>{(orders) => !orders.length ? <Empty title="No orders yet" text="Your purchases will appear here."><Link href="/listings" className="btn-primary">Browse listings</Link></Empty> : (
      <Table head={["Order", "Listing", "Amount", "Payment", "Status", "Actions"]}>
        {orders.map((o) => (
          <tr key={o._id}><td className="td font-mono text-xs">#{o._id.slice(-6)}</td><td className="td max-w-[16rem] truncate font-medium">{o.listingTitle}</td><td className="td">{taka(o.amount)}</td><td className="td"><Badge>{o.paymentStatus}</Badge></td><td className="td"><Badge>{o.status}</Badge></td>
            <td className="td"><div className="flex gap-2"><Link href={`${base}/${o._id}`} className="btn-outline btn-sm">Details</Link>{o.status === "shipped" && <button className="btn-primary btn-sm" disabled={busy === o._id} onClick={() => deliver(o._id)}>{busy === o._id ? <Spinner /> : "Mark delivered"}</button>}</div></td></tr>
        ))}
      </Table>)}</Load>
  );
}
export function OrderDetail({ id, back }) {
  const q = useFetch(`/orders/${id}`);
  const [review, setReview] = useState(null);
  const [busy, setBusy] = useState(false);
  const act = async (p, ok) => { setBusy(true); try { await api(`/orders/${id}/${p}`, { method: "PATCH" }); toast.success(ok); q.reload(); } catch (e) { toast.error(e.message); } setBusy(false); };
  const receipt = (o) => {
    const p = o.payments?.find((x) => x.status === "paid" || x.status === "refunded");
    const html = `<html><head><title>Receipt #${o._id.slice(-6)}</title><style>body{font-family:sans-serif;max-width:520px;margin:40px auto}td{padding:6px 0}</style></head><body><h2>Bechedaw.com — Payment Receipt</h2><table><tr><td>Order</td><td>#${o._id}</td></tr><tr><td>Item</td><td>${o.listingTitle}</td></tr><tr><td>Amount</td><td>${taka(o.amount)}</td></tr><tr><td>Transaction</td><td>${p?.transactionId || "-"}</td></tr><tr><td>Date</td><td>${fmtDate(o.createdAt)}</td></tr></table><script>print()</script></body></html>`;
    const w = window.open("", "_blank"); w?.document.write(html); w?.document.close();
  };
  return (
    <Load q={q}>{(o) => (
      <>
        <Link href={back} className="text-sm text-jade hover:underline">← Back</Link>
        <PageTitle title={`Order #${o._id.slice(-6)}`} sub={`Placed ${fmtDate(o.createdAt)}`} />
        <div className="grid gap-6 lg:grid-cols-3">
          <Block title="Item" className="lg:col-span-2">
            <div className="flex gap-4">{o.listingImage && <img src={o.listingImage} alt="" className="h-24 w-28 rounded-xl object-cover" />}<div><Link href={`/listings/${o.listingId}`} className="text-lg font-bold hover:text-jade">{o.listingTitle}</Link><p className="text-2xl font-bold text-jade">{taka(o.amount)}</p><div className="mt-1 flex gap-2"><Badge>{o.status}</Badge><Badge>{o.paymentStatus}</Badge></div></div></div>
            <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2"><div><p className="font-bold">Seller</p><p>{o.seller?.businessName || o.seller?.name}</p></div><div><p className="font-bold">Shipping to</p><p>{o.shippingAddress?.name}, {o.shippingAddress?.phone}<br />{o.shippingAddress?.address}, {o.shippingAddress?.city}</p></div></div>
            <div className="mt-6 flex flex-wrap gap-3">
              {o.status === "shipped" && <button className="btn-primary" disabled={busy} onClick={() => act("deliver", "Marked as delivered")}>Mark as Delivered</button>}
              {o.status === "pending" && o.paymentStatus !== "paid" && <button className="btn-danger" disabled={busy} onClick={() => act("cancel", "Order cancelled")}>Cancel order</button>}
              {o.status === "delivered" && !o.review && <button className="btn-accent" onClick={() => setReview(o)}>Leave a Review</button>}
              {["paid", "refunded"].includes(o.paymentStatus) && <button className="btn-outline" onClick={() => receipt(o)}>Download receipt</button>}
            </div>
            {o.review && <div className="mt-5 rounded-xl bg-jade-soft p-4"><p className="text-sm font-bold">Your review</p><Stars value={o.review.rating} />{o.review.comment && <p className="mt-1 text-sm">{o.review.comment}</p>}</div>}
          </Block>
          <Block title="Timeline"><ol className="space-y-4 border-l-2 border-jade/20 pl-4">{(o.timeline || []).map((t, i) => <li key={i} className="relative"><span className="absolute -left-[1.4rem] top-1 h-3 w-3 rounded-full bg-jade" /><p className="font-semibold capitalize">{t.status}</p><p className="text-xs text-ink/50">{new Date(t.at).toLocaleString()}</p></li>)}</ol></Block>
        </div>
        <ReviewDialog order={review} onClose={() => setReview(null)} onDone={q.reload} />
      </>
    )}</Load>
  );
}
export function ReviewDialog({ order, onClose, onDone }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  if (!order) return null;
  const submit = async () => { setBusy(true); try { await api("/reviews", { method: "POST", body: { orderId: order._id, rating, comment } }); toast.success("Thanks for your review!"); onClose(); onDone?.(); } catch (e) { toast.error(e.message); } setBusy(false); };
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-jade-deep/50 p-4"><div className="card w-full max-w-md p-6">
      <h3 className="text-xl font-bold">Review {order.listingTitle}</h3>
      <div className="mt-4 flex gap-1" role="radiogroup" aria-label="Rating">{[1, 2, 3, 4, 5].map((i) => <button key={i} type="button" aria-label={`${i} stars`} onClick={() => setRating(i)} className={`text-3xl ${i <= rating ? "text-marigold" : "text-ink/20"}`}>★</button>)}</div>
      <textarea className="input mt-4" rows={4} maxLength={1000} placeholder="Share your experience with this seller…" value={comment} onChange={(e) => setComment(e.target.value)} />
      <div className="mt-5 flex justify-end gap-3"><button className="btn-outline" onClick={onClose}>Cancel</button><button className="btn-primary" disabled={busy} onClick={submit}>{busy && <Spinner />}Submit</button></div>
    </div></div>
  );
}

// ---------- profile (shared) ----------
export function ProfileForm({ seller }) {
  const { data, refetch } = useSession();
  const u = data?.user;
  const [f, setF] = useState(null);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (u && !f) setF({ name: u.name || "", phone: u.phone || "", address: u.address || "", businessName: u.businessName || "", businessDescription: u.businessDescription || "" }); }, [u, f]);
  if (!f) return <PageLoader />;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return toast.error("Name must be at least 2 characters");
    setBusy(true);
    try {
      const body = { ...f }; if (file) body.image = await uploadImage(file);
      await api("/me", { method: "PATCH", body });
      await refetch?.(); setFile(null); toast.success("Profile updated");
      window.location.reload();
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  return (
    <form onSubmit={save} className="card max-w-2xl space-y-4 p-6">
      <div className="flex items-center gap-4"><Avatar user={u} size={64} /><div><label className="label" htmlFor="pimg">Profile image</label><input id="pimg" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="text-sm" /></div></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Name</label><input className="input" value={f.name} onChange={set("name")} /></div><div><label className="label">Email</label><input className="input bg-jade-soft/50" value={u.email} disabled /></div></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Phone</label><input className="input" value={f.phone} onChange={set("phone")} placeholder="+8801…" /></div><div><label className="label">Address</label><input className="input" value={f.address} onChange={set("address")} /></div></div>
      {seller && <><div><label className="label">Business name</label><input className="input" value={f.businessName} onChange={set("businessName")} /></div><div><label className="label">Business description</label><textarea rows={3} className="input" value={f.businessDescription} onChange={set("businessDescription")} /></div></>}
      <button className="btn-primary" disabled={busy}>{busy && <Spinner />}Save changes</button>
    </form>
  );
}
export { ConfirmDialog };
