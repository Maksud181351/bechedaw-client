"use client";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
export default function Contact() {
  return (
    <div className="container-x grid gap-10 py-12 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold text-jade-deep">Contact us</h1>
        <p className="mt-3 text-ink/70">Questions about an order, a seller application or a listing? Send us a message and we'll reply within one business day.</p>
        <ul className="mt-8 space-y-4">{[[MapPin, "Dhaka, Bangladesh"], [Phone, "+880 1700-000000"], [Mail, "hello@bechedaw.com"]].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-jade-soft text-jade"><I size={18} /></span>{t}</li>)}</ul>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent. We'll be in touch!"); e.target.reset(); }} className="card space-y-4 p-6">
        <div><label className="label" htmlFor="n">Name</label><input id="n" required minLength={2} className="input" /></div>
        <div><label className="label" htmlFor="e">Email</label><input id="e" type="email" required className="input" /></div>
        <div><label className="label" htmlFor="m">Message</label><textarea id="m" required minLength={10} rows={5} className="input" /></div>
        <button className="btn-primary w-full">Send message</button>
      </form>
    </div>
  );
}
