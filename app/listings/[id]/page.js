"use client";
import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, MapPin, Eye, ShoppingBag, BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { api, taka, useFetch, fmtDate } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { Badge, ErrorBox, PageLoader, Stars } from "@/components/ui";

export default function Details({ params }) {
  const { id } = use(params);
  const { data: l, loading, error, reload } = useFetch(`/listings/${id}`, { auth: false });
  const { data: s } = useSession();
  const router = useRouter();
  const [img, setImg] = useState(0);
  if (loading) return <PageLoader />;
  if (error) return <div className="container-x py-16"><ErrorBox message={error} onRetry={reload} /><div className="mt-6 text-center"><Link className="btn-primary" href="/listings">Back to listings</Link></div></div>;
  const me = s?.user;
  const own = me && String(me.id) === String(l.sellerId);
  const buyable = ["approved", "active"].includes(l.status) && !own;
  const wish = async () => {
    if (!me) return router.push(`/login?next=/listings/${id}`);
    try { const r = await api(`/me/wishlist/${id}`, { method: "POST" }); toast.success(r.saved ? "Saved to wishlist" : "Removed from wishlist"); } catch (e) { toast.error(e.message); }
  };
  const buy = () => (me ? router.push(`/checkout/${id}`) : router.push(`/login?next=/checkout/${id}`));
  return (
    <div className="container-x grid gap-10 py-10 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-jade-soft"><img src={l.images?.[img]} alt={l.title} className="h-full w-full object-cover" /></div>
        <div className="mt-3 flex gap-3 overflow-x-auto">{l.images?.map((u, i) => <button key={u} onClick={() => setImg(i)} className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 ${i === img ? "border-jade" : "border-transparent"}`}><img src={u} alt="" className="h-full w-full object-cover" /></button>)}</div>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2"><Badge tone="pending">{l.condition}</Badge>{l.status === "sold" && <Badge>sold</Badge>}<span className="text-sm font-semibold text-marigold-dark">{l.category?.name}</span></div>
        <h1 className="mt-3 text-4xl font-bold text-jade-deep">{l.title}</h1>
        <p className="mt-3 text-4xl font-bold text-jade">{taka(l.price)}</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-ink/60"><span className="flex items-center gap-1"><MapPin size={15} />{l.location}</span><span className="flex items-center gap-1"><Eye size={15} />{l.views} views</span><span>Listed {fmtDate(l.createdAt)}</span></div>
        <p className="mt-6 whitespace-pre-line leading-relaxed text-ink/80">{l.description}</p>
        <div className="mt-8 flex gap-3">
          <button onClick={buy} disabled={!buyable} className="btn-primary flex-1 py-3"><ShoppingBag size={18} />{l.status === "sold" ? "Sold out" : own ? "This is your listing" : "Buy Now"}</button>
          <button onClick={wish} className="btn-outline px-4" aria-label="Save to wishlist"><Heart size={18} /></button>
        </div>
        <div className="card mt-8 p-5">
          <div className="flex items-center gap-3">
            {l.seller?.image ? <img src={l.seller.image} alt="" className="h-12 w-12 rounded-full object-cover" /> : <span className="grid h-12 w-12 place-items-center rounded-full bg-jade font-bold text-white">{l.seller?.name?.[0]}</span>}
            <div><p className="flex items-center gap-1 font-bold">{l.seller?.businessName || l.seller?.name}<BadgeCheck size={16} className="text-jade" /></p><div className="flex items-center gap-2 text-sm text-ink/60"><Stars value={l.seller?.avgRating} size={14} />{l.seller?.reviewCount ? `${l.seller.avgRating.toFixed(1)} (${l.seller.reviewCount})` : "No reviews yet"}</div></div>
          </div>
          {l.reviews?.length > 0 && <div className="mt-4 space-y-3 border-t border-jade/10 pt-4">{l.reviews.map((r) => <div key={r._id}><div className="flex items-center gap-2"><Stars value={r.rating} size={13} /><span className="text-xs font-semibold">{r.reviewerName}</span></div>{r.comment && <p className="mt-0.5 text-sm text-ink/70">{r.comment}</p>}</div>)}</div>}
        </div>
      </div>
    </div>
  );
}
