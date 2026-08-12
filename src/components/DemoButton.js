"use client";

export default function DemoButton({ children = "Book a Free Demo" }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-demo-form"))}
      className="inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-800/10 transition hover:-translate-y-0.5"
    >
      {children}<b className="text-lg leading-none">→</b>
    </button>
  );
}
