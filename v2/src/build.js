/* ============================================================
   AMAN KUSHWAHA — V2 STATIC SITE GENERATOR
   Usage:
     node v2/src/build.js --out _site/v2 --base /v2/ --mode preview
     node v2/src/build.js --out _site       --base /    --mode live
   ============================================================ */

const fs = require("fs");
const path = require("path");
const {
  SITE,
  SOCIALS,
  EXPERIENCE,
  SKILL_GROUPS,
  PROCESS,
  APPS,
  POSTS,
  FAQ,
  STATS,
} = require("./content");

/* ---------------- args ---------------- */
function getArg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = process.argv[i + 1];
  return v && !v.startsWith("--") ? v : true;
}
function normalizeBase(v) {
  let b = String(v || "/").trim();
  if (!b.startsWith("/")) b = "/" + b;
  if (!b.endsWith("/")) b += "/";
  return b.replace(/\/{2,}/g, "/");
}
const OUT = path.resolve(getArg("out", path.join(__dirname, "..", "dist")));
const BASE = normalizeBase(getArg("base", "/"));
const MODE = getArg("mode", "live") === "preview" ? "preview" : "live";
const IS_PREVIEW = MODE === "preview";
const ORIGIN = SITE.url.replace(/\/+$/, "");

// Newest writing first everywhere.
POSTS.sort((a, b) => String(b.date).localeCompare(String(a.date)));

// Hidden apps stay in content.js/assets for easy restoration, but never render
// or enter the sitemap, schema, llms.txt, filters, or related-project lists.
const PUBLIC_APPS = APPS.filter((app) => !app.hidden);

// Safety: never let a bad --out wipe the source tree.
if (OUT === path.resolve(__dirname, "..") || OUT === path.resolve(__dirname, "..", "src")) {
  throw new Error(`Refusing to write into source directory: ${OUT}`);
}

/* ---------------- url helpers ---------------- */
function joinPath(base, p) {
  if (!p) return base;
  return base.replace(/\/+$/, "") + "/" + String(p).replace(/^\/+/, "");
}
function href(p = "") {
  return joinPath(BASE, p);
}
function abs(p = "") {
  return ORIGIN + joinPath(BASE, p);
}
const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");

/* ---------------- icons ---------------- */
const ICONS = {
  arrow: `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 11L11 3m0 0H4m7 0v7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  github: `<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`,
  mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 7l8.5 6 8.5-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  mountain: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 19L9.5 7l4 7 2.5-4L21 19H3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="17" cy="6" r="2" stroke="currentColor" stroke-width="1.8"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M.93 1.1C.37 1.76.05 2.66.05 3.7v8.6c0 1.04.32 1.94.88 2.6l.08.08L8.6 8.64V7.36L.93 1.1zM9.42 8.56v-1.47l-.65-.58h-.06L1.55.64C1.87.4 2.29.26 2.78.26h-.01l.44.27 6.98 6.23.23.2.07.03-1.07 1.57zM10.42 7.98l1.55-1.37-3.22-2.85.48-.42L10.42 7.98v0zM1.63.91c.31-.24.73-.4 1.26-.4.02 0 .04.01.06.02l4.79 4.02-.68.66L1.62.91zM10.42 7.98v.02l-1.17 1.44.53.47 3.62 3.22c.41-.34.6-.94.59-1.72l.02-4.64c0-.48-.13-.87-.4-1.15l-.55.49-2.62 2.87zM9.93 9.94l-1.32 1.16L.95 15.04l-.07.07c.21.16.47.25.76.25.53 0 1.06-.2 1.45-.58l7.35-6.51-1.51-1.33v0z"/></svg>`,
  chevron: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 10l4-4 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
};

function socialIcon(name) {
  if (name === "github") return ICONS.github;
  if (name === "himalayas") return ICONS.mountain;
  if (name === "mail") return ICONS.mail;
  return ICONS.arrow;
}

/* ---------------- schema ---------------- */
function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": abs("#person"),
    name: SITE.name,
    givenName: SITE.firstName,
    jobTitle: SITE.role,
    description: SITE.shortBio,
    url: abs(""),
    image: abs(SITE.ogImage),
    email: SITE.email,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Veer Narmad South Gujarat University",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ankleshwar",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Android development",
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Clean Architecture",
      "Firebase",
      "AdMob",
      "Google Play",
      "16 KB page size",
    ],
    sameAs: [SITE.github, SITE.himalayas, SITE.linkedin, SITE.playStoreDeveloper].filter(Boolean),
  };
}
function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("#website"),
    url: abs(""),
    name: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
    inLanguage: "en",
    author: { "@id": abs("#person") },
  };
}
function profilePageSchema(pathName = "") {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: abs(pathName),
    name: `${SITE.name} — ${SITE.role}`,
    mainEntity: { "@id": abs("#person") },
    inLanguage: "en",
  };
}
function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}
function itemListSchema(apps) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Android apps built by Aman Kushwaha",
    numberOfItems: apps.length,
    itemListElement: apps.map((app, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(`projects/${app.slug}/`),
      name: app.name,
    })),
  };
}
function appSchema(app) {
  const appSchemaObj = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    applicationCategory: app.filter === "Games" || app.filter === "Game" ? "GameApplication" : "UtilitiesApplication",
    operatingSystem: "Android",
    description: app.description,
    url: app.published ? app.playStoreUrl : abs(`projects/${app.slug}/`),
    image: abs(app.icon),
    author: { "@id": abs("#person") },
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    inLanguage: "en",
  };
  return appSchemaObj;
}
function blogPostingSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@id": abs("#person") },
    image: abs(SITE.ogImage),
    mainEntityOfPage: abs(`blog/${post.slug}/`),
    keywords: post.tags.join(", "),
    articleSection: "Android",
    inLanguage: "en",
  };
}
function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/* ---------------- head ---------------- */
function head(opts) {
  const {
    title,
    description,
    pagePath = "",
    type = "website",
    image = SITE.ogImage,
    schemas = [],
    noindex = false,
    extraHead = "",
  } = opts;
  const canonical = abs(pagePath);
  const ogImage = abs(image);
  const ogImageType = /\.png$/i.test(image) ? "image/png" : /\.webp$/i.test(image) ? "image/webp" : "image/jpeg";
  const robots =
    noindex || IS_PREVIEW
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const schemaTags = schemas
    .filter(Boolean)
    .map((s) => `<script type="application/ld+json">${json(s)}</script>`)
    .join("\n    ");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="${esc(SITE.name)}" />
    <meta name="robots" content="${robots}" />
    <meta name="theme-color" content="#060907" />
    <meta name="color-scheme" content="dark" />
    <meta name="geo.region" content="IN-GJ" />
    <meta name="geo.placename" content="Ankleshwar, Gujarat, India" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/svg+xml" href="${href("assets/favicon.svg")}" />
    <link rel="apple-touch-icon" href="${href("assets/apple-touch-icon.png")}" />
    <link rel="manifest" href="${href("site.webmanifest")}" />
    <link rel="alternate" type="application/rss+xml" title="Aman Kushwaha — Android Notes" href="${abs("feed.xml")}" />
    <link rel="me" href="${SITE.github}" />
    <link rel="me" href="${SITE.himalayas}" />
    <link rel="preload" href="${href("assets/fonts/space-grotesk.woff2")}" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="${href("assets/fonts/jetbrains-mono.woff2")}" as="font" type="font/woff2" crossorigin />

    <meta property="og:type" content="${esc(type)}" />
    <meta property="og:site_name" content="Aman Kushwaha — Android Developer" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:type" content="${ogImageType}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Aman Kushwaha — Android Developer" />
    <meta property="og:locale" content="en_IN" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="Aman Kushwaha — Android Developer" />

    <link rel="stylesheet" href="${href("assets/css/site.css")}" />
    ${extraHead}
    ${schemaTags}
  </head>`;
}

/* ---------------- shared chrome ---------------- */
function logoSvg() {
  return `<svg class="brand-svg" width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="3" y="8" width="26" height="19" rx="8" stroke="currentColor" stroke-width="2"/>
    <path d="M7 3l4 5M25 3l-4 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <rect x="10" y="13" width="3" height="5" rx="1.5" fill="currentColor"/>
    <rect x="19" y="13" width="3" height="5" rx="1.5" fill="currentColor"/>
    <circle cx="16" cy="22" r="1.4" fill="currentColor"/>
  </svg>`;
}

function header(active = "") {
  const links = [
    { key: "work", label: "Work", href: `${href("")}#work` },
    { key: "about", label: "About", href: href("about/") },
    { key: "projects", label: "Projects", href: href("projects/") },
    { key: "blog", label: "Writing", href: href("blog/") },
    { key: "resume", label: "Resume", href: href("resume/") },
    { key: "contact", label: "Contact", href: href("contact/") },
  ];
  const nav = links
    .map(
      (l) =>
        `<a href="${l.href}" class="nav-link${active === l.key ? " is-active" : ""}"${
          active === l.key ? ' aria-current="page"' : ""
        }>${l.label}</a>`
    )
    .join("");
  const mobile = links
    .map((l) => `<a href="${l.href}" class="mob-link">${l.label}</a>`)
    .join("");
  return `<a class="skip-link" href="#main">Skip to content</a>
  <div class="cursor-dot" aria-hidden="true"></div>
  <div class="cursor-ring" aria-hidden="true"></div>
  <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>
  <div class="ambient-glow" id="ambient-glow" aria-hidden="true"></div>
  <div class="grain" aria-hidden="true"></div>

  <header class="site-nav" id="site-nav">
    <div class="nav-inner">
      <a class="brand" href="${href("")}" aria-label="${esc(SITE.name)} — home">
        <span class="brand-mark">${logoSvg()}</span>
        <span class="brand-text">aman<span class="brand-dot">_</span>dev</span>
      </a>
      <nav class="nav-links" aria-label="Primary">${nav}</nav>
      <a class="btn btn-primary nav-cta magnetic" href="${href("contact/")}">Hire me ${ICONS.arrow}</a>
      <button class="nav-burger" id="nav-burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
  <nav class="mobile-menu" id="mobile-menu" aria-hidden="true" aria-label="Mobile">
    ${mobile}
    <a class="btn btn-primary mob-cta" href="${href("contact/")}">Hire me ${ICONS.arrow}</a>
  </nav>`;
}

