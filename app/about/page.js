import Link from "next/link";
export const metadata = { title: "About Us" };
export default function About() {
  return (
    <div className="container-x max-w-4xl py-12">
      <h1 className="text-4xl font-bold text-jade-deep">About Bechedaw.com</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink/75">"Bechedaw" means "sell it" — and that is the whole idea. We built a single trusted place for communities to pass pre-owned goods from people who no longer need them to people who do.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[["The problem", "Social-media buy & sell groups are chaotic: no verification, no search, risky cash payments and no accountability."], ["Our approach", "Admin-approved sellers, moderated listings, advanced search and server-verified online payments."], ["Our promise", "Honest reviews tied to real, delivered orders, and an admin team watching for fraud."]].map(([t, d]) => <div key={t} className="card p-6"><h2 className="text-xl font-bold">{t}</h2><p className="mt-2 text-sm text-ink/70">{d}</p></div>)}
      </div>
      <section id="terms" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-jade-deep">Terms & Privacy (summary)</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/75">
          <li>Sellers must be approved by an admin and may only list items they own and are legally allowed to sell.</li>
          <li>Payments are processed by our gateway partner; we never store card details.</li>
          <li>Orders can be reviewed once, only after delivery. Fraudulent or abusive reviews are removed.</li>
          <li>We store only the personal data needed to run your account and orders, and never sell it.</li>
        </ul>
      </section>
      <Link href="/listings" className="btn-primary mt-10">Start exploring</Link>
    </div>
  );
}
