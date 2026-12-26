import { existsSync, readdirSync } from "fs";
import path from "path";

// Reads public/projects/<project-name-as-slug>/, sorted by file name
export function getScreenshots(projectName: string): string[] {
  const slug = projectName
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const dir = path.join(process.cwd(), "public", "projects", slug);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
    .sort()
    .map((f) => `/projects/${slug}/${f}`);
}
