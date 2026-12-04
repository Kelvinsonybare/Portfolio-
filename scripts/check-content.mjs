// Lists every TODO placeholder in site content so nothing unfinished ships.
// Usage: npm run check:content   (exits 1 if any remain)
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const roots = ["src/content"];
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|md|mdx)$/.test(name)) {
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        const t = line.trim();
        // Comments may mention the convention; only content strings count.
        if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*")) return;
        if (line.includes("TODO")) hits.push(`${p}:${i + 1}  ${t}`);
      });
    }
  }
}
roots.forEach(walk);

const resume = "public/resume/kelvin-sonybare-resume.pdf";
if (existsSync(resume) && readFileSync(resume).includes("PLACEHOLDER-RESUME")) {
  hits.push(`${resume}  placeholder file — replace with the real resume`);
}

if (hits.length) {
  console.log(`\n${hits.length} placeholder(s) to resolve before launch:\n`);
  console.log(hits.join("\n"));
  process.exit(1);
}
console.log("No placeholders found. Content is ready.");