function footer() {
  const year = new Date().getFullYear();
  const socials = SOCIALS.map(
    (s) =>
      `<a class="social-link" href="${s.href}" ${
        s.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""
      }>${socialIcon(s.icon)}<span>${s.label}</span></a>`
  ).join("");
  return `<footer class="site-foot">
    <div class="foot-inner">
      <div class="foot-brand">
        <a class="brand" href="${href("")}">
          <span class="brand-mark">${logoSvg()}</span>
          <span class="brand-text">aman<span class="brand-dot">_</span>dev</span>
        </a>
        <p>Android developer building fast, stable Kotlin apps. Based in Gujarat, India. Open to remote and on-site work.</p>
        <div class="foot-socials">${socials}</div>
      </div>
      <div class="foot-col">
        <h3>Explore</h3>
        <a href="${href("")}#work">Selected work</a>
        <a href="${href("projects/")}">All projects</a>
        <a href="${href("about/")}">About</a>
        <a href="${href("resume/")}">Resume</a>
      </div>
      <div class="foot-col">
        <h3>More</h3>
        <a href="${href("blog/")}">Writing</a>
        <a href="${href("contact/")}">Contact</a>
        <a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>
        <a href="${SITE.himalayas}" target="_blank" rel="noopener">Himalayas</a>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© ${year} ${esc(SITE.name)}. All systems nominal.</span>
      <span class="mono">Built with Kotlin energy · ${esc(SITE.locationShort)}</span>
    </div>
  </footer>
  <script src="${href("assets/js/site.js")}" defer></script>`;
}

function page({ title, description, pagePath = "", type = "website", schemas = [], body, active = "", bodyClass = "", noindex = false, image = SITE.ogImage }) {
  return `${head({
    title,
    description,
    pagePath,
    type,
    schemas,
    noindex,
    image,
  })}
  <body class="${bodyClass}">
    ${header(active)}
    <main id="main">
      ${body}
    </main>
    ${footer()}
  </body>
</html>`;
}

/* ---------------- UI pieces ---------------- */
function sectionHead(kicker, title, text = "") {
  return `<div class="section-head" data-reveal>
    <span class="section-kicker mono">${kicker}</span>
    <h2 class="section-title">${title}</h2>
    ${text ? `<p class="section-lede">${text}</p>` : ""}
  </div>`;
}

function statStrip() {
  return `<div class="stat-strip" data-reveal>
    ${STATS.map(
      (s) => `<div class="stat">
        <span class="stat-value" data-count="${s.value}" data-decimals="${s.decimals}" data-suffix="${s.suffix}">${s.value}${s.suffix}</span>
        <span class="stat-label mono">${s.label}</span>
      </div>`
    ).join("")}
  </div>`;
}

function appCard(app, i = 0) {
  const play = app.published
    ? `<a class="app-link" href="${app.playStoreUrl}" target="_blank" rel="noopener" aria-label="Open ${esc(app.name)} on Google Play">${ICONS.play}<span>Play Store</span></a>`
    : `<span class="app-link is-muted">${ICONS.play}<span>Unpublished</span></span>`;
  return `<article class="app-card tilt" data-reveal data-category="${app.filter}" style="--i:${i};--app-color:${app.color}">
    <a class="app-card-main" href="${href(`projects/${app.slug}/`)}" aria-label="Read the ${esc(app.name)} case study">
      <div class="app-icon-wrap">
        <img class="app-icon" src="${href(app.icon)}" alt="${esc(app.name)} app icon" width="72" height="72" loading="lazy" />
        <span class="app-glow" aria-hidden="true"></span>
      </div>
      <div class="app-card-top">
        <span class="badge mono">${esc(app.category)}</span>
        ${app.published ? "" : '<span class="badge badge-warn mono">Unpublished</span>'}
      </div>
      <h3>${esc(app.name)}</h3>
      <p>${esc(app.tagline)}</p>
      <div class="app-stats mono">
        <span>${esc(app.installs)} installs</span>
        <span>${app.rating === "New" ? "New release" : `${esc(app.rating)}★`}</span>
      </div>
      <div class="chips">${app.stack.slice(0, 3).map((t) => `<span class="chip mono">${esc(t)}</span>`).join("")}</div>
    </a>
    <div class="app-card-foot">
      <span class="case-link mono">Case study ${ICONS.arrow}</span>
      ${play}
    </div>
  </article>`;
}

