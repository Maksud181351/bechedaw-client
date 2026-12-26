"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserPlus, PackageSearch, ShieldCheck, Star, BadgeCheck, ListChecks, CreditCard, Bot, ArrowRight } from "lucide-react";
import { useFetch } from "@/lib/api";
import ListingCard, { CardSkeleton } from "@/components/ListingCard";
import { Empty, ErrorBox, Fade, SectionHead, Stars } from "@/components/ui";

const steps = [[UserPlus, "Create your account", "Join as a buyer or apply to sell."], [PackageSearch, "List or browse", "Post an item or find a deal near you."], [CreditCard, "Pay securely", "Checkout through a verified payment gateway."], [Star, "Receive & review", "Get your item and rate the seller."]];
const why = [[BadgeCheck, "Verified Sellers", "Every seller is approved by our admins before listing."], [ListChecks, "Moderated Listings", "Each listing is reviewed before it goes public."], [ShieldCheck, "Secure Payments", "Payments are verified server-side, every time."], [Star, "Community Reviews", "Real ratings from real, completed orders."], [Bot, "AI Shopping Assistant", "Describe what you need; it searches live listings."]];

export default function Home() {
  const feat = useFetch("/listings?featured=true&limit=8", { auth: false });
  const cats = useFetch("/categories", { auth: false });
  const reviews = useFetch("/reviews/recent", { auth: false });
  return (
    <>
      <section className="relative overflow-hidden bg-jade-deep text-white">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="container-x relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 inline-block rounded-full border border-marigold/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-marigold">Bangladesh's community marketplace</p>
            <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">Give good things <span className="text-marigold">a second home.</span></h1>
            <p className="mt-5 max-w-lg text-lg text-white/75">Buy and sell pre-owned goods in one trusted place — verified sellers, moderated listings, secure payments and honest reviews.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/become-seller" className="btn-accent px-7 py-3">Start Selling</Link>
              <Link href="/listings" className="btn border border-white/30 px-7 py-3 text-white hover:bg-white/10">Explore Listings <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="grid grid-cols-2 gap-4">
            {["market1", "market2", "market3", "market4"].map((s, i) => (
              <img key={s} src={`https://picsum.photos/seed/${s}/500/500`} alt="" className={`aspect-square w-full rounded-3xl object-cover ${i % 2 ? "translate-y-6" : ""}`} />
            ))}
          </motion.div>
        </div>
      </section>

      <section className="container-x pt-20">
        <SectionHead eyebrow="Fresh picks" title="Featured Listings" action={<Link href="/listings" className="btn-outline">See all</Link>} />
        {feat.loading ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}</div>
          : feat.error ? <ErrorBox message={feat.error} onRetry={feat.reload} />
          : !feat.data?.items?.length ? <Empty title="No featured listings yet" text="Check back soon, or be the first to list something." />
          : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{feat.data.items.map((l, i) => <Fade key={l._id} delay={i * 0.05}><ListingCard l={l} /></Fade>)}</div>}
      </section>

      <section className="container-x pt-24">
        <SectionHead eyebrow="Simple" title="How Bechedaw.com Works" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([I, t, d], i) => (
            <Fade key={t} delay={i * 0.07}><div className="card relative h-full p-6">
              <span className="absolute right-5 top-4 font-display text-5xl font-bold text-jade/10">{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-jade-soft text-jade"><I /></span>
              <h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-1 text-sm text-ink/60">{d}</p>
            </div></Fade>
          ))}
        </div>
      </section>

      <section className="container-x pt-24">
        <SectionHead eyebrow="Browse" title="Popular Categories" />
        {cats.loading ? <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-40" />)}</div>
          : <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {(cats.data || []).slice(0, 6).map((c) => (
              <Link key={c._id} href={`/categories/${c._id}`} className="group relative block h-40 overflow-hidden rounded-2xl bg-jade">
                {c.image && <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-300 group-hover:scale-110" />}
                <div className="absolute inset-0 bg-gradient-to-t from-jade-deep/90 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white"><p className="font-display text-lg font-bold leading-tight">{c.name}</p><p className="text-xs text-white/70">{c.listingCount} items</p></div>
              </Link>
            ))}
          </div>}
      </section>

      <section className="mt-24 bg-jade-soft py-20">
        <div className="container-x">
          <SectionHead eyebrow="Trust" title="Why Choose Bechedaw.com?" text="We replaced chaotic social-media groups with a marketplace built on accountability." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {why.map(([I, t, d], i) => <Fade key={t} delay={i * 0.06}><div className="h-full rounded-2xl bg-white p-5"><I className="text-marigold-dark" /><h3 className="mt-3 font-bold">{t}</h3><p className="mt-1 text-sm text-ink/60">{d}</p></div></Fade>)}
          </div>
        </div>
      </section>

      {reviews.data?.length > 0 && (
        <section className="container-x pt-24">
          <SectionHead eyebrow="Community" title="What Our Users Say" />
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.data.slice(0, 3).map((r) => (
              <Fade key={r._id}><figure className="card h-full p-6"><Stars value={r.rating} /><blockquote className="mt-3 text-ink/80">“{r.comment}”</blockquote><figcaption className="mt-4 text-sm font-semibold text-jade">{r.reviewerName}</figcaption></figure></Fade>
            ))}
          </div>
        </section>
      )}

      <section className="container-x pt-24">
        <div className="relative overflow-hidden rounded-3xl bg-marigold px-8 py-14 text-center text-jade-deep">
          <h2 className="text-3xl font-bold sm:text-4xl">Got things you no longer need?</h2>
          <p className="mx-auto mt-3 max-w-xl text-jade-deep/80">Turn them into cash and help someone in your community save. Apply to become a verified seller in minutes.</p>
          <Link href="/become-seller" className="btn mt-6 bg-jade-deep px-8 py-3 text-white hover:bg-jade">Start Selling</Link>
        </div>
      </section>
    </>
  );
}
