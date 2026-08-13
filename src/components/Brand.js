import Link from "next/link";

export default function Brand({ light = false }) {
  return (
    <Link href="/" aria-label="InfotechBrains home" className={`flex items-center gap-2.5 text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-[#082354]"}`}>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-lg text-white shadow-lg shadow-blue-900/20">IB</span>
      <span>Infotech<span className="text-blue-500">Brains</span>
        <span className={`mt-0.5 block text-[7px] font-medium tracking-[.08em] ${light ? "text-blue-100" : "text-slate-400"}`}>
          SMART SOLUTIONS. BETTER BUSINESS.
        </span>
      </span>
    </Link>
  );
}
