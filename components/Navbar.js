"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X, Search, ChevronDown, Bell } from "lucide-react";
import Logo from "./Logo";
import { useSession, signOut } from "@/lib/auth-client";
import { clearToken, useFetch } from "@/lib/api";

const links = [["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const { data } = useSession();
  const user = data?.user;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const { data: notes } = useFetch(user ? "/notifications" : null);
  const unread = (notes || []).filter((n) => !n.read).length;
  const dash = user?.role === "admin" ? "/dashboard/admin" : user?.role === "seller" ? "/dashboard/seller" : "/dashboard/user";
  const search = (e) => { e.preventDefault(); router.push(`/listings?search=${encodeURIComponent(q)}`); setOpen(false); };
  const logout = async () => { clearToken(); await signOut(); setMenu(false); router.push("/"); router.refresh(); };

  const SearchBar = (
    <form onSubmit={search} className="relative w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" size={16} />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search iPhone, sofa, bike…" className="input pl-9" aria-label="Search products" />
    </form>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-jade/10 bg-cream/90 backdrop-blur">
      <div className="container-x flex h-16 items-center gap-4">
        <Logo />
        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {links.map(([l, h]) => <Link key={h} href={h} className="rounded-lg px-3 py-2 text-sm font-medium text-ink/70 transition hover:bg-jade-soft hover:text-jade">{l}</Link>)}
        </nav>
        <div className="ml-auto hidden w-64 xl:block">{SearchBar}</div>
        <div className="hidden items-center gap-2 lg:flex">
          {!user ? (<><Link href="/login" className="btn-outline btn-sm">Login</Link><Link href="/register" className="btn-primary btn-sm">Register</Link></>) : (
            <div className="relative flex items-center gap-3">
              <Link href={dash} className="relative text-ink/60 hover:text-jade" aria-label="Notifications"><Bell size={20} />{unread > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-clay text-[10px] font-bold text-white">{unread}</span>}</Link>
              <button onClick={() => setMenu(!menu)} className="flex items-center gap-2 rounded-full border border-jade/20 bg-white py-1 pl-1 pr-3" aria-haspopup="menu" aria-expanded={menu}>
                <Avatar user={user} /><ChevronDown size={14} />
              </button>
              {menu && (
                <div className="card absolute right-0 top-12 w-56 p-2 shadow-lg" role="menu" onClick={() => setMenu(false)}>
                  <p className="truncate px-3 py-2 text-xs text-ink/50">{user.name} · {user.role}</p>
                  <Link className="block rounded-lg px-3 py-2 text-sm hover:bg-jade-soft" href={dash}>Dashboard</Link>
                  {user.role === "seller" && user.sellerStatus === "approved" && <Link className="block rounded-lg px-3 py-2 text-sm hover:bg-jade-soft" href="/dashboard/seller/listings">My Listings</Link>}
                  <Link className="block rounded-lg px-3 py-2 text-sm hover:bg-jade-soft" href={user.role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders"}>My Orders</Link>
                  <Link className="block rounded-lg px-3 py-2 text-sm hover:bg-jade-soft" href={user.role === "seller" ? "/dashboard/seller/profile" : "/dashboard/user/profile"}>Profile Settings</Link>
                  <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-clay hover:bg-clay/10">Logout</button>
                </div>
              )}
            </div>
          )}
        </div>
        <button className="ml-auto lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t border-jade/10 bg-cream px-4 pb-5 pt-3 lg:hidden">
          {SearchBar}
          <div className="mt-3 flex flex-col">
            {links.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 font-medium hover:bg-jade-soft">{l}</Link>)}
            {!user ? (
              <div className="mt-3 flex gap-3"><Link onClick={() => setOpen(false)} href="/login" className="btn-outline flex-1">Login</Link><Link onClick={() => setOpen(false)} href="/register" className="btn-primary flex-1">Register</Link></div>
            ) : (
              <>
                <Link onClick={() => setOpen(false)} href={dash} className="rounded-lg px-3 py-2.5 font-medium hover:bg-jade-soft">Dashboard</Link>
                <button onClick={logout} className="rounded-lg px-3 py-2.5 text-left font-medium text-clay">Logout</button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
export const Avatar = ({ user, size = 32 }) =>
  user?.image ? <img src={user.image} alt="" style={{ width: size, height: size }} className="rounded-full object-cover" />
    : <span style={{ width: size, height: size }} className="grid place-items-center rounded-full bg-jade text-sm font-bold text-white">{user?.name?.[0]?.toUpperCase() || "?"}</span>;
