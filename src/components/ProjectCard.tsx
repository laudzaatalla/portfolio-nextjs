import Image from "next/image";
import Link from "next/link";
import { colorOf, type Project } from "@/data";

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  const color = colorOf(p.category);
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10"
      style={{ ["--c" as string]: color }}
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-white">
        <Image
          src={`/projects/${p.image}`}
          alt={`Visual hasil proyek ${p.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-3 transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-md bg-paper/90 px-2 py-0.5 font-mono text-[10px] tabular-nums text-ink-soft">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color }}>
          <span className="h-2 w-2 rounded-full" style={{ background: color }} />
          {p.category}
        </div>
        <h3 className="text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">{p.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-md border border-line bg-mist px-2 py-0.5 text-[11px] text-ink-soft">
              {t}
            </span>
          ))}
        </div>
      </div>
      <span
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition duration-500 group-hover:scale-x-100"
        style={{ background: color }}
      />
    </Link>
  );
}
