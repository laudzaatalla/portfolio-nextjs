import raw from "./portfolio.json";

export type Project = {
  title: string;
  slug: string;
  category: string;
  image: string;
  description: string;
  details: string;
  link: string;
  tags: string[];
};

type Portfolio = {
  profile: {
    name: string;
    headline: string;
    location: string;
    summary: string;
    education: [string, string, string][];
    experience: [string, string, string][];
    skills: Record<string, string[]>;
    links: Record<string, string>;
  };
  categories: string[];
  categoryColors: Record<string, string>;
  highlights: { project: string; value: string; label: string }[];
  projects: Project[];
  /** Isi dengan URL aplikasi Streamlit bila ingin menampilkan tombol demo. */
  streamlitUrl: string;
};

const data = raw as unknown as Portfolio;

export const profile = data.profile;
export const categories = data.categories;
export const categoryColors = data.categoryColors;
export const highlights = data.highlights;
export const projects = data.projects;
export const streamlitUrl = data.streamlitUrl;

export const colorOf = (category: string) => categoryColors[category] ?? "#1F77B4";
export const projectByTitle = (title: string) => projects.find((p) => p.title === title);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** "Machine Learning" -> "machine-learning" */
export const categoryKey = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Kata kerja/angka penting di judul dipotong agar ringkas di kartu kecil. */
export const shortTitle = (t: string) => t.split(":")[0].replace(/\s*\(.*\)$/, "");
