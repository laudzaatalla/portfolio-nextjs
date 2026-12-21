import Link from "next/link";
import Constellation from "@/components/Constellation";
import Footer from "@/components/Footer";
import ProjectGrid from "@/components/ProjectGrid";
import Reveal from "@/components/Reveal";
import { categories, colorOf, highlights, profile, projectByTitle, projects, shortTitle } from "@/data";

function SectionHead({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{kicker}</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 leading-relaxed text-ink-soft">{children}</p>}
    </Reveal>
  );
}

export default function Home() {
  const [first, ...rest] = profile.name.split(" ");
  const email = profile.links.Email;
  return (
    <main>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden pt-28 sm:pt-32">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#1f77b4]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-64 h-[380px] w-[380px] rounded-full bg-[#9467bd]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="py-8">
            <p className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-3 py-1 font-mono text-xs text-ink-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2ca02c] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2ca02c]" />
              </span>
              {profile.location} · terbuka untuk peluang baru
            </p>
            <h1 className="rise text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl" style={{ animationDelay: "80ms" }}>
              {first}
              <br />
              <span className="bg-gradient-to-r from-[#1f77b4] via-[#9467bd] to-[#d62728] bg-clip-text text-transparent">
                {rest.join(" ")}
              </span>
            </h1>
            <p className="rise mt-6 text-xl font-medium text-ink" style={{ animationDelay: "160ms" }}>
              {profile.headline}
            </p>
            <p className="rise mt-4 max-w-xl leading-relaxed text-ink-soft" style={{ animationDelay: "220ms" }}>
              {profile.summary}
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-paper shadow-lg shadow-ink/20 transition hover:bg-accent"
              >
                Lihat {projects.length} proyek
                <span className="transition group-hover:translate-x-0.5">→</span>
              </Link>
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center rounded-xl border border-line bg-paper px-5 py-3 text-sm font-medium transition hover:border-ink/30"
                >
                  Hubungi saya
                </a>
              )}
            </div>
          </div>

          <div className="rise relative h-[380px] sm:h-[480px] lg:h-[560px]" style={{ animationDelay: "200ms" }}>
            <Constellation />
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5 px-2">
              {categories.map((c) => (
                <span key={c} className="flex items-center gap-1.5 font-mono text-[11px] text-ink-soft">
                  <span className="h-2 w-2 rounded-full" style={{ background: colorOf(c) }} />
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className="relative mx-auto max-w-6xl px-6 text-right font-mono text-[11px] text-ink-soft/70 max-lg:hidden">
          ↑ setiap titik adalah satu proyek. Arahkan kursor, lalu klik.
        </p>

        {/* ---------------- Angka ---------------- */}
        <div className="relative mx-auto mt-10 max-w-6xl px-6 pb-8">
          <div className="grid overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5" style={{ gap: 1 }}>
            {[
              { value: String(projects.length), label: "proyek selesai selama bootcamp Dibimbing", href: "#projects" },
              { value: String(categories.length), label: "bidang: NLP, CV, ML, MLOps, Data Analysis", href: "#projects" },
              ...highlights.map((h) => ({
                value: h.value,
                label: `${h.label} · ${shortTitle(h.project)}`,
                href: `/projects/${projectByTitle(h.project)?.slug ?? ""}`,
              })),
            ].map((s, i) => (
              <Reveal key={i} delay={i * 70} className="h-full">
                <Link href={s.href} className="group block h-full bg-paper p-5 transition hover:bg-white">
                  <div className="text-3xl font-semibold tracking-tight tabular-nums text-ink transition group-hover:text-accent">{s.value}</div>
                  <div className="mt-1.5 text-xs leading-relaxed text-ink-soft">{s.label}</div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Proyek ---------------- */}
      <section id="projects" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead kicker="01 · Proyek" title="Yang sudah saya bangun">
            Proyek Data Science dan AI/ML dari bootcamp Dibimbing, mulai dari analisis data dan uji statistik sampai RAG,
            fine-tuning model, dan pipeline MLOps. Klik kartu untuk membaca hasil dan temuannya.
          </SectionHead>
          <ProjectGrid />
        </div>
      </section>

      {/* ---------------- Tentang ---------------- */}
      <section id="about" className="scroll-mt-24 border-y border-line bg-paper/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead kicker="02 · Tentang" title="Latar belakang & keahlian" />
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-wider text-ink-soft">Perjalanan</h3>
              <ol className="relative space-y-7 border-l border-line pl-6">
                {[...profile.education.map((e) => ({ kind: "Pendidikan", e })), ...profile.experience.map((e) => ({ kind: "Pengalaman", e }))].map(
                  ({ kind, e: [role, org, when] }) => (
                    <li key={role} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-accent ring-1 ring-line" />
                      <p className="font-mono text-[11px] text-ink-soft">
                        {when} · {kind}
                      </p>
                      <p className="mt-1 font-medium">{role}</p>
                      <p className="text-sm text-ink-soft">{org}</p>
                    </li>
                  )
                )}
              </ol>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(profile.skills).map(([group, items], i) => (
                <Reveal key={group} delay={i * 60} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-mist/60 p-5">
                    <h3 className="mb-3 text-sm font-semibold">{group}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((s) => (
                        <span key={s} className="rounded-md bg-paper px-2 py-1 text-xs text-ink-soft ring-1 ring-line">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Kontak ---------------- */}
      <section id="contact" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-paper sm:px-14">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#1f77b4]/40 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#9467bd]/30 blur-3xl" />
              <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-paper/60">03 · Kontak</p>
              <h2 className="relative mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
                Mari ngobrol soal data, model, atau peluang kerja.
              </h2>
              <div className="relative mt-8 flex flex-wrap gap-3">
                {Object.entries(profile.links)
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <a
                      key={k}
                      href={k === "Email" ? `mailto:${v}` : v}
                      target={k === "Email" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="rounded-xl border border-paper/20 bg-paper/5 px-5 py-3 text-sm transition hover:bg-paper hover:text-ink"
                    >
                      {k === "Email" ? v : k} ↗
                    </a>
                  ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <Footer />
    </main>
  );
}
