"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { XCircle } from "lucide-react";
function C() {
  const sp = useSearchParams();
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-16 text-center"><div>
      <XCircle className="mx-auto text-clay" size={64} /><h1 className="mt-4 text-4xl font-bold text-jade-deep">Payment not completed</h1>
      <p className="mt-2 text-ink/60">{sp.get("reason") || "You cancelled the payment."} No money was taken.</p>
      <div className="mt-6 flex justify-center gap-3"><Link href="/dashboard/user/orders" className="btn-primary">My orders</Link><Link href="/" className="btn-outline">Home</Link></div>
    </div></div>
  );
}
export default function Page() { return <Suspense><C /></Suspense>; }
