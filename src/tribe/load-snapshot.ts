import fs from "node:fs";
import path from "node:path";

const chromeDir = path.join(process.cwd(), "src/tribe/snapshots/chrome");

export function readSnapshot(relativePath: string): string {
  const full = path.join(process.cwd(), relativePath);
  return fs.readFileSync(full, "utf8");
}

export function readChrome(part: "header" | "footer" | "announce-backdrop"): string {
  const file = path.join(chromeDir, `${part}.html`);
  if (!fs.existsSync(file)) return "";
  return fs.readFileSync(file, "utf8");
}