import Link from "next/link";
export default function Logo({ light }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Bechedaw.com home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-marigold font-display text-lg font-bold text-jade-deep">ব</span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-jade-deep"}`}>Bechedaw<span className="text-marigold">.com</span></span>
    </Link>
  );
}
