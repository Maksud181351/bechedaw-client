"use client";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import Logo from "./Logo";

const FbLogo = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.5-.2-2.6 0-4.3 1.600-4.3 4.400v2.500H7.300v3.300h2.800V22z"/></svg>;
const IgLogo = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor"/></svg>;
const XLogo = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;

export default function Footer() {
  return (
    <footer className="mt-24 bg-jade-deep text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed">A trusted community marketplace for pre-owned goods. Verified sellers, moderated listings and secure payments.</p>
          <div className="mt-5 flex gap-3">
            {[[FbLogo, "Facebook"], [IgLogo, "Instagram"]].map(([I, n]) => <a key={n} href="#" aria-label={n} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-marigold hover:text-jade-deep"><I /></a>)}
            <a href="#" aria-label="X" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-marigold hover:text-jade-deep"><XLogo /></a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-display text-lg text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">{[["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["Become a Seller", "/become-seller"]].map(([l, h]) => <li key={h}><Link className="hover:text-marigold" href={h}>{l}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-lg text-white">Company</h4>
          <ul className="space-y-2 text-sm">{[["About Us", "/about"], ["Contact", "/contact"], ["Terms & Conditions", "/about#terms"], ["Privacy Policy", "/about#terms"]].map(([l, h]) => <li key={l}><Link className="hover:text-marigold" href={h}>{l}</Link></li>)}</ul>
          <ul className="mt-5 space-y-2 text-sm">
            <li className="flex items-center gap-2"><MapPin size={15} /> Dhaka, Bangladesh</li>
            <li className="flex items-center gap-2"><Phone size={15} /> +880 1700-000000</li>
            <li className="flex items-center gap-2"><Mail size={15} /> hello@bechedaw.com</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-lg text-white">Newsletter</h4>
          <p className="mb-3 text-sm">Get new arrivals and community deals in your inbox.</p>
          <form onSubmit={(e) => { e.preventDefault(); toast.success("Thanks for subscribing!"); e.target.reset(); }} className="flex gap-2">
            <input type="email" required placeholder="you@email.com" aria-label="Email" className="w-full rounded-xl border-0 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-marigold" />
            <button className="btn-accent">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} Bechedaw.com. All rights reserved.</div>
    </footer>
  );
}
