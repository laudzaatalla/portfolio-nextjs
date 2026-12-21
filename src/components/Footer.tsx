import { profile } from "@/data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="font-mono text-xs">Dibangun dengan Next.js, Tailwind CSS & three.js</span>
      </div>
    </footer>
  );
}
