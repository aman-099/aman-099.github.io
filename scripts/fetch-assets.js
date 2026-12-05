/* ============================================================
   Fetch and optimize app icons + screenshots from Google Play.
   One-off asset pipeline (safe to re-run).
   Usage: node scripts/fetch-assets.js
   ============================================================ */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { APPS } = require("../v2/src/content");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "v2", "assets", "apps");
const WORKER = "https://playstore-proxy.sc6293270.workers.dev/?id=";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Google Play image URLs accept a size suffix like "=w720".
function sized(url, size) {
  return /=w\d+/.test(url) ? url : `${url}=${size}`;
}

async function fetchBinary(url, timeoutMs = 45000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function convert(input, output, args) {
  execFileSync("convert", [input, ...args, output], { stdio: "pipe" });
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  let total = 0;
  for (const app of APPS) {
    const dir = path.join(OUT, app.slug);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });

    let data = null;
    try {
      const res = await fetch(WORKER + encodeURIComponent(app.playStoreId), {
        signal: AbortSignal.timeout(45000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();
    } catch (err) {
      console.warn(`! ${app.slug}: worker failed (${err.message}); using placeholders`);
    }

    const tmpLogo = path.join(dir, "_logo.img");
    if (data && data.logo) {
      try {
        fs.writeFileSync(tmpLogo, await fetchBinary(sized(data.logo, "w256")));
        convert(tmpLogo, path.join(dir, "icon.webp"), [
          "-resize", "256x256^",
          "-gravity", "center",
          "-extent", "256x256",
          "-strip",
          "-quality", "88",
          "-define", "webp:method=6",
        ]);
        fs.rmSync(tmpLogo, { force: true });
        total++;
      } catch (err) {
        console.warn(`! ${app.slug} icon: ${err.message}`);
      }
    }
    if (!fs.existsSync(path.join(dir, "icon.webp"))) {
      const tmp = path.join(dir, "_placeholder.png");
      execFileSync("convert", [
        "-size", "256x256",
        `gradient:${app.color}-#0a120d`,
        "-gravity", "center",
        "-fill", "#04130a",
        "-font", "DejaVu-Sans-Bold",
        "-pointsize", "72",
        "-annotate", "0", app.glyph,
        path.join(dir, "icon.webp"),
      ]);
      fs.rmSync(tmp, { force: true });
    }

    const shots = (data && data.screenshots ? data.screenshots : []).slice(0, 4);
    for (let i = 0; i < 4; i++) {
      const out = path.join(dir, `screen-${i + 1}.webp`);
      if (shots[i]) {
        const tmp = path.join(dir, `_shot-${i + 1}.img`);
        try {
          fs.writeFileSync(tmp, await fetchBinary(sized(shots[i], "w720")));
          convert(tmp, out, [
            "-resize", "720x1600>",
            "-strip",
            "-quality", "84",
            "-define", "webp:method=6",
          ]);
          fs.rmSync(tmp, { force: true });
          total++;
        } catch (err) {
          console.warn(`! ${app.slug} screenshot ${i + 1}: ${err.message}`);
        }
        await sleep(140);
      }
      if (!fs.existsSync(out)) {
        execFileSync("convert", [
          "-size", "720x1560",
          `gradient:${app.color}-#08100c`,
          "-gravity", "center",
          "-fill", "rgba(4,19,10,0.85)",
          "-font", "DejaVu-Sans-Bold",
          "-pointsize", "96",
          "-annotate", "0", app.glyph,
          out,
        ]);
      }
    }
    console.log(`✓ ${app.slug}`);
  }
  console.log(`Done. ${total} images optimized into ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
