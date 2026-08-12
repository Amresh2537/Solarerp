"use client";

import { useEffect, useState } from "react";

const initialForm = { name: "", email: "", phone: "", company: "" };

export default function DemoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const open = () => { setIsSubmitted(false); setError(""); setIsOpen(true); };
    window.addEventListener("open-demo-form", open);
    const timer = window.setTimeout(open, 20000);
    return () => { window.removeEventListener("open-demo-form", open); window.clearTimeout(timer); };
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setIsSending(true);
    try {
      const response = await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your request.");
      setIsSubmitted(true);
      setForm(initialForm);
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setIsSending(false);
    }
  }

  if (!isOpen) return null;

  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="demo-heading">
    <div className="relative grid max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-h-[90vh] sm:grid-cols-[.82fr_1.18fr] sm:overflow-hidden sm:rounded-3xl">
      <button aria-label="Close form" onClick={() => setIsOpen(false)} className="absolute right-4 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200 hover:text-slate-800">×</button>
      <aside className="relative hidden overflow-hidden bg-[#082354] p-9 text-white sm:block"><div className="absolute -left-24 -top-20 h-56 w-56 rounded-full bg-blue-500/30 blur-2xl"/><div className="absolute -bottom-20 -right-24 h-64 w-64 rounded-full bg-emerald-500/30 blur-2xl"/><div className="relative"><span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-widest text-blue-100">SOLARFLOW</span><h2 className="mt-7 text-3xl font-bold leading-tight">Take control of every solar project.</h2><p className="mt-4 text-sm leading-6 text-blue-100">Book a personal walkthrough with our product team and discover a clearer way to manage your business.</p><ul className="mt-9 space-y-4 text-sm text-blue-50"><li>✓　Personalized product walkthrough</li><li>✓　See every feature in action</li><li>✓　Answers tailored to your team</li></ul></div></aside>
      <section className="p-6 sm:p-9"><div className="pr-8"><p className="text-[10px] font-bold tracking-[.16em] text-emerald-600">FREE PRODUCT DEMO</p><h2 id="demo-heading" className="mt-2 text-2xl font-bold tracking-tight text-[#082354] sm:text-3xl">Let&apos;s grow your solar business.</h2><p className="mt-2 text-sm leading-6 text-slate-500">Tell us a little about yourself and we&apos;ll be in touch shortly.</p></div>{isSubmitted ? <div className="py-10 text-center"><div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-3xl text-emerald-600">✓</div><h3 className="text-2xl font-bold text-[#082354]">Request received!</h3><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">Thanks for your interest. Our team has received your details and will contact you shortly.</p><button onClick={() => setIsOpen(false)} className="mt-7 rounded-lg bg-[#082354] px-6 py-3 text-xs font-bold text-white">Back to website</button></div> : <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={submit}><label className="block sm:col-span-2"><span className="mb-1.5 block text-xs font-bold text-slate-700">Full name <em className="text-rose-500 not-italic">*</em></span><input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your full name" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"/></label><label className="block"><span className="mb-1.5 block text-xs font-bold text-slate-700">Work email <em className="text-rose-500 not-italic">*</em></span><input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@company.com" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"/></label><label className="block"><span className="mb-1.5 block text-xs font-bold text-slate-700">Phone number <em className="text-rose-500 not-italic">*</em></span><input required type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+91 00000 00000" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"/></label><label className="block sm:col-span-2"><span className="mb-1.5 block text-xs font-bold text-slate-700">Company name <span className="font-normal text-slate-400">(optional)</span></span><input value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} placeholder="Your company name" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"/></label>{error && <p className="sm:col-span-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-600">{error}</p>}<div className="sm:col-span-2"><button disabled={isSending} className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-700 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-800/20 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70">{isSending ? "Sending request..." : "Request your free demo"}<span>→</span></button><p className="mt-3 text-center text-[10px] leading-4 text-slate-400">By submitting, you agree to be contacted about SolarFlow.</p></div></form>}</section>
    </div>
  </div>;
}
