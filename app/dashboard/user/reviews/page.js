"use client";
import { useFetch, fmtDate } from "@/lib/api";
import { Empty, Stars, Table } from "@/components/ui";
import { Load, PageTitle } from "@/components/dash";
export default function Reviews() {
  const q = useFetch("/reviews/mine");
  return (<><PageTitle title="My Reviews" sub="You can review each delivered order once." />
    <Load q={q}>{(r) => !r.length ? <Empty title="No reviews yet" text="Once an order is delivered you can rate the seller." /> : (
      <Table head={["Listing", "Rating", "Comment", "Date"]}>{r.map((x) => <tr key={x._id}><td className="td font-medium">{x.listingTitle || "Removed listing"}</td><td className="td"><Stars value={x.rating} /></td><td className="td max-w-xs truncate">{x.comment || "-"}</td><td className="td">{fmtDate(x.createdAt)}</td></tr>)}</Table>)}</Load></>);
}
