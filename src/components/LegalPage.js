import Link from "next/link";
import Brand from "./Brand";
import DemoButton from "./DemoButton";
import DemoModal from "./DemoModal";
import WhatsAppButton from "./WhatsAppButton";

export default function LegalPage({ eyebrow, title, intro, updated, sections }) {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#082354]">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-7">
          <Brand />
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden text-xs font-bold text-slate-600 transition hover:text-blue-600 sm:block">← Back to home</Link>
            <DemoButton />
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#061f52] px-5 py-16 text-white sm:py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs font-bold tracking-[.2em] text-emerald-400">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">{intro}</p>
          <p className="mt-6 text-xs text-blue-200">Last updated: {updated}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-7 lg:grid-cols-[230px_1fr] lg:py-16">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
          <p className="text-[10px] font-bold tracking-[.16em] text-emerald-600">ON THIS PAGE</p>
          <nav className="mt-4 space-y-1" aria-label="Page contents">
            {sections.map(({ id, title: sectionTitle }, index) => (
              <a key={id} href={`#${id}`} className="flex gap-3 rounded-lg px-2 py-2 text-xs leading-5 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700">
                <span className="font-bold text-slate-300">{String(index + 1).padStart(2, "0")}</span>{sectionTitle}
              </a>
            ))}
          </nav>
        </aside>

        <article className="rounded-2xl border border-slate-200 bg-white px-6 py-3 shadow-sm sm:px-10">
          {sections.map(({ id, title: sectionTitle, content }) => (
            <section id={id} key={id} className="scroll-mt-28 border-b border-slate-100 py-8 last:border-0">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{sectionTitle}</h2>
              <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">{content}</div>
            </section>
          ))}
        </article>
      </div>

      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-7">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-blue-700 to-[#082354] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div><h2 className="text-xl font-bold">Have a question about SolarFlow?</h2><p className="mt-2 text-sm text-blue-100">Our team is ready to help you understand the platform.</p></div>
          <DemoButton>Talk to our team</DemoButton>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <span>© 2026 InfotechBrains. All rights reserved.</span>
          <div className="flex gap-5"><Link href="/privacy-policy" className="hover:text-blue-600">Privacy Policy</Link><Link href="/terms-and-conditions" className="hover:text-blue-600">Terms &amp; Conditions</Link></div>
        </div>
      </footer>
      <DemoModal />
      <WhatsAppButton />
    </main>
  );
}
