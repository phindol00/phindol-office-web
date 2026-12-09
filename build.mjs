// PHINDOL OFFICE 정적 사이트 빌드: src/ → docs/ (GitHub Pages 가 main 브랜치 /docs 에서 서비스)
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, "docs");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

await build({
  entryPoints: [path.join(root, "src/main.tsx")],
  outfile: path.join(out, "app.js"),
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020", "safari14"],
  jsx: "automatic",
  loader: { ".tsx": "tsx" },
  alias: { "grok/canvas": path.join(root, "src/shim/grok-canvas.tsx") },
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  logLevel: "info",
});

const hash = createHash("sha1").update(readFileSync(path.join(out, "app.js"))).digest("hex").slice(0, 8);
writeFileSync(path.join(out, "index.html"), readFileSync(path.join(root, "src/index.template.html"), "utf8").replaceAll("__V__", hash));
for (const f of readdirSync(path.join(root, "public"))) cpSync(path.join(root, "public", f), path.join(out, f));
writeFileSync(path.join(out, ".nojekyll"), "");
console.log("built docs/ · app.js", hash);