function postCard(post, i = 0) {
  return `<article class="post-card" data-reveal style="--i:${i};--post-accent:${post.accent}">
    <a href="${href(`blog/${post.slug}/`)}" class="post-card-main">
      <div class="post-meta mono"><span>${esc(post.displayDate)}</span><span>${esc(post.readingTime)}</span></div>
      <h3>${esc(post.title)}</h3>
      <p>${esc(post.description)}</p>
      <div class="chips">${post.tags.slice(0, 3).map((t) => `<span class="chip mono">${esc(t)}</span>`).join("")}</div>
      <span class="case-link mono">Read note ${ICONS.arrow}</span>
    </a>
  </article>`;
}

function breadcrumbs(items) {
  return `<nav class="breadcrumbs mono" aria-label="Breadcrumb">
    ${items
      .map((item, i) =>
        i === items.length - 1
          ? `<span aria-current="page">${esc(item.name)}</span>`
          : `<a href="${href(item.path)}">${esc(item.name)}</a><span class="crumb-sep">/</span>`
      )
      .join("")}
  </nav>`;
}

/* ---------------- hero ---------------- */
function heroRobot() {
  const featured = PUBLIC_APPS.filter((a) => a.featured).slice(0, 4);
  return `<div class="hero-visual" data-reveal>
    <div class="orbit orbit-1" aria-hidden="true"></div>
    <div class="orbit orbit-2" aria-hidden="true"></div>
    <div class="robot-glow" aria-hidden="true"></div>
    <svg class="robot" viewBox="0 0 420 480" role="img" aria-label="Android robot mascot">
      <defs>
        <linearGradient id="robotBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#76F5B0"/>
          <stop offset="1" stop-color="#1FAE63"/>
        </linearGradient>
        <linearGradient id="robotHead" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8AF9BE"/>
          <stop offset="1" stop-color="#2DD47A"/>
        </linearGradient>
        <radialGradient id="robotShine" cx="0.3" cy="0.2" r="0.85">
          <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/>
          <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse class="robot-shadow" cx="210" cy="448" rx="118" ry="16" fill="rgba(0,0,0,.5)"/>
      <g class="robot-antennae">
        <path d="M150 94 L130 46" stroke="#3DDC84" stroke-width="8" stroke-linecap="round"/>
        <circle cx="128" cy="41" r="10" fill="#A7F3D0"/>
        <path d="M270 94 L290 46" stroke="#3DDC84" stroke-width="8" stroke-linecap="round"/>
        <circle cx="292" cy="41" r="10" fill="#A7F3D0"/>
      </g>
      <g class="robot-legs">
        <rect x="158" y="332" width="34" height="82" rx="17" fill="url(#robotBody)"/>
        <rect x="228" y="332" width="34" height="82" rx="17" fill="url(#robotBody)"/>
      </g>
      <g class="robot-arm robot-arm-left">
        <rect x="76" y="252" width="38" height="120" rx="19" fill="url(#robotBody)" transform="rotate(11 95 312)"/>
      </g>
      <g class="robot-arm robot-arm-right">
        <rect x="306" y="252" width="38" height="120" rx="19" fill="url(#robotBody)" transform="rotate(-11 325 312)"/>
      </g>
      <rect x="120" y="246" width="180" height="132" rx="52" fill="url(#robotBody)"/>
      <rect x="140" y="266" width="140" height="82" rx="36" fill="#0A120D" opacity=".32"/>
      <circle cx="180" cy="306" r="7" fill="#A7F3D0"/>
      <rect x="198" y="299" width="72" height="14" rx="7" fill="#A7F3D0" opacity=".78"/>
      <rect x="96" y="86" width="228" height="162" rx="74" fill="url(#robotHead)"/>
      <rect x="96" y="86" width="228" height="162" rx="74" fill="url(#robotShine)"/>
      <circle cx="96" cy="167" r="12" fill="#2DD47A"/>
      <circle cx="324" cy="167" r="12" fill="#2DD47A"/>
      <g class="robot-eyes">
        <circle cx="168" cy="166" r="17" fill="#07120C"/>
        <circle cx="252" cy="166" r="17" fill="#07120C"/>
        <g class="robot-pupil robot-pupil-left"><circle cx="168" cy="166" r="6" fill="#A7F3D0"/></g>
        <g class="robot-pupil robot-pupil-right"><circle cx="252" cy="166" r="6" fill="#A7F3D0"/></g>
      </g>
      <path d="M186 210 Q210 224 234 210" stroke="#07120C" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/>
    </svg>
    ${featured
      .map(
        (app, i) => `<a class="hero-float float-${i + 1} glass-soft" href="${href(`projects/${app.slug}/`)}" aria-label="${esc(app.shortName)} case study">
          <img src="${href(app.icon)}" alt="" width="34" height="34" loading="eager" />
          <span><strong>${esc(app.installs)}</strong><small>${esc(app.shortName)}</small></span>
        </a>`
      )
      .join("")}
    <div class="hero-status glass-soft mono"><span class="status-dot"></span> AVAILABLE FOR WORK</div>
  </div>`;
}

function hero() {
  return `<section class="hero" id="top">
    <div class="hero-copy">
      <div class="status-pill" data-reveal><span class="status-dot"></span><span>Available for work · ${esc(SITE.locationShort)}</span></div>
      <h1 class="hero-title" data-reveal>
        <span class="hero-name">Aman Kushwaha</span>
        <span class="hero-role">Android developer building apps that <em>feel alive</em>.</span>
      </h1>
      <p class="hero-lede" data-reveal>${esc(SITE.shortBio)}</p>
      <div class="hero-actions" data-reveal>
        <a class="btn btn-primary magnetic" href="#work">Explore my work ${ICONS.arrow}</a>
        <a class="btn btn-ghost magnetic" href="${href("resume/")}">View resume</a>
      </div>
      <div class="hero-meta mono" data-reveal>
        <span>${esc(SITE.location)}</span>
        <span class="meta-sep">/</span>
        <span>${esc(SITE.experienceYears)} years</span>
        <span class="meta-sep">/</span>
        <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>
      </div>
    </div>
    ${heroRobot()}
  </section>`;
}

function marquee() {
  const items = ["KOTLIN", "JETPACK COMPOSE", "MVVM", "CLEAN ARCHITECTURE", "FIREBASE", "ROOM", "COROUTINES", "ADMOB", "PLAY STORE", "16 KB READY"];
  const half = `<div class="marquee-half" aria-hidden="true">${items
    .map((i) => `<span class="mq-item mono">${i}</span><span class="mq-star">✦</span>`)
    .join("")}</div>`;
  return `<div class="marquee" aria-hidden="true"><div class="marquee-track">${half}${half}</div></div>`;
}

