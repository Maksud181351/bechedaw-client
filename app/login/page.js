"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { signIn, authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui";

const demo = [["Admin", "admin@bechedaw.com", "Admin123"], ["Seller", "seller@bechedaw.com", "Seller123"], ["User", "user@bechedaw.com", "User1234"]];

function Login() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [f, setF] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return toast.error("Enter a valid email address");
    if (!f.password) return toast.error("Enter your password");
    setBusy(true);
    const { data, error } = await signIn.email({ email: f.email, password: f.password });
    setBusy(false);
    if (error) return toast.error(error.message || "Invalid email or password");
    toast.success("Welcome back!");
    const role = data?.user?.role;
    router.replace(next || (role === "admin" ? "/dashboard/admin" : role === "seller" ? "/dashboard/seller" : "/dashboard/user"));
    router.refresh();
  };
  const google = () => authClient.signIn.social({ provider: "google", callbackURL: next || "/dashboard/user" });
  return (
    <div className="container-x grid min-h-[75vh] place-items-center py-12">
      <div className="w-full max-w-md">
        <h1 className="text-center text-4xl font-bold text-jade-deep">Welcome back</h1>
        <p className="mt-2 text-center text-ink/60">Log in to buy, sell and track your orders.</p>
        <form onSubmit={submit} className="card mt-8 space-y-4 p-6">
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className="input" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></div>
          <div><label className="label" htmlFor="pw">Password</label><input id="pw" type="password" className="input" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete="current-password" /></div>
          <button className="btn-primary w-full" disabled={busy}>{busy && <Spinner />}Login</button>
          {process.env.NEXT_PUBLIC_GOOGLE_ENABLED === "true" && <button type="button" onClick={google} className="btn-outline w-full">Continue with Google</button>}
          <p className="text-center text-sm">New here? <Link className="font-semibold text-jade" href="/register">Create an account</Link></p>
        </form>
        <div className="mt-5 rounded-2xl border border-dashed border-marigold-dark/40 bg-marigold-soft p-4 text-sm">
          <p className="mb-2 font-semibold">Demo accounts</p>
          <div className="flex flex-wrap gap-2">{demo.map(([r, e, p]) => <button key={r} type="button" onClick={() => setF({ email: e, password: p })} className="rounded-full border border-marigold-dark/30 bg-white px-3 py-1 text-xs font-semibold hover:bg-marigold/20">{r}</button>)}</div>
        </div>
      </div>
    </div>
  );
}
export default function Page() { return <Suspense><Login /></Suspense>; }
