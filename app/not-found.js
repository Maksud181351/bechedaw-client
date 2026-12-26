import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div><p className="font-display text-8xl font-bold text-marigold">404</p><h1 className="mt-2 text-3xl font-bold text-jade-deep">We couldn't find that page</h1><p className="mt-2 text-ink/60">The link may be broken or the listing was removed.</p><Link href="/" className="btn-primary mt-6">Back to homepage</Link></div>
    </div>
  );
}
