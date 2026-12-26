"use client";
import { use } from "react";
import { useFetch } from "@/lib/api";
import ListingForm from "@/components/ListingForm";
import { Load, PageTitle } from "@/components/dash";
export default function Edit({ params }) {
  const { id } = use(params);
  const q = useFetch(`/seller/listings/${id}`);
  return <><PageTitle title="Edit Listing" sub="Edits send the listing back for approval." /><Load q={q}>{(l) => <ListingForm initial={l} />}</Load></>;
}
