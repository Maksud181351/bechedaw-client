"use client";
import { use, useState } from "react";
import Link from "next/link";
import { useFetch } from "@/lib/api";
import ListingCard, { CardSkeleton } from "@/components/ListingCard";
import { Empty, ErrorBox, Pager } from "@/components/ui";
export default function CategoryPage({ params }) {
  const { id } = use(params);
  const [page, setPage] = useState(1);
  const cat = useFetch(`/categories/${id}`, { auth: false });
  const { data, loading, error, reload } = useFetch(`/listings?category=${id}&page=${page}&limit=9`, { auth: false });
  return (
    <div className="container-x py-10">
      <Link href="/categories" className="text-sm text-jade hover:underline">← All categories</Link>
      <h1 className="mt-2 text-4xl font-bold text-jade-deep">{cat.data?.name || "Category"}</h1>
      <p className="mt-1 text-ink/60">{cat.data?.description}</p>
      <div className="mt-8">
        {loading ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}</div>
          : error ? <ErrorBox message={error} onRetry={reload} /> : !data.items.length ? <Empty title="No listings in this category yet" />
          : <><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((l) => <ListingCard key={l._id} l={l} />)}</div><Pager page={data.page} pages={data.pages} onChange={setPage} /></>}
      </div>
    </div>
  );
}
