"use client";
import Link from "next/link";
import { useFetch } from "@/lib/api";
import { Empty, ErrorBox } from "@/components/ui";
export default function Categories() {
  const { data, loading, error, reload } = useFetch("/categories", { auth: false });
  return (
    <div className="container-x py-10">
      <h1 className="text-4xl font-bold text-jade-deep">Categories</h1>
      <p className="mt-1 text-ink/60">Find what you need by browsing a category.</p>
      <div className="mt-8">
        {loading ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-48" />)}</div>
          : error ? <ErrorBox message={error} onRetry={reload} /> : !data.length ? <Empty title="No categories yet" />
          : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.map((c) => (
            <Link key={c._id} href={`/categories/${c._id}`} className="group relative block h-48 overflow-hidden rounded-3xl bg-jade">
              {c.image && <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-300 group-hover:scale-105" />}
              <div className="absolute inset-0 bg-gradient-to-t from-jade-deep/90 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white"><h2 className="text-2xl font-bold">{c.name}</h2><p className="text-sm text-white/75">{c.description}</p><p className="mt-1 text-xs text-marigold">{c.listingCount} listings</p></div>
            </Link>))}</div>}
      </div>
    </div>
  );
}
