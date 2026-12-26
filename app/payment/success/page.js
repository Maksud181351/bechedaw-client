"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
function S() {
  const o = useSearchParams().get("order");
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-16 text-center"><div>
      <CheckCircle2 className="mx-auto text-emerald-600" size={64} /><h1 className="mt-4 text-4xl font-bold text-jade-deep">Payment successful!</h1>
      <p className="mt-2 text-ink/60">Your order is confirmed. The seller has been notified and will ship it soon.</p>
      <div className="mt-6 flex justify-center gap-3"><Link href={`/dashboard/user/orders/${o}`} className="btn-primary">View order</Link><Link href="/listings" className="btn-outline">Keep browsing</Link></div>
    </div></div>
  );
}
export default function Page() { return <Suspense><S /></Suspense>; }