/* ---------------- sections ---------------- */
function aboutTeaser() {
  return `<section class="section" id="about">
    <div class="container">
      ${sectionHead("01 / About", "Production Android, not demo apps.", "I work on apps with real users, real release constraints, and real crash reports. That is where the interesting problems live.")}
      <div class="bento" data-reveal>
        <article class="bento-card bento-wide">
          <span class="bento-kicker mono">THE SHORT VERSION</span>
          <h3>I build Kotlin apps that survive contact with production.</h3>
          <p>2+ years of Android, 10 apps, 18.5M+ combined installs. I care about architecture, crash triage, 16 KB page-size compatibility, and the last 5% of polish that most people skip.</p>
          <a class="text-link mono" href="${href("about/")}">More about me ${ICONS.arrow}</a>
        </article>
        <article class="bento-card">
          <span class="bento-kicker mono">MOST RECENT ROLE</span>
          <h3>Android Developer</h3>
          <p>${esc(SITE.employer)} · ${esc(SITE.employerLocation)}<br /><span class="mono">Aug 2025 — Dec 2026</span></p>
          <span class="mini-status"><span class="status-dot"></span>Open to new roles</span>
        </article>
        <article class="bento-card bento-stat">
          <span class="bento-kicker mono">PORTFOLIO REACH</span>
          <strong>18.5M+</strong>
          <span>combined installs across 10 apps</span>
        </article>
        <article class="bento-card">
          <span class="bento-kicker mono">BASED IN</span>
          <h3>${esc(SITE.location)}</h3>
          <p>Open to remote and on-site roles. Comfortable with distributed teams and async communication.</p>
        </article>
        <article class="bento-card">
          <span class="bento-kicker mono">EDUCATION</span>
          <h3>BCA · ${esc(SITE.cgpa)} CGPA</h3>
          <p>Veer Narmad South Gujarat University · 2022–2025</p>
        </article>
      </div>
    </div>
  </section>`;
}

function workSection() {
  const featured = PUBLIC_APPS.filter((a) => a.featured);
  return `<section class="section" id="work">
    <div class="container">
      ${sectionHead("02 / Selected work", "Apps shipped & used by millions.", "A sample of the production apps I have worked on. Every card links to a full case study.")}
      <div class="app-grid">
        ${featured.map((a, i) => appCard(a, i)).join("")}
      </div>
      <div class="section-cta" data-reveal>
        <a class="btn btn-ghost magnetic" href="${href("projects/")}">View all ${PUBLIC_APPS.length} case studies ${ICONS.arrow}</a>
      </div>
    </div>
  </section>`;
}

