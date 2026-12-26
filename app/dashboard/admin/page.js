"use client";
import { useFetch, taka } from "@/lib/api";
import { Block, Donut, Load, MonthBar, MonthLine, PageTitle, Stat } from "@/components/dash";
export default function Overview() {
  const q = useFetch("/admin/stats");
  return (<><PageTitle title="Admin Overview" sub="Platform-wide statistics (MongoDB aggregation pipelines)" />
    <Load q={q}>{(s) => (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <Stat label="Users" value={s.users} /><Stat label="Sellers" value={s.sellers.approved + s.sellers.pending} sub={`${s.sellers.approved} approved · ${s.sellers.pending} pending`} />
          <Stat label="Listings" value={s.listings.active + s.listings.pending + s.listings.sold} sub={`${s.listings.active} active · ${s.listings.pending} pending · ${s.listings.sold} sold`} /><Stat label="Orders" value={s.orders} /><Stat label="Revenue" value={taka(s.revenue)} tone="gold" />
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          <Block title="Monthly revenue" className="xl:col-span-2"><MonthLine data={s.monthlyRevenue} name="Revenue (৳)" /></Block>
          <Block title="Listing status"><Donut data={[{ name: "Active", value: s.listings.active }, { name: "Pending", value: s.listings.pending }, { name: "Sold", value: s.listings.sold }, { name: "Rejected", value: s.listings.rejected }]} /></Block>
          <Block title="Monthly listings"><MonthBar data={s.monthlyListings} name="Listings" /></Block>
          <Block title="Monthly orders"><MonthBar data={s.monthlyOrders} name="Orders" /></Block>
          <Block title="Seller approvals / month"><MonthBar data={s.approvalTrend} name="Approved" /></Block>
          <Block title="Popular categories">{s.topCategories.length ? <ol className="space-y-2">{s.topCategories.map((c) => <li key={c._id} className="flex justify-between text-sm"><span>{c.name}</span><b>{c.count}</b></li>)}</ol> : <p className="text-sm text-ink/50">No data yet</p>}</Block>
          <Block title="Top sellers by revenue">{s.topSellers.length ? <ol className="space-y-2">{s.topSellers.map((c) => <li key={c._id} className="flex justify-between text-sm"><span>{c.name}</span><b>{taka(c.revenue)} <span className="font-normal text-ink/50">({c.orders})</span></b></li>)}</ol> : <p className="text-sm text-ink/50">No sales yet</p>}</Block>
          <Block title="Seller applications"><ul className="space-y-2 text-sm">{["pending", "approved", "rejected"].map((k) => <li key={k} className="flex justify-between capitalize"><span>{k}</span><b>{s.applications[k] || 0}</b></li>)}</ul></Block>
        </div>
      </div>)}</Load></>);
}
