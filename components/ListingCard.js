"use client";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Badge } from "./ui";
import { taka } from "@/lib/api";

export default function ListingCard({ l }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-jade/30 hover:shadow-md">
      <Link href={`/listings/${l._id}`} className="relative block aspect-[4/3] overflow-hidden bg-jade-soft">
        <img src={l.images?.[0]} alt={l.title} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        <span className="absolute left-3 top-3"><Badge tone="pending">{l.condition}</Badge></span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-marigold-dark">{l.category || "General"}</p>
        <h3 className="mt-1 line-clamp-1 text-lg font-bold leading-snug">{l.title}</h3>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm text-ink/60">{l.description}</p>
        <div className="mt-3 flex items-center gap-1 text-xs text-ink/60"><MapPin size={13} />{l.location}</div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xl font-bold text-jade">{taka(l.price)}</span>
          <Link href={`/listings/${l._id}`} className="btn-outline btn-sm">View Details</Link>
        </div>
      </div>
    </article>
  );
}
export const CardSkeleton = () => <div className="card overflow-hidden"><div className="skeleton aspect-[4/3] rounded-none" /><div className="space-y-3 p-4"><div className="skeleton h-3 w-1/3" /><div className="skeleton h-5 w-4/5" /><div className="skeleton h-8 w-full" /><div className="skeleton h-8 w-1/2" /></div></div>;
