/**
 * Copy static/ → docs/ for GitHub Pages. Run before commit:
 *   node sync-docs.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(__dirname, "static");
const destDir = path.join(__dirname, "docs");

fs.mkdirSync(destDir, { recursive: true });
for (const name of fs.readdirSync(srcDir)) {
  fs.copyFileSync(path.join(srcDir, name), path.join(destDir, name));
  console.log(`Copied static/${name} → docs/${name}`);
}
console.log("docs/ ready for GitHub Pages.");
