"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { useFetch } from "@/lib/api";
import ListingCard, { CardSkeleton } from "@/components/ListingCard";
import { Empty, ErrorBox, Pager } from "@/components/ui";

function Browse() {
  const sp = useSearchParams();
  const router = useRouter();
  const [f, setF] = useState({ search: sp.get("search") || "", category: sp.get("category") || "", minPrice: "", maxPrice: "", condition: "", location: "", sort: "newest" });
  const [page, setPage] = useState(1);
  const [show, setShow] = useState(false);
  const [applied, setApplied] = useState(f);
  const cats = useFetch("/categories", { auth: false });
  useEffect(() => { const s = sp.get("search") || ""; setF((o) => ({ ...o, search: s })); setApplied((o) => ({ ...o, search: s })); setPage(1); }, [sp]);
  const qs = new URLSearchParams({ ...Object.fromEntries(Object.entries(applied).filter(([, v]) => v)), page, limit: 9 }).toString();
  const { data, loading, error, reload } = useFetch(`/listings?${qs}`, { auth: false });
  const apply = (e) => { e?.preventDefault(); setPage(1); setApplied(f); setShow(false); };
  const reset = () => { const z = { search: "", category: "", minPrice: "", maxPrice: "", condition: "", location: "", sort: "newest" }; setF(z); setApplied(z); setPage(1); router.push("/listings"); };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="container-x py-10">
      <h1 className="text-4xl font-bold text-jade-deep">Browse Listings</h1>
      <p className="mt-1 text-ink/60">{data ? `${data.total} item${data.total === 1 ? "" : "s"} found` : "Searching…"}</p>
      <button className="btn-outline mt-5 lg:hidden" onClick={() => setShow(!show)}><SlidersHorizontal size={16} /> Filters</button>
      <div className="mt-6 grid gap-8 lg:grid-cols-[17rem_1fr]">
        <form onSubmit={apply} className={`card h-fit space-y-4 p-5 ${show ? "" : "hidden"} lg:block`}>
          <div><label className="label">Search</label><div className="relative"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" /><input className="input pl-9" value={f.search} onChange={set("search")} placeholder="Title or description" /></div></div>
          <div><label className="label">Category</label><select className="input" value={f.category} onChange={set("category")}><option value="">All categories</option>{(cats.data || []).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-2"><div><label className="label">Min ৳</label><input type="number" min="0" className="input" value={f.minPrice} onChange={set("minPrice")} /></div><div><label className="label">Max ৳</label><input type="number" min="0" className="input" value={f.maxPrice} onChange={set("maxPrice")} /></div></div>
          <div><label className="label">Condition</label><select className="input" value={f.condition} onChange={set("condition")}><option value="">Any</option>{["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">Location</label><input className="input" value={f.location} onChange={set("location")} placeholder="e.g. Dhaka" /></div>
          <div><label className="label">Sort by</label><select className="input" value={f.sort} onChange={(e) => { const n = { ...f, sort: e.target.value }; setF(n); setApplied(n); setPage(1); }}><option value="newest">Newest</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="popular">Most popular</option></select></div>
          <div className="flex gap-2"><button className="btn-primary flex-1">Apply</button><button type="button" onClick={reset} className="btn-outline">Reset</button></div>
        </form>
        <div>
          {loading ? <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}</div>
            : error ? <ErrorBox message={error} onRetry={reload} />
            : !data.items.length ? <Empty title="No listings match your filters" text="Try widening the price range or clearing filters."><button onClick={reset} className="btn-primary">Clear filters</button></Empty>
            : <><div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{data.items.map((l) => <ListingCard key={l._id} l={l} />)}</div><Pager page={data.page} pages={data.pages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} /></>}
        </div>
      </div>
    </div>
  );
}
export default function Page() { return <Suspense><Browse /></Suspense>; }
