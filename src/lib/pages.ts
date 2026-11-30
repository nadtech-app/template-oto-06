import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import styles from "@/data/styles.json";

export type Page = {
  route: string; title: string; description: string; bodyId: string; bodyClass: string;
  fonts: string[]; styles: string[]; inlineStyle: string; html: string;
};

const dir = path.join(process.cwd(), "src/data/pages");

export const allRoutes = () =>
  readdirSync(dir).map((f) => (JSON.parse(readFileSync(path.join(dir, f), "utf8")) as Page).route);

export function getPage(slug: string[] = []): Page | null {
  const key = slug.length ? slug.join("__") : "index";
  if (!/^[a-z0-9_-]+$/.test(key)) return null;
  try { return JSON.parse(readFileSync(path.join(dir, `${key}.json`), "utf8")); } catch { return null; }
}

export const css = (href: string) => (styles as Record<string, string>)[href] ?? "";
