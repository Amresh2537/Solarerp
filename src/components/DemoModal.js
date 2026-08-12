"use client";

import { useEffect, useState } from "react";

export default function DemoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const open = () => { setIsSubmitted(false); setIsOpen(true); };
    window.addEventListener("open-demo-form", open);
    const timer = window.setTimeout(open, 20000);
    return () => { window.removeEventListener("open-demo-form", open); window.clearTimeout(timer); };
  }, []);

  if (!isOpen) return null;

  return <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4" role="dialog" aria-modal="true" aria-labelledby="demo-heading">
    <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
      <button aria-label="Close form" onClick={() => setIsOpen(false)} className="absolute right-4 top-3 text-2xl text-slate-400 hover:text-slate-700">×</button>
      {isSubmitted ? <div className="py-10 text-center"><div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-600">✓</div><h2 className="text-2xl font-bold text-[#082354]">Thank you!</h2><p className="mt-3 text-sm leading-6 text-slate-500">Our team will contact you shortly to schedule your free demo.</p><button onClick={() => setIsOpen(false)} className="mt-6 rounded-lg bg-emerald-600 px-5 py-3 text-xs font-bold text-white">Close</button></div> : <><p className="text-[10px] font-bold tracking-wider text-emerald-600">GET STARTED TODAY</p><h2 id="demo-heading" className="mt-2 text-2xl font-bold text-[#082354]">Book your free demo</h2><p className="mt-2 text-sm leading-6 text-slate-500">See how SolarFlow can simplify your solar business.</p><form className="mt-6 space-y-3" onSubmit={(event) => { event.preventDefault(); setIsSubmitted(true); }}><input required aria-label="Full name" placeholder="Full name" className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500"/><input required type="email" aria-label="Work email" placeholder="Work email" className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500"/><input required type="tel" aria-label="Phone number" placeholder="Phone number" className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500"/><button className="w-full rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 py-3 text-sm font-bold text-white">Request a Free Demo →</button></form></>}
    </div>
  </div>;
}
