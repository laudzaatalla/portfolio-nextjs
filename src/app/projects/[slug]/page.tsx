import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { colorOf, projectBySlug, projects } from "@/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const color = colorOf(p.category);
  const isRepo = p.link && !p.link.includes(".ipynb");

  return (
    <main className="relative">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full blur-3xl" style={{ background: `${color}1f` }} />

      <article className="relative mx-auto max-w-4xl px-6 pb-20 pt-32">
        <Link href="/#projects" className="font-mono text-xs text-ink-soft transition hover:text-ink">
          ← Semua proyek
        </Link>

        <div className="rise mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color }}>
          <span className="h-2 w-2 rounded-full" style={{ background: color }} />
          {p.category} · Proyek {String(i + 1).padStart(2, "0")} dari {projects.length}
        </div>
        <h1 className="rise mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl" style={{ animationDelay: "60ms" }}>
          {p.title}
        </h1>
        <p className="rise mt-5 text-lg leading-relaxed text-ink-soft" style={{ animationDelay: "120ms" }}>
          {p.description}
        </p>
        <div className="rise mt-6 flex flex-wrap items-center gap-2" style={{ animationDelay: "180ms" }}>
          {p.tags.map((t) => (
            <span key={t} className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs text-ink-soft">
              {t}
            </span>
          ))}
        </div>

        <div className="rise relative mt-10 overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-xl shadow-ink/5" style={{ animationDelay: "220ms" }}>
          <Image
            src={`/projects/${p.image}`}
            alt={`Visual hasil proyek ${p.title}`}
            width={1300}
            height={800}
            priority
            className="h-auto w-full"
          />
        </div>

        <section className="mt-12 grid gap-10 md:grid-cols-[1fr_220px]">
          <div>
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">Hasil & temuan</h2>
            <p className="text-[17px] leading-8">{p.details}</p>
          </div>
          <aside className="space-y-3">
            {p.link ? (
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-sm font-medium text-paper transition hover:bg-accent"
              >
                {isRepo ? "Buka repo GitHub" : "Buka notebook"} <span>↗</span>
              </a>
            ) : (
              <p className="rounded-xl border border-dashed border-line px-4 py-3 text-sm text-ink-soft">Notebook segera diunggah.</p>
            )}
            <Link
              href="/#projects"
              className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 text-sm transition hover:border-ink/30"
            >
              Proyek lainnya <span>→</span>
            </Link>
          </aside>
        </section>

        <nav className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {[
            { p: prev, dir: "← Sebelumnya", align: "" },
            { p: next, dir: "Berikutnya →", align: "sm:text-right" },
          ].map(({ p: q, dir, align }) => (
            <Link key={dir} href={`/projects/${q.slug}`} className={`group rounded-2xl border border-line bg-paper p-5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/5 ${align}`}>
              <p className="font-mono text-[11px] text-ink-soft">{dir}</p>
              <p className="mt-1 font-medium transition group-hover:text-accent">{q.title}</p>
            </Link>
          ))}
        </nav>
      </article>
      <Footer />
    </main>
  );
}
