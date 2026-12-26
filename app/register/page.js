"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signUp, authClient } from "@/lib/auth-client";
import { clearToken, uploadImage } from "@/lib/api";
import { Spinner } from "@/components/ui";

export default function Register() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", password: "", role: "user", businessName: "", businessDescription: "" });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return toast.error("Please enter your full name");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return toast.error("Enter a valid email address");
    if (f.password.length < 6 || !/[A-Z]/.test(f.password) || !/[a-z]/.test(f.password)) return toast.error("Password needs 6+ characters with an uppercase and a lowercase letter");
    if (f.role === "seller" && (!f.businessName.trim() || !f.businessDescription.trim())) return toast.error("Business name and description are required for sellers");
    setBusy(true);
    const { error } = await signUp.email({ name: f.name.trim(), email: f.email, password: f.password, role: f.role === "seller" ? "seller" : "user", businessName: f.businessName, businessDescription: f.businessDescription });
    if (error) { setBusy(false); return toast.error(error.message?.toLowerCase().includes("exist") ? "An account with this email already exists" : error.message || "Registration failed"); }
    if (file) { try { clearToken(); const url = await uploadImage(file); await authClient.updateUser({ image: url }); } catch (err) { toast.warning("Account created, but the profile image could not be uploaded: " + err.message); } }
    setBusy(false);
    toast.success(f.role === "seller" ? "Account created! Your seller application is pending admin approval." : "Account created. Welcome!");
    router.replace(f.role === "seller" ? "/dashboard/seller" : "/dashboard/user");
    router.refresh();
  };
  return (
    <div className="container-x grid py-12 place-items-center">
      <div className="w-full max-w-lg">
        <h1 className="text-center text-4xl font-bold text-jade-deep">Join Bechedaw.com</h1>
        <form onSubmit={submit} className="card mt-8 space-y-4 p-6">
          <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="I want to">
            {[["user", "I want to Buy", "Browse and purchase"], ["seller", "I want to Sell", "Needs admin approval"]].map(([v, t, d]) => (
              <button type="button" key={v} onClick={() => setF({ ...f, role: v })} role="radio" aria-checked={f.role === v} className={`rounded-2xl border-2 p-4 text-left transition ${f.role === v ? "border-jade bg-jade-soft" : "border-jade/15 hover:border-jade/40"}`}><p className="font-bold">{t}</p><p className="text-xs text-ink/60">{d}</p></button>
            ))}
          </div>
          <div><label className="label" htmlFor="name">Full name</label><input id="name" className="input" value={f.name} onChange={set("name")} /></div>
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className="input" value={f.email} onChange={set("email")} /></div>
          <div><label className="label" htmlFor="pw">Password</label><input id="pw" type="password" className="input" value={f.password} onChange={set("password")} /><p className="mt-1 text-xs text-ink/50">Min 6 characters, with upper and lower case letters.</p></div>
          <div><label className="label" htmlFor="img">Profile image (optional)</label><input id="img" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="input file:mr-3 file:rounded-lg file:border-0 file:bg-jade-soft file:px-3 file:py-1 file:text-sm file:text-jade" /></div>
          {f.role === "seller" && <>
            <div><label className="label" htmlFor="bn">Business / shop name</label><input id="bn" className="input" value={f.businessName} onChange={set("businessName")} /></div>
            <div><label className="label" htmlFor="bd">What will you sell?</label><textarea id="bd" rows={3} className="input" value={f.businessDescription} onChange={set("businessDescription")} /></div>
          </>}
          <button className="btn-primary w-full" disabled={busy}>{busy && <Spinner />}Create account</button>
          <p className="text-center text-sm">Already registered? <Link className="font-semibold text-jade" href="/login">Login</Link></p>
        </form>
      </div>
    </div>
  );
}
