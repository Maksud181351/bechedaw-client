"use client";
import Link from "next/link";
import { useFetch, taka } from "@/lib/api";
import { Badge, Empty } from "@/components/ui";
import { Block, Donut, Load, MonthBar, MonthLine, PageTitle, Stat } from "@/components/dash";
export default function Overview() {
  const q = useFetch("/seller/stats");
  return (<><PageTitle title="Seller Overview" action={<Link href="/dashboard/seller/listings/create" className="btn-accent">+ New listing</Link>} />
    <Load q={q}>{(s) => (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <Stat label="Listings" value={s.listings.total} sub={`${s.listings.active} active · ${s.listings.pending} pending · ${s.listings.sold} sold`} />
          <Stat label="Orders received" value={s.totalOrders} /><Stat label="Revenue" value={taka(s.revenue)} tone="gold" /><Stat label="Pending shipments" value={s.pendingShipments} /><Stat label="Top views" value={s.topListings[0]?.views ?? 0} sub={s.topListings[0]?.title} />
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          <Block title="Monthly revenue" className="xl:col-span-2"><MonthLine data={s.monthlyRevenue} name="Revenue (৳)" /></Block>
          <Block title="Listing status"><Donut data={[{ name: "Active", value: s.listings.active }, { name: "Pending", value: s.listings.pending }, { name: "Sold", value: s.listings.sold }]} /></Block>
          <Block title="Monthly orders" className="xl:col-span-2"><MonthBar data={s.monthlyOrders} name="Orders" /></Block>
          <Block title="Recent orders">{!s.recentOrders.length ? <Empty title="No orders yet" /> : <ul className="space-y-3">{s.recentOrders.map((o) => <li key={o._id} className="flex items-center justify-between gap-2 text-sm"><span className="truncate">{o.listingTitle}</span><Badge>{o.status}</Badge></li>)}</ul>}</Block>
        </div>
      </div>)}</Load></>);
}