function skillsSection() {
  return `<section class="section" id="skills">
    <div class="container">
      ${sectionHead("03 / Stack", "The tools behind the releases.", "Not a logo wall — the parts of the stack I actually use to ship and maintain production apps.")}
      <div class="skill-grid">
        ${SKILL_GROUPS.map(
          (g, i) => `<article class="skill-card" data-reveal style="--i:${i}">
            <span class="skill-icon mono">${esc(g.icon)}</span>
            <h3>${esc(g.title)}</h3>
            <div class="chips">${g.items.map((item) => `<span class="chip mono">${esc(item)}</span>`).join("")}</div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>`;
}

function experienceSection() {
  return `<section class="section" id="experience">
    <div class="container">
      ${sectionHead("04 / Experience", "Shipping in production.", "Two teams, one focus: Android apps that make it to the Play Store and stay stable.")}
      <div class="timeline">
        ${EXPERIENCE.map(
          (e, i) => `<article class="tl-item" data-reveal style="--i:${i}">
            <div class="tl-dot" aria-hidden="true"></div>
            <div class="tl-card">
              <div class="tl-top">
                <div>
                  <h3>${esc(e.role)}</h3>
                  <p class="tl-company">${esc(e.company)} <span>· ${esc(e.location)}</span></p>
                </div>
                <span class="tl-date mono">${esc(e.date)}</span>
              </div>
              <ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>`;
}

function processSection() {
  return `<section class="section" id="process">
    <div class="container">
      ${sectionHead("05 / Process", "How I ship.", "A simple loop that keeps releases predictable.")}
      <div class="process-grid">
        ${PROCESS.map(
          (p, i) => `<article class="process-card" data-reveal style="--i:${i}">
            <span class="process-num mono">${esc(p.number)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.text)}</p>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>`;
}

function writingSection() {
  return `<section class="section" id="writing">
    <div class="container">
      ${sectionHead("06 / Writing", "Notes from production.", "Technical notes on Android, releases, and the unglamorous work that keeps apps alive.")}
      <div class="post-grid">${POSTS.map((p, i) => postCard(p, i)).join("")}</div>
      <div class="section-cta" data-reveal><a class="btn btn-ghost magnetic" href="${href("blog/")}">Read all notes ${ICONS.arrow}</a></div>
    </div>
  </section>`;
}

function contactCta() {
  return `<section class="section" id="contact">
    <div class="container">
      <div class="contact-panel" data-reveal>
        <div>
          <span class="section-kicker mono">07 / Contact</span>
          <h2>Let's build something<br />people actually use<span class="grad">.</span></h2>
          <p>Open to Android roles, freelance work, and interesting side projects. I usually reply within 24 hours.</p>
          <div class="hero-actions">
            <a class="btn btn-primary magnetic" href="mailto:${SITE.email}">Email me ${ICONS.arrow}</a>
            <a class="btn btn-ghost magnetic" href="${href("contact/")}">Contact page</a>
          </div>
        </div>
        <div class="contact-side">
          <div class="contact-fact"><span class="mono">EMAIL</span><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></div>
          <div class="contact-fact"><span class="mono">LOCATION</span><span>${esc(SITE.location)}</span></div>
          <div class="contact-fact"><span class="mono">STATUS</span><span class="ok"><span class="status-dot"></span>${esc(SITE.availability)}</span></div>
          <div class="contact-fact"><span class="mono">ELSEWHERE</span><span class="contact-socials">${SOCIALS.map((s) => `<a href="${s.href}" ${s.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${s.label}</a>`).join(" · ")}</span></div>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------------- pages ---------------- */
function renderHome() {
  const body = `${hero()}
    ${marquee()}
    ${statStrip()}
    ${aboutTeaser()}
    ${workSection()}
    ${skillsSection()}
    ${experienceSection()}
    ${processSection()}
    ${writingSection()}
    ${contactCta()}`;
  return page({
    title: "Aman Kushwaha — Android Developer | Kotlin & Jetpack Compose",
    description: SITE.description,
    pagePath: "",
    schemas: [personSchema(), websiteSchema(), profilePageSchema()],
    body,
    active: "work",
    bodyClass: "page-home",
  });
}

function renderAbout() {
  const body = `<section class="page-hero">
    <div class="container">
      ${breadcrumbs([{ name: "Home", path: "" }, { name: "About", path: "about/" }])}
      <span class="section-kicker mono" data-reveal>About</span>
      <h1 data-reveal>Android developer with a<br /><span class="grad">production mindset.</span></h1>
      <p class="page-lede" data-reveal>I'm Aman Kushwaha. I build Kotlin apps that are fast, stable, and pleasant to use — and I stay with them through release, crash triage, and the next update.</p>
    </div>
  </section>
  <section class="section">
    <div class="container about-layout">
      <div class="prose" data-reveal>
        <h2>What I actually do</h2>
        <p>I'm an Android developer based in ${esc(SITE.location)}. Over the last 2+ years I've worked on 10 production apps with 18.5M+ combined installs, most recently at ${esc(SITE.employer)} in ${esc(SITE.employerLocation)} — from mass-market utilities to media and AI apps.</p>
        <p>My day-to-day is Kotlin, Jetpack Compose, MVVM, and Clean Architecture. I care about the parts of Android that decide whether an app survives: ANRs, memory, background work, API changes, target SDK migrations, 16 KB page sizes, and Play Store release hygiene.</p>
        <p>I like small, clear solutions. I like crash reports that are actually read. I like shipping a change without breaking a screen someone else owns. That is the standard I optimize for.</p>
        <h2>What I'm good at</h2>
        <ul>
          <li>Building and modernizing production Kotlin apps without risky rewrites.</li>
          <li>Clearing Android compatibility blockers like 16 KB page-size failures.</li>
          <li>Integrating REST APIs, Firebase, Room, AdMob, and Play Store releases.</li>
          <li>Using Crashlytics to turn a crash cluster into a fix.</li>
          <li>Working with remote teams and owning a feature end to end.</li>
        </ul>
        <h2>What I'm looking for</h2>
        <p>I'm open to Android roles and freelance work where the product has real users and the team cares about quality. Remote or on-site, as long as the problems are interesting.</p>
      </div>
      <aside class="about-aside" data-reveal>
        <div class="fact-card">
          <h3 class="mono">QUICK FACTS</h3>
          <div class="fact-row"><span>Name</span><strong>${esc(SITE.name)}</strong></div>
          <div class="fact-row"><span>Role</span><strong>${esc(SITE.role)}</strong></div>
          <div class="fact-row"><span>Based in</span><strong>${esc(SITE.location)}</strong></div>
          <div class="fact-row"><span>Experience</span><strong>${esc(SITE.experienceYears)} years</strong></div>
          <div class="fact-row"><span>Apps shipped</span><strong>10</strong></div>
          <div class="fact-row"><span>Installs</span><strong>18.5M+</strong></div>
          <div class="fact-row"><span>Education</span><strong>BCA · ${esc(SITE.cgpa)} CGPA</strong></div>
          <div class="fact-row"><span>Status</span><strong class="ok"><span class="status-dot"></span>${esc(SITE.availability)}</strong></div>
        </div>
        <div class="fact-card">
          <h3 class="mono">ELSEWHERE</h3>
          ${SOCIALS.map((s) => `<a class="fact-link" href="${s.href}" ${s.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${socialIcon(s.icon)}<span>${s.label}</span>${ICONS.arrow}</a>`).join("")}
        </div>
      </aside>
    </div>
  </section>
  ${skillsSection()}
  ${experienceSection()}
  ${processSection()}
  ${contactCta()}`;
  return page({
    title: "About Aman Kushwaha — Android Developer in Gujarat, India",
    description: "About Aman Kushwaha, an Android developer in Gujarat, India. 10 apps, 18.5M+ installs, Kotlin, Jetpack Compose, MVVM, Clean Architecture, and production release experience.",
    pagePath: "about/",
    schemas: [personSchema(), profilePageSchema("about/"), breadcrumbSchema([{ name: "Home", path: "" }, { name: "About", path: "about/" }])],
    body,
    active: "about",
    bodyClass: "page-about",
  });
}

function renderProjects() {
  const filters = ["All", ...Array.from(new Set(PUBLIC_APPS.map((a) => a.filter)))];
  const body = `<section class="page-hero">
    <div class="container">
      ${breadcrumbs([{ name: "Home", path: "" }, { name: "Projects", path: "projects/" }])}
      <span class="section-kicker mono" data-reveal>Projects</span>
      <h1 data-reveal>Android apps built for<br /><span class="grad">the real world.</span></h1>
      <p class="page-lede" data-reveal>Nine public case studies from a ten-app portfolio across utilities, media, productivity, AI, and games — 18.5M+ combined installs. Every case study covers the problem, the approach, and the outcome.</p>
      <p class="snapshot-note mono" data-reveal>Install and rating figures are Google Play snapshots, December 2026.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="filter-bar" data-reveal role="group" aria-label="Filter projects">
        ${filters.map((f, i) => `<button class="filter-btn mono${i === 0 ? " is-active" : ""}" data-filter="${esc(f)}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(f)}</button>`).join("")}
      </div>
      <div class="app-grid" id="project-grid">${PUBLIC_APPS.map((a, i) => appCard(a, i)).join("")}</div>
      <p class="empty-state mono" id="empty-state" hidden>No projects in this category.</p>
    </div>
  </section>
  ${contactCta()}`;
  return page({
    title: "Android App Projects by Aman Kushwaha — 9 Case Studies, 18.5M+ Installs",
    description: "Explore 9 Android app case studies by Aman Kushwaha: Gallery (10M+), Voice Calculator (5M+), Show Caller, PDF Reader, Contacts, Street View, Arrow Escape, and more.",
    pagePath: "projects/",
    schemas: [itemListSchema(PUBLIC_APPS), breadcrumbSchema([{ name: "Home", path: "" }, { name: "Projects", path: "projects/" }])],
    body,
    active: "projects",
    bodyClass: "page-projects",
  });
}

function renderProject(app) {
  const related = PUBLIC_APPS.filter((a) => a.slug !== app.slug).slice(0, 3);
  const playBlock = app.published
    ? `<a class="btn btn-primary magnetic" href="${app.playStoreUrl}" target="_blank" rel="noopener">${ICONS.play} Play Store</a>`
    : `<span class="btn btn-ghost is-disabled">${ICONS.play} No longer published</span>`;
  const body = `<section class="project-hero">
    <div class="container">
      ${breadcrumbs([{ name: "Home", path: "" }, { name: "Projects", path: "projects/" }, { name: app.shortName, path: `projects/${app.slug}/` }])}
      <div class="project-hero-grid">
        <div class="project-copy" data-reveal>
          <div class="project-badges">
            <span class="badge mono">${esc(app.category)}</span>
            ${app.published ? `<span class="badge mono badge-ok">Live on Play Store</span>` : `<span class="badge mono badge-warn">Unpublished</span>`}
          </div>
          <h1>${esc(app.name)}</h1>
          <p class="page-lede">${esc(app.tagline)}</p>
          <p>${esc(app.description)}</p>
          <div class="hero-actions">${playBlock}<a class="btn btn-ghost magnetic" href="${href("contact/")}">Discuss a project</a></div>
          <div class="project-meta mono">
            <div><span>Role</span><strong>Android Developer</strong></div>
            <div><span>Platform</span><strong>Android</strong></div>
            <div><span>Year</span><strong>${esc(app.year)}</strong></div>
            <div><span>Installs</span><strong>${esc(app.installs)}</strong></div>
            <div><span>Rating</span><strong>${app.rating === "New" ? "New release" : `${esc(app.rating)}★`}</strong></div>
            <div><span>Status</span><strong>${app.published ? "Published" : "Unpublished"}</strong></div>
          </div>
        </div>
        <div class="project-visual" data-reveal>
          <div class="project-icon-big" style="--app-color:${app.color}"><img src="${href(app.icon)}" alt="${esc(app.name)} icon" width="132" height="132" /></div>
          <div class="project-shots">
            ${app.screenshots.slice(0, 2).map((s, i) => `<img src="${href(s)}" alt="${esc(app.name)} screenshot ${i + 1}" width="240" height="520" loading="lazy" />`).join("")}
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container project-layout">
      <article class="prose project-story" data-reveal>
        <h2>Overview</h2>
        <p>${esc(app.overview)}</p>
        <h2>The challenge</h2>
        <p>${esc(app.challenge)}</p>
        <h2>What I did</h2>
        <ul>${app.solution.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <h2>Outcome</h2>
        <ul class="outcome-list">${app.outcome.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
        <h2>What I learned</h2>
        <p>${esc(app.learned)}</p>
      </article>
      <aside class="project-aside" data-reveal>
        <div class="fact-card">
          <h3 class="mono">STACK</h3>
          <div class="chips">${app.stack.map((s) => `<span class="chip mono">${esc(s)}</span>`).join("")}</div>
        </div>
        <div class="fact-card">
          <h3 class="mono">PROJECT FACTS</h3>
          <div class="fact-row"><span>Category</span><strong>${esc(app.category)}</strong></div>
          <div class="fact-row"><span>Installs</span><strong>${esc(app.installs)}</strong></div>
          <div class="fact-row"><span>Rating</span><strong>${app.rating === "New" ? "New release" : `${esc(app.rating)}★`}</strong></div>
          <div class="fact-row"><span>Year</span><strong>${esc(app.year)}</strong></div>
          <div class="fact-row"><span>Status</span><strong>${app.published ? "Published" : "Unpublished"}</strong></div>
        </div>
        <div class="fact-card">
          <h3 class="mono">LINKS</h3>
          ${app.published ? `<a class="fact-link" href="${app.playStoreUrl}" target="_blank" rel="noopener">${ICONS.play}<span>Google Play</span>${ICONS.arrow}</a>` : `<span class="fact-link is-muted">${ICONS.play}<span>No longer published</span></span>`}
          <a class="fact-link" href="${href("contact/")}">${ICONS.mail}<span>Work with me</span>${ICONS.arrow}</a>
        </div>
      </aside>
    </div>
  </section>
  <section class="section">
    <div class="container">
      ${sectionHead("Screenshots", "Inside the app.", "A few screens from the product.")}
      <div class="shot-grid" data-reveal>
        ${app.screenshots.map((s, i) => `<button class="shot" data-lightbox="${href(s)}" aria-label="Open screenshot ${i + 1} for ${esc(app.name)}"><img src="${href(s)}" alt="${esc(app.name)} screenshot ${i + 1}" width="240" height="520" loading="lazy" /></button>`).join("")}
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      ${sectionHead("More work", "Keep exploring.")}
      <div class="app-grid">${related.map((a, i) => appCard(a, i)).join("")}</div>
    </div>
  </section>
  <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Screenshot preview">
    <button class="lightbox-close" id="lightbox-close" aria-label="Close preview">${ICONS.close}</button>
    <img id="lightbox-img" alt="" />
  </div>
  ${contactCta()}`;
  return page({
    title: `${app.name} — Android App Case Study | Aman Kushwaha`,
    description: `${app.tagline} Read the case study by Aman Kushwaha, an Android developer in Gujarat, India. ${app.installs} installs. Stack: ${app.stack.join(", ")}.`,
    pagePath: `projects/${app.slug}/`,
    type: "article",
    schemas: [personSchema(), appSchema(app), breadcrumbSchema([{ name: "Home", path: "" }, { name: "Projects", path: "projects/" }, { name: app.shortName, path: `projects/${app.slug}/` }])],
    body,
    active: "projects",
    bodyClass: "page-project",
  });
}

function renderResume() {
  const featured = PUBLIC_APPS.filter((a) => a.featured);
  const body = `<section class="page-hero resume-hero">
    <div class="container">
      ${breadcrumbs([{ name: "Home", path: "" }, { name: "Resume", path: "resume/" }])}
      <div class="resume-actions" data-reveal>
        <a class="btn btn-primary magnetic" href="${href("assets/aman-kushwaha-android-developer-resume.pdf")}" target="_blank" rel="noopener">Download PDF ${ICONS.arrow}</a>
        <button class="btn btn-ghost" id="print-resume" type="button">Print this page</button>
      </div>
      <span class="section-kicker mono" data-reveal>Resume</span>
      <h1 data-reveal>Aman Kushwaha</h1>
      <p class="resume-role" data-reveal>Android Developer · Kotlin · Jetpack Compose · MVVM · Clean Architecture</p>
      <p class="resume-contact mono" data-reveal>${esc(SITE.location)} · <a href="mailto:${SITE.email}">${esc(SITE.email)}</a> · <a href="${SITE.github}" target="_blank" rel="noopener">github.com/aman-099</a> · <a href="${SITE.himalayas}" target="_blank" rel="noopener">himalayas.app/@amankushwaha1</a></p>
      <div class="resume-summary" data-reveal>
        <p>Android developer with 2+ years of experience shipping production Kotlin apps. Worked across 10 apps with 18.5M+ combined installs, including a 10M+ install gallery app and a 5M+ install voice calculator. Strong in MVVM, Clean Architecture, Jetpack Compose, Firebase, AdMob, and Play Store release management.</p>
      </div>
    </div>
  </section>
  <section class="section resume-body">
    <div class="container resume-grid">
      <div>
        <h2 class="resume-h2">Experience</h2>
        ${EXPERIENCE.map(
          (e) => `<article class="resume-item">
            <div class="resume-item-top"><h3>${esc(e.role)} · ${esc(e.company)}</h3><span class="mono">${esc(e.date)}</span></div>
            <p class="resume-loc mono">${esc(e.location)}</p>
            <ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          </article>`
        ).join("")}
        <h2 class="resume-h2">Selected projects</h2>
        ${featured.map(
          (a) => `<article class="resume-project">
            <div class="resume-item-top"><h3>${esc(a.name)}</h3><span class="mono">${esc(a.installs)} · ${a.rating === "New" ? "New" : `${esc(a.rating)}★`}</span></div>
            <p>${esc(a.tagline)}</p>
            <p class="mono resume-stack">${a.stack.join(" · ")}</p>
          </article>`
        ).join("")}
      </div>
      <aside class="resume-side">
        <h2 class="resume-h2">Skills</h2>
        ${SKILL_GROUPS.map((g) => `<div class="resume-skill"><h3>${esc(g.title)}</h3><p>${g.items.map(esc).join(" · ")}</p></div>`).join("")}
        <h2 class="resume-h2">Education</h2>
        <div class="resume-skill"><h3>BCA · Veer Narmad South Gujarat University</h3><p>2022–2025 · ${esc(SITE.cgpa)} CGPA</p></div>
        <h2 class="resume-h2">Availability</h2>
        <div class="resume-skill"><h3>${esc(SITE.availability)}</h3><p>Remote or on-site · ${esc(SITE.location)}</p></div>
      </aside>
    </div>
  </section>
  ${contactCta()}`;
  return page({
    title: "Aman Kushwaha Resume — Android Developer (Kotlin, Compose)",
    description: "Resume of Aman Kushwaha, Android developer in Gujarat, India. 10 apps, 18.5M+ installs, Kotlin, Jetpack Compose, MVVM, Clean Architecture, Firebase, AdMob.",
    pagePath: "resume/",
    schemas: [personSchema(), breadcrumbSchema([{ name: "Home", path: "" }, { name: "Resume", path: "resume/" }])],
    body,
    active: "resume",
    bodyClass: "page-resume",
  });
}

function renderBlog() {
  const body = `<section class="page-hero">
    <div class="container">
      ${breadcrumbs([{ name: "Home", path: "" }, { name: "Writing", path: "blog/" }])}
      <span class="section-kicker mono" data-reveal>Writing</span>
      <h1 data-reveal>Android notes from<br /><span class="grad">production.</span></h1>
      <p class="page-lede" data-reveal>Technical notes on compatibility, Compose, architecture, and the unglamorous work that keeps apps alive. Written from real releases, not tutorials.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="post-grid post-grid-large">${POSTS.map((p, i) => postCard(p, i)).join("")}</div>
    </div>
  </section>
  ${contactCta()}`;
  return page({
    title: "Android Development Notes — Aman Kushwaha",
    description: "Android development notes by Aman Kushwaha on 16 KB page sizes, Jetpack Compose, production architecture, crash triage, and Play Store releases.",
    pagePath: "blog/",
    schemas: [
      personSchema(),
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Android notes from production",
        description: "Technical notes by Aman Kushwaha.",
        url: abs("blog/"),
        author: { "@id": abs("#person") },
      },
      breadcrumbSchema([{ name: "Home", path: "" }, { name: "Writing", path: "blog/" }]),
    ],
    body,
    active: "blog",
    bodyClass: "page-blog",
  });
}

function renderPost(post) {
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const toc = post.sections.map((s, i) => `<a href="#section-${i + 1}" class="toc-link">${esc(s.heading)}</a>`).join("");
  const body = `<article class="post">
    <header class="page-hero">
      <div class="container container-narrow">
        ${breadcrumbs([{ name: "Home", path: "" }, { name: "Writing", path: "blog/" }, { name: post.title, path: `blog/${post.slug}/` }])}
        <div class="post-meta mono" data-reveal><span>${esc(post.displayDate)}</span><span>${esc(post.readingTime)}</span></div>
        <h1 data-reveal>${esc(post.title)}</h1>
        <p class="page-lede" data-reveal>${esc(post.description)}</p>
        <div class="chips" data-reveal>${post.tags.map((t) => `<span class="chip mono">${esc(t)}</span>`).join("")}</div>
      </div>
    </header>
    <div class="container container-narrow post-layout">
      <aside class="toc" data-reveal>
        <h2 class="mono">ON THIS PAGE</h2>
        ${toc}
      </aside>
      <div class="prose post-prose" data-reveal>
        <p class="post-intro">${esc(post.intro)}</p>
        ${post.sections
          .map(
            (s, i) => `<section id="section-${i + 1}">
              <h2>${esc(s.heading)}</h2>
              ${s.html}
            </section>`
          )
          .join("")}
        <div class="author-box">
          <div class="author-avatar">AK</div>
          <div>
            <h3>Written by ${esc(SITE.name)}</h3>
            <p>Android developer in Gujarat, India. 10 apps, 18.5M+ combined installs. I write about production Android, release engineering, and the parts of the job that don't fit in a demo.</p>
            <div class="author-links mono"><a href="${href("about/")}">About</a><a href="${href("projects/")}">Projects</a><a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a></div>
          </div>
        </div>
      </div>
    </div>
  </article>
  <section class="section">
    <div class="container">
      ${sectionHead("Keep reading", "More notes.")}
      <div class="post-grid">${related.map((p, i) => postCard(p, i)).join("")}</div>
    </div>
  </section>`;
  return page({
    title: `${post.title} | Aman Kushwaha`,
    description: post.description,
    pagePath: `blog/${post.slug}/`,
    type: "article",
    schemas: [personSchema(), blogPostingSchema(post), breadcrumbSchema([{ name: "Home", path: "" }, { name: "Writing", path: "blog/" }, { name: post.title, path: `blog/${post.slug}/` }])],
    body,
    active: "blog",
    bodyClass: "page-post",
  });
}

function renderContact() {
  const body = `<section class="page-hero">
    <div class="container">
      ${breadcrumbs([{ name: "Home", path: "" }, { name: "Contact", path: "contact/" }])}
      <span class="section-kicker mono" data-reveal>Contact</span>
      <h1 data-reveal>Hire an Android developer<br /><span class="grad">who ships.</span></h1>
      <p class="page-lede" data-reveal>I'm open to Android roles, freelance work, and interesting side projects. Tell me what you're building and what's getting in the way.</p>
    </div>
  </section>
  <section class="section">
    <div class="container contact-layout">
      <div class="contact-main" data-reveal>
        <form class="contact-form" id="contact-form" action="https://formsubmit.co/ajax/${SITE.email}" method="POST">
          <input type="hidden" name="_subject" value="New message from aman-099.github.io" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <div class="field-row">
            <label class="field"><span class="mono">YOUR NAME</span><input type="text" name="name" placeholder="Your name" required autocomplete="name" /></label>
            <label class="field"><span class="mono">YOUR EMAIL</span><input type="email" name="email" placeholder="you@company.com" required autocomplete="email" /></label>
          </div>
          <label class="field"><span class="mono">MESSAGE</span><textarea name="message" rows="5" placeholder="Tell me about the project, role, or problem…" required></textarea></label>
          <button class="btn btn-primary magnetic" type="submit">Send message ${ICONS.arrow}</button>
          <p class="form-note" id="form-note" role="status" aria-live="polite"></p>
        </form>
      </div>
      <aside class="contact-aside" data-reveal>
        <div class="fact-card">
          <h3 class="mono">DIRECT</h3>
          <button class="copy-email" data-copy="${esc(SITE.email)}" type="button"><span>${esc(SITE.email)}</span><span class="mono">COPY</span></button>
          <div class="fact-row"><span>Location</span><strong>${esc(SITE.location)}</strong></div>
          <div class="fact-row"><span>Status</span><strong class="ok"><span class="status-dot"></span>${esc(SITE.availability)}</strong></div>
          <div class="fact-row"><span>Response</span><strong>Usually within 24 hours</strong></div>
        </div>
        <div class="fact-card">
          <h3 class="mono">ELSEWHERE</h3>
          ${SOCIALS.map((s) => `<a class="fact-link" href="${s.href}" ${s.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${socialIcon(s.icon)}<span>${s.label}</span>${ICONS.arrow}</a>`).join("")}
        </div>
      </aside>
    </div>
  </section>
  <section class="section">
    <div class="container container-narrow">
      ${sectionHead("FAQ", "Questions, answered.", "Quick answers for recruiters, founders, and teams.")}
      <div class="faq-list" data-reveal>
        ${FAQ.map(
          (f, i) => `<details class="faq-item"${i === 0 ? " open" : ""}>
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`
        ).join("")}
      </div>
    </div>
  </section>`;
  return page({
    title: "Hire Aman Kushwaha — Android Developer in India",
    description: "Contact Aman Kushwaha, an Android developer in Gujarat, India, for Android roles and freelance work. Kotlin, Jetpack Compose, MVVM, 10 apps, 18.5M+ installs.",
    pagePath: "contact/",
    schemas: [personSchema(), faqSchema(), breadcrumbSchema([{ name: "Home", path: "" }, { name: "Contact", path: "contact/" }])],
    body,
    active: "contact",
    bodyClass: "page-contact",
  });
}

function render404() {
  const body = `<section class="not-found">
    <div class="container">
      <div class="not-found-visual" aria-hidden="true">${logoSvg()}</div>
      <span class="section-kicker mono">404</span>
      <h1>This screen doesn't exist.</h1>
      <p>The page may have moved, or the link is wrong. Here are some better places to go.</p>
      <div class="hero-actions">
        <a class="btn btn-primary magnetic" href="${href("")}">Back home ${ICONS.arrow}</a>
        <a class="btn btn-ghost magnetic" href="${href("projects/")}">Browse projects</a>
      </div>
    </div>
  </section>`;
  return page({
    title: "Page not found — Aman Kushwaha",
    description: "Page not found. Browse the Android projects, writing, and resume of Aman Kushwaha.",
    pagePath: "404.html",
    body,
    noindex: true,
    bodyClass: "page-404",
  });
}

/* ---------------- feeds & files ---------------- */
function renderSitemap(pages) {
  const urls = pages
    .map(
      (p) => `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${esc(p.lastmod || SITE.updated)}</lastmod>
    <changefreq>${p.changefreq || "monthly"}</changefreq>
    <priority>${p.priority || "0.7"}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function renderRobots() {
  return `User-agent: *
Allow: /

# AI search and assistants — explicitly welcome
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${abs("sitemap.xml")}
`;
}

function renderLlms() {
  const pages = [
    ["Home", ""],
    ["About", "about/"],
    ["Projects", "projects/"],
    ["Resume", "resume/"],
    ["Writing", "blog/"],
    ["Contact", "contact/"],
    ...POSTS.map((p) => [p.title, `blog/${p.slug}/`]),
    ...PUBLIC_APPS.map((a) => [`${a.name} case study`, `projects/${a.slug}/`]),
  ];
  return `# Aman Kushwaha — Android Developer

> Aman Kushwaha is an Android developer based in Ankleshwar, Gujarat, India. He builds Kotlin apps with Jetpack Compose, MVVM, and Clean Architecture. He has shipped 10 apps with 18.5M+ combined installs.

## Key facts
- Name: Aman Kushwaha
- Role: Android Developer
- Location: Ankleshwar, Gujarat, India
- Most recent role: Android Developer at Vasundhara Infotech LLP, Surat, Gujarat (Aug 2025 — Dec 2026)
- Experience: 2+ years
- Apps shipped: 10 (9 public case studies)
- Combined installs: 18.5M+
- Education: BCA, Veer Narmad South Gujarat University (2022–2025), 8.14 CGPA
- Availability: ${SITE.availability}
- Email: ${SITE.email}
- GitHub: ${SITE.github}
- Himalayas: ${SITE.himalayas}

## Stack
Kotlin, Jetpack Compose, XML layouts, Material 3, MVVM, Clean Architecture, Coroutines and Flow, Room, Retrofit, Firebase, AdMob, Gradle, Play Store releases, 16 KB page-size compatibility.

## Public case studies
${PUBLIC_APPS.map(
  (a) =>
    `- ${a.name} — ${a.installs} installs${a.rating === "New" ? ", new release" : `, ${a.rating}★`}, ${a.category}. ${a.tagline}`
).join("\n")}

## FAQ
${FAQ.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages
${pages.map(([name, p]) => `- [${name}](${abs(p)})`).join("\n")}

## Contact
- Email: ${SITE.email}
- Portfolio: ${abs("")}
`;
}

function renderFeed() {
  const items = POSTS.map(
    (post) => `    <item>
      <title>${esc(post.title)}</title>
      <link>${abs(`blog/${post.slug}/`)}</link>
      <guid isPermaLink="true">${abs(`blog/${post.slug}/`)}</guid>
      <pubDate>${new Date(post.date + "T09:00:00Z").toUTCString()}</pubDate>
      <description>${esc(post.description)}</description>
    </item>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Aman Kushwaha — Android Notes</title>
    <link>${abs("blog/")}</link>
    <description>Android development notes by Aman Kushwaha.</description>
    <language>en</language>
    <lastBuildDate>${new Date(SITE.updated + "T09:00:00Z").toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

function renderManifest() {
  return JSON.stringify(
    {
      name: "Aman Kushwaha — Android Developer",
      short_name: "Aman Kushwaha",
      description: SITE.description,
      start_url: BASE,
      display: "standalone",
      background_color: "#060907",
      theme_color: "#3DDC84",
      icons: [
        { src: "assets/favicon.svg", sizes: "any", type: "image/svg+xml" },
        { src: "assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    null,
    2
  );
}

/* ---------------- write ---------------- */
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
function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, "utf8");
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  copyDir(path.join(__dirname, "..", "assets"), path.join(OUT, "assets"));

  // Concatenate source CSS into a single render-blocking file.
  const cssDir = path.join(OUT, "assets", "css");
  const cssFiles = ["base.css", "home.css", "components.css", "pages.css", "responsive.css"];
  const css = cssFiles
    .map((file) => fs.readFileSync(path.join(cssDir, file), "utf8"))
    .join("\n\n");
  fs.writeFileSync(path.join(cssDir, "site.css"), css, "utf8");
  // Keep the deploy artifact lean: only the concatenated stylesheet is linked.
  for (const file of cssFiles) fs.rmSync(path.join(cssDir, file), { force: true });

  const pages = [
    { file: "index.html", path: "", html: renderHome(), sitemap: { path: "", priority: "1.0", changefreq: "weekly" } },
    { file: "about/index.html", path: "about/", html: renderAbout(), sitemap: { path: "about/", priority: "0.9" } },
    { file: "projects/index.html", path: "projects/", html: renderProjects(), sitemap: { path: "projects/", priority: "0.9" } },
    ...PUBLIC_APPS.map((app) => ({
      file: `projects/${app.slug}/index.html`,
      path: `projects/${app.slug}/`,
      html: renderProject(app),
      sitemap: { path: `projects/${app.slug}/`, priority: "0.8" },
    })),
    { file: "resume/index.html", path: "resume/", html: renderResume(), sitemap: { path: "resume/", priority: "0.8" } },
    { file: "blog/index.html", path: "blog/", html: renderBlog(), sitemap: { path: "blog/", priority: "0.8" } },
    ...POSTS.map((post) => ({
      file: `blog/${post.slug}/index.html`,
      path: `blog/${post.slug}/`,
      html: renderPost(post),
      sitemap: { path: `blog/${post.slug}/`, priority: "0.7", lastmod: post.date, changefreq: "yearly" },
    })),
    { file: "contact/index.html", path: "contact/", html: renderContact(), sitemap: { path: "contact/", priority: "0.7" } },
    { file: "404.html", path: "404.html", html: render404(), sitemap: null },
  ];

  for (const p of pages) write(p.file, p.html);

  const sitemapPages = pages.filter((p) => p.sitemap).map((p) => ({ ...p.sitemap, lastmod: p.sitemap.lastmod || SITE.updated }));
  write("sitemap.xml", renderSitemap(sitemapPages));
  write("robots.txt", renderRobots());
  write("llms.txt", renderLlms());
  write("feed.xml", renderFeed());
  write("site.webmanifest", renderManifest());
  write(".nojekyll", "");

  console.log(`✓ v2 built: ${pages.length} pages → ${OUT} (base ${BASE}, mode ${MODE})`);
}

build();
