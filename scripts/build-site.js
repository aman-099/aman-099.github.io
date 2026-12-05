/* ============================================================
   Deploy assembler.
   config.json siteVersion:
     1 = v1 at /, v2 preview at /v2/   (safe rollout)
     2 = v2 at /                        (launch)
   GitHub Actions runs this after `node build.js` (v1 data).
   ============================================================ */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "_site");
const SITE = "https://aman-099.github.io";
const TODAY = new Date().toISOString().slice(0, 10);

function readVersion() {
  const file = path.join(ROOT, "config.json");
  try {
    const cfg = JSON.parse(fs.readFileSync(file, "utf8"));
    if (Number(cfg.siteVersion) === 2) return 2;
    if (Number(cfg.siteVersion) === 1) return 1;
    throw new Error(`siteVersion must be 1 or 2 (got ${cfg.siteVersion})`);
  } catch (err) {
    throw new Error(`Cannot read config.json: ${err.message}`);
  }
}

function copyFile(rel, destRoot) {
  const src = path.join(ROOT, rel);
  if (!fs.existsSync(src)) return false;
  const dest = path.join(destRoot, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return true;
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function buildV2(outDir, base, mode) {
  execFileSync(
    process.execPath,
    [path.join(ROOT, "v2", "src", "build.js"), "--out", outDir, "--base", base, "--mode", mode],
    { stdio: "inherit" }
  );
}

function copyV1() {
  const files = [
    "index.html",
    "projects.html",
    "styles.css",
    "script.js",
    "projects.js",
    "data.js",
    "data.json",
    ".nojekyll",
  ];
  for (const file of files) copyFile(file, OUT);
  copyDir(path.join(ROOT, "assets"), path.join(OUT, "assets"));
}

function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, "utf8");
}

const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
];

function renderRobots() {
  return `User-agent: *
Allow: /

# AI search and assistants — explicitly welcome
${AI_BOTS.map((bot) => `User-agent: ${bot}\nAllow: /`).join("\n\n")}

Sitemap: ${SITE}/sitemap.xml
`;
}

function renderV1Sitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE}/projects.html</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
`;
}

function renderV1Llms() {
  return `# Aman Kushwaha — Android Developer

> Aman Kushwaha is an Android developer based in Ankleshwar, Gujarat, India. He builds Kotlin apps with Jetpack Compose, MVVM, and Clean Architecture. He has shipped 10 apps with 18.5M+ combined installs.

## Key facts
- Name: Aman Kushwaha
- Role: Android Developer
- Location: Ankleshwar, Gujarat, India
- Most recent role: Android Developer at Vasundhara Infotech LLP, Surat, Gujarat (Aug 2025 — Dec 2026)
- Experience: 2+ years
- Apps shipped: 10
- Combined installs: 18.5M+
- Education: BCA, Veer Narmad South Gujarat University (2022–2025), 8.14 CGPA
- Availability: Open to remote and on-site roles
- Email: kushwahaamanbhunna@gmail.com
- GitHub: https://github.com/aman-099
- Himalayas: https://himalayas.app/@amankushwaha1

## Pages
- [Home](${SITE}/)
- [Projects](${SITE}/projects.html)
- [V2 detailed portfolio](${SITE}/v2/)

## Note
The root site is v1. A new SEO-first v2 build is available at /v2/ for review.
`;
}

function main() {
  const version = readVersion();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  if (version === 2) {
    buildV2(OUT, "/", "live");
    console.log("✓ Deployed v2 at site root");
  } else {
    copyV1();
    buildV2(path.join(OUT, "v2"), "/v2/", "preview");
    write("robots.txt", renderRobots());
    write("sitemap.xml", renderV1Sitemap());
    write("llms.txt", renderV1Llms());
    write(".nojekyll", "");
    console.log("✓ Deployed v1 at root + v2 preview at /v2/");
  }

  // Sanity checks
  const required = version === 2 ? ["index.html", "projects/index.html", "blog/index.html", "sitemap.xml"] : ["index.html", "projects.html", "v2/index.html"];
  for (const file of required) {
    if (!fs.existsSync(path.join(OUT, file))) {
      throw new Error(`Missing required output: ${file}`);
    }
  }
  console.log(`✓ siteVersion=${version} assembled in ${OUT}`);
}

main();
