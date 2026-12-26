"use client";
import { useFetch } from "@/lib/api";
import ListingCard from "@/components/ListingCard";
import { Empty } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function Wishlist() {
  const q = useFetch("/me/wishlist");
  return (<><PageTitle title="Wishlist" /><Load q={q}>{(items) => !items.length ? <Empty title="Nothing saved yet" text="Tap the heart on any listing to save it." /> : <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{items.map((l) => <ListingCard key={l._id} l={l} />)}</div>}</Load></>);
}
