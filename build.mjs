// PHINDOL OFFICE 정적 사이트 빌드: src/ → docs/ (GitHub Pages 가 main 브랜치 /docs 에서 서비스)
//  - 앱 JS/CSS 는 파일 이름에 해시(app-XXXX.js) → 서비스 워커가 캐시 우선으로 안전하게 보관
//  - 이미지는 src/img → docs/assets/[name]-[hash].avif (esbuild file loader, 상대 경로)
//  - public/ (아이콘 · 매니페스트 · 폰트) 그대로 복사, sw.js 는 빌드마다 새 버전·프리캐시 목록으로 생성
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, "docs");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const res = await build({
  entryPoints: { app: path.join(root, "src/main.tsx") },
  outdir: out,
  entryNames: "[name]-[hash]",
  assetNames: "assets/[name]-[hash]",
  bundle: true,
  minify: true,
  metafile: true,
  format: "iife",
  target: ["es2020", "safari14"],
  jsx: "automatic",
  loader: { ".tsx": "tsx", ".avif": "file", ".webp": "file", ".png": "file", ".woff2": "file" },
  alias: { "grok/canvas": path.join(root, "src/shim/grok-canvas.tsx") },
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  logLevel: "warning",
});
const outs = Object.keys(res.metafile.outputs).map((f) => path.relative(out, path.join(root, f)).split(path.sep).join("/"));
const js = outs.find((f) => /^app-.*\.js$/.test(f)), css = outs.find((f) => /^app-.*\.css$/.test(f));

for (const f of readdirSync(path.join(root, "public"))) cpSync(path.join(root, "public", f), path.join(out, f), { recursive: true });
writeFileSync(path.join(out, ".nojekyll"), "");

// 프리캐시 목록: 앱 · 이미지 · 아이콘 (폰트 조각은 필요한 것만 받아서 런타임 캐시)
const walk = (d) => readdirSync(d).flatMap((f) => { const p = path.join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(out).map((p) => path.relative(out, p).split(path.sep).join("/"));
const pre = files.filter((f) => !f.startsWith(".") && f !== "og.png" && f !== "index.html" && f !== "sw.js" && !f.startsWith("assets/fonts/") && !f.endsWith(".map") && !f.endsWith(".md"));
const version = createHash("sha1").update(pre.join("|") + readFileSync(path.join(out, js))).digest("hex").slice(0, 10);

writeFileSync(path.join(out, "index.html"), readFileSync(path.join(root, "src/index.template.html"), "utf8").replaceAll("__JS__", js).replaceAll("__CSS__", css).replaceAll("__V__", version));
writeFileSync(path.join(out, "sw.js"), readFileSync(path.join(root, "src/sw.template.js"), "utf8").replace("__VERSION__", version).replace("__PRECACHE__", JSON.stringify(["./", ...pre.map((f) => "./" + f)])));
const kb = (f) => (statSync(path.join(out, f)).size / 1024).toFixed(0) + "KB";
console.log(`built docs/ · ${js} ${kb(js)} · ${css} ${kb(css)} · sw ${version} · precache ${pre.length + 1}개`);
