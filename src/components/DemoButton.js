"use client";

export default function DemoButton({ children = "Book a Free Demo" }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-demo-form"))}
      className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-700 px-5 py-3 text-xs font-bold text-white shadow-[0_10px_30px_-10px_rgba(5,150,105,.75)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-10px_rgba(5,150,105,.9)]"
    >
      {children}<b className="text-lg leading-none transition-transform group-hover:translate-x-1">→</b>
    </button>
  );
}
