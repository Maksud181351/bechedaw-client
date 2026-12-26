"use client";
import Link from "next/link";
import { ShoppingBag, Wallet, Heart } from "lucide-react";
import { useFetch, taka, fmtDate } from "@/lib/api";
import { Badge, Empty, Stars } from "@/components/ui";
import { Block, Load, MonthBar, PageTitle, Stat } from "@/components/dash";
export default function Overview() {
  const q = useFetch("/me/stats");
  return (
    <>
      <PageTitle title="Overview" sub="Your buying activity at a glance" />
      <Load q={q}>{(s) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3"><Stat label="Total orders" value={s.totalOrders} /><Stat label="Total spent" value={taka(s.totalSpent)} tone="gold" /><Stat label="Wishlist" value={s.wishlistCount} /></div>
          <div className="grid gap-6 xl:grid-cols-2">
            <Block title="Monthly spending"><MonthBar data={s.monthlySpend} dataKey="total" name="Spent (৳)" /></Block>
            <Block title="Recent orders">{!s.recentOrders.length ? <Empty title="No orders yet" /> : <ul className="divide-y divide-jade/10">{s.recentOrders.map((o) => <li key={o._id} className="flex items-center justify-between gap-3 py-3"><Link href={`/dashboard/user/orders/${o._id}`} className="truncate font-medium hover:text-jade">{o.listingTitle}</Link><div className="flex items-center gap-3"><span className="text-sm">{taka(o.amount)}</span><Badge>{o.status}</Badge></div></li>)}</ul>}</Block>
          </div>
          <Block title="Recent reviews">{!s.recentReviews.length ? <p className="text-sm text-ink/50">You haven't reviewed anything yet.</p> : <ul className="space-y-3">{s.recentReviews.map((r) => <li key={r._id}><Stars value={r.rating} />{r.comment && <p className="text-sm">{r.comment}</p>}<p className="text-xs text-ink/50">{fmtDate(r.createdAt)}</p></li>)}</ul>}</Block>
        </div>)}</Load>
    </>
  );
}
