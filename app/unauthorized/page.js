import Link from "next/link";
export const metadata = { title: "Unauthorized" };
export default function Unauthorized() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div><p className="font-display text-8xl font-bold text-clay">403</p><h1 className="mt-2 text-3xl font-bold text-jade-deep">You don't have access to this page</h1><p className="mt-2 text-ink/60">Your account role doesn't permit viewing this area.</p><Link href="/" className="btn-primary mt-6">Return to homepage</Link></div>
    </div>
  );
}
