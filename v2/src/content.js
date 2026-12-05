/* ============================================================
   AMAN KUSHWAHA — V2 CONTENT (single source of truth)
   Facts are frozen as of December 2026.
   ============================================================ */

const SITE = {
  url: "https://aman-099.github.io",
  name: "Aman Kushwaha",
  firstName: "Aman",
  role: "Android Developer",
  tagline: "Android developer building apps that feel alive.",
  description:
    "Aman Kushwaha is an Android developer in Gujarat, India, building fast, stable Kotlin apps. 10 apps shipped, 18.5M+ combined installs, MVVM and Clean Architecture.",
  shortBio:
    "I'm Aman Kushwaha, a Kotlin Android developer with 2+ years of experience shipping production apps. I've built 10 apps with 18.5M+ combined installs using Kotlin, Jetpack Compose, MVVM, Clean Architecture, Firebase, and AdMob.",
  location: "Ankleshwar, Gujarat, India",
  locationShort: "Gujarat, India",
  email: "kushwahaamanbhunna@gmail.com",
  employer: "Vasundhara Infotech LLP",
  employerLocation: "Surat, Gujarat",
  education: "BCA · Veer Narmad South Gujarat University",
  educationYears: "2022 — 2025",
  cgpa: "8.14",
  experienceYears: "2+",
  appsCount: "10",
  installs: "18.5M+",
  averageRating: "4.2",
  availability: "Open to remote & on-site roles",
  availabilityShort: "Available for work",
  github: "https://github.com/aman-099",
  himalayas: "https://himalayas.app/@amankushwaha1",
  // Add LinkedIn / Play Store developer page here once confirmed.
  linkedin: "",
  playStoreDeveloper: "",
  ogImage: "assets/og/og-default.jpg",
  updated: "2026-12-05",
};

const SOCIALS = [
  { label: "GitHub", href: SITE.github, icon: "github" },
  { label: "Himalayas", href: SITE.himalayas, icon: "himalayas" },
  { label: "Email", href: `mailto:${SITE.email}`, icon: "mail" },
];

const EXPERIENCE = [
  {
    role: "Android Developer",
    company: "Vasundhara Infotech LLP",
    companyShort: "Vasundhara",
    location: "Surat, Gujarat",
    date: "Aug 2025 — Dec 2026",
    current: false,
    bullets: [
      "Designed and shipped production Android apps in Kotlin with MVVM and Clean Architecture.",
      "Modernized a 10-app portfolio (18.5M+ combined installs) and cleared Android 15+ 16 KB page-size blockers.",
      "Owned REST API integration, Firebase services, performance tuning, and end-to-end Play Store releases.",
      "Used Firebase Crashlytics for production triage and root-cause analysis across live apps.",
    ],
  },
  {
    role: "Android Developer",
    company: "Prime Solutions",
    companyShort: "Prime",
    location: "Bharuch, Gujarat",
    date: "May 2024 — Jul 2025",
    current: false,
    bullets: [
      "Built and maintained native Android apps in Kotlin and supported Flutter/Dart builds.",
      "Owned Git workflows, Gradle configuration, and CI/CD pipelines for automated builds and Play Store deployment.",
      "Collaborated with remote stakeholders from requirements through delivery.",
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Languages",
    icon: "</>",
    items: ["Kotlin", "Java", "Dart", "SQL"],
  },
  {
    title: "UI & Compose",
    icon: "UI",
    items: ["Jetpack Compose", "XML layouts", "Material 3", "View Binding", "Custom animations"],
  },
  {
    title: "Architecture",
    icon: "MV",
    items: ["MVVM", "Clean Architecture", "Modularization", "Coroutines & Flow", "WorkManager"],
  },
  {
    title: "Data & Network",
    icon: "DB",
    items: ["Retrofit", "OkHttp", "Room", "SQLite", "DataStore", "REST APIs", "JSON"],
  },
  {
    title: "Release & Tools",
    icon: "CI",
    items: ["Git", "Gradle", "R8 / ProGuard", "Android Studio", "Postman", "CI/CD", "Play Console"],
  },
  {
    title: "Quality & Growth",
    icon: "QA",
    items: ["AdMob", "AppLovin", "Firebase Crashlytics", "Firebase Analytics", "FCM", "16 KB page size", "Performance tuning"],
  },
];

const PROCESS = [
  {
    number: "01",
    title: "Understand",
    text: "Start with the user problem, the release constraints, and the metrics that matter. No architecture astronautics.",
  },
  {
    number: "02",
    title: "Design",
    text: "Shape the smallest clean solution: screens, state, data flow, failure states, and a migration path.",
  },
  {
    number: "03",
    title: "Build",
    text: "Kotlin, Compose, MVVM, and clean modules. Instrument as I go so production issues are visible early.",
  },
  {
    number: "04",
    title: "Ship",
    text: "Test on real devices, watch Play Console vitals, triage crashes, tune monetization, and keep improving.",
  },
];

const APPS = [
  {
    slug: "gallery",
    name: "Gallery — AI Photo Editor",
    shortName: "Gallery",
    category: "Media",
    filter: "Media",
    glyph: "GA",
    color: "#3DDC84",
    year: "2025",
    installs: "10M+",
    rating: "4.5",
    ratingCount: "—",
    published: true,
    featured: true,
    playStoreId: "com.gallery.photo.image.album.viewer.video",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.gallery.photo.image.album.viewer.video",
    tagline: "10M+ installs. Rebuilt on Kotlin, MVVM, and Clean Architecture.",
    description:
      "A high-volume gallery and AI photo editor used by millions. I rebuilt core flows on Kotlin and Clean Architecture and cleared Android 15+ 16 KB page-size blockers.",
    overview:
      "Gallery is a mass-market Android photo gallery and editor with a large existing user base. The work here was not a greenfield build — it was modernizing a production app without disrupting millions of users.",
    challenge:
      "The app needed a stronger Kotlin architecture and Android 15+ 16 KB page-size compatibility. Play Store updates were at risk, and any regression would have been visible to a very large audience.",
    solution: [
      "Rebuilt core gallery flows in Kotlin with MVVM and Clean Architecture.",
      "Audited native dependencies and aligned them with 16 KB page-size requirements.",
      "Added Firebase Crashlytics triage and tighter release checks.",
      "Kept the migration incremental so updates could ship without in-app downtime.",
    ],
    outcome: [
      "10M+ installs on Google Play",
      "4.5★ rating",
      "Android 15+ 16 KB page-size blockers cleared",
      "Play Store update pipeline unblocked",
    ],
    learned:
      "Large apps do not need a risky rewrite. An incremental migration with strong release checks can modernize architecture while keeping production stable.",
    stack: ["Kotlin", "MVVM", "Clean Architecture", "Android SDK", "Firebase Crashlytics", "16 KB page size"],
    icon: "assets/apps/gallery/icon.webp",
    screenshots: [
      "assets/apps/gallery/screen-1.webp",
      "assets/apps/gallery/screen-2.webp",
      "assets/apps/gallery/screen-3.webp",
      "assets/apps/gallery/screen-4.webp",
    ],
  },
  {
    slug: "voice-calculator",
    name: "Voice Calculator",
    shortName: "Voice Calculator",
    category: "Utility",
    filter: "Utility",
    glyph: "VC",
    color: "#2DD4BF",
    year: "2025",
    installs: "5M+",
    rating: "4.1",
    ratingCount: "—",
    published: true,
    featured: true,
    playStoreId: "com.voice.calculator.speak.talking.app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.voice.calculator.speak.talking.app",
    tagline: "A 5M+ install voice-first calculator.",
    description:
      "A voice calculator that turns speech into instant calculations, built for speed, clarity, and accessibility.",
    overview:
      "Voice Calculator lets people calculate hands-free. It is a utility app with a very simple promise: speak a calculation, get an answer, and never fight the interface.",
    challenge:
      "Speech recognition has to work across accents, background noise, and low-end devices while still offering a reliable keypad fallback. The UI has to stay fast and obvious.",
    solution: [
      "Integrated Android speech recognition with a resilient fallback to keypad input.",
      "Built a safe expression parser with clear error states.",
      "Used MVVM to keep state predictable and testable.",
      "Optimized the layout for one-handed use and accessibility.",
    ],
    outcome: ["5M+ installs", "4.1★ rating", "Voice and keypad input in one flow", "Accessible, fast utility UI"],
    learned:
      "For utility apps, reliability beats cleverness. The best feature is the one that still works when recognition fails.",
    stack: ["Kotlin", "SpeechRecognizer", "MVVM", "Material Components", "Coroutines"],
    icon: "assets/apps/voice-calculator/icon.webp",
    screenshots: [
      "assets/apps/voice-calculator/screen-1.webp",
      "assets/apps/voice-calculator/screen-2.webp",
      "assets/apps/voice-calculator/screen-3.webp",
      "assets/apps/voice-calculator/screen-4.webp",
    ],
  },
  {
    slug: "show-caller",
    name: "Show Caller ID & Phone Dialer",
    shortName: "Show Caller",
    category: "Utility",
    filter: "Utility",
    glyph: "SC",
    color: "#A7F3D0",
    year: "2025",
    installs: "1M+",
    rating: "4.1",
    ratingCount: "—",
    published: true,
    featured: true,
    playStoreId: "phonedialer.call.smscontacts.message",
    playStoreUrl: "https://play.google.com/store/apps/details?id=phonedialer.call.smscontacts.message",
    tagline: "1M+ installs. Caller ID and dialer built for trust.",
    description:
      "A caller ID and phone dialer app used by over a million people. Focused on clear permissions, fast dialing, and production stability.",
    overview:
      "Show Caller ID combines caller identification with a phone dialer. It lives in a sensitive Android permission space, so clarity and trust matter as much as speed.",
    challenge:
      "Deliver caller identification and a fast dialer while handling Android telephony APIs and permissions safely across devices and OEM skins.",
    solution: [
      "Built caller ID and dialer flows with Android telephony APIs.",
      "Used MVVM and Room for predictable state and local caching.",
      "Added Firebase analytics and crash reporting for production visibility.",
      "Tuned permission prompts and empty states for first-run clarity.",
    ],
    outcome: ["1M+ installs", "4.1★ rating", "Production crash monitoring with Firebase", "Fast dialer and caller ID flows"],
    learned:
      "In permission-heavy apps, trust is a feature. Clear prompts and graceful denial states reduce support pain and improve retention.",
    stack: ["Kotlin", "MVVM", "Room", "Telephony APIs", "Firebase"],
    icon: "assets/apps/show-caller/icon.webp",
    screenshots: [
      "assets/apps/show-caller/screen-1.webp",
      "assets/apps/show-caller/screen-2.webp",
      "assets/apps/show-caller/screen-3.webp",
      "assets/apps/show-caller/screen-4.webp",
    ],
  },
  {
    slug: "pdf-reader",
    name: "PDF Reader: Edit & View",
    shortName: "PDF Reader",
    category: "Productivity",
    filter: "Productivity",
    glyph: "PDF",
    color: "#FF8A65",
    year: "2025",
    installs: "1M+",
    rating: "4.5",
    ratingCount: "—",
    published: false,
    featured: true,
    playStoreId: "com.scanner.phone.document.pdf.files.creator",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.scanner.phone.document.pdf.files.creator",
    tagline: "1M+ installs. 16 KB page-size migration and AdMob integration.",
    description:
      "A PDF reader with a large existing audience. I resolved Android 16 KB page-size compatibility and stabilized AdMob integration. The app is no longer published.",
    overview:
      "PDF Reader had a large installed base and legacy dependencies. The work focused on Android 16 KB page-size compatibility, dependency migration, and AdMob monetization. The app is no longer published, but the engineering lessons remain relevant.",
    challenge:
      "The app needed Android 16 KB page-size compatibility and a legacy dependency migration while keeping AdMob monetization healthy. Native libraries and old SDKs were the main risks.",
    solution: [
      "Audited native libraries and legacy dependencies for 16 KB page-size support.",
      "Migrated outdated dependencies and validated on modern Android targets.",
      "Integrated Google Mobile Ads and monitored show-rate performance.",
      "Documented the migration so future updates could follow the same path.",
    ],
    outcome: [
      "1M+ installs at the time of the work",
      "4.5★ rating",
      "16 KB page-size compatibility resolved",
      "AdMob integration stabilized",
    ],
    learned:
      "Page-size compatibility is a release-blocking concern, not a nice-to-have. Audit native libraries early, test on the right system images, and document the migration.",
    stack: ["Kotlin", "Android SDK", "AdMob", "16 KB page size", "Gradle"],
    icon: "assets/apps/pdf-reader/icon.webp",
    screenshots: [
      "assets/apps/pdf-reader/screen-1.webp",
      "assets/apps/pdf-reader/screen-2.webp",
      "assets/apps/pdf-reader/screen-3.webp",
      "assets/apps/pdf-reader/screen-4.webp",
    ],
  },
  {
    slug: "arrow-escape",
    name: "Arrow Escape: Logic Puzzles",
    shortName: "Arrow Escape",
    category: "Game",
    filter: "Games",
    glyph: "AE",
    color: "#F6C453",
    year: "2025",
    installs: "10K+",
    rating: "New",
    ratingCount: "—",
    published: true,
    featured: true,
    playStoreId: "com.arrow.escape.logic.puzzles",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.arrow.escape.logic.puzzles",
    tagline: "Idea to Play Store in one week with Jetpack Compose.",
    description:
      "A complete Compose-first logic puzzle game, scoped, built, and released in seven days. 100% Compose UI, no XML layouts.",
    overview:
      "Arrow Escape was a speed experiment: can a complete, polished puzzle game go from idea to Play Store in one week? The answer was yes, with a tight scope and Jetpack Compose.",
    challenge:
      "Ship a complete logic puzzle game from scratch in one week, without XML layouts, while keeping the codebase clean enough to iterate after launch.",
    solution: [
      "Designed the level model and game loop in Kotlin.",
      "Built the UI entirely in Jetpack Compose with state hoisting.",
      "Added animations and feedback for every move.",
      "Released to Google Play within the week.",
    ],
    outcome: ["Launched on Google Play in one week", "10K+ installs", "100% Compose UI", "Reusable level system for future puzzles"],
    learned:
      "A tight scope is a feature. Compose made the UI fast to build, and a simple level model kept the game easy to extend.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Navigation", "Material 3"],
    icon: "assets/apps/arrow-escape/icon.webp",
    screenshots: [
      "assets/apps/arrow-escape/screen-1.webp",
      "assets/apps/arrow-escape/screen-2.webp",
      "assets/apps/arrow-escape/screen-3.webp",
      "assets/apps/arrow-escape/screen-4.webp",
    ],
  },
  {
    slug: "street-view",
    name: "Street View: Map & Navigation",
    shortName: "Street View",
    category: "Utility",
    filter: "Utility",
    glyph: "SV",
    color: "#7DD3FC",
    year: "2025",
    installs: "100K+",
    rating: "3.8",
    ratingCount: "—",
    published: true,
    featured: true,
    playStoreId: "com.earth.map.live.world.satellite.view",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.earth.map.live.world.satellite.view",
    tagline: "100K+ installs. Maps, satellite views, and navigation.",
    description:
      "A map and navigation utility with satellite views, location search, and route flows. Built for mid-range devices and real-world permission handling.",
    overview:
      "Street View is a map and navigation utility with satellite imagery and location search. The work focused on smooth map rendering and clear permission handling.",
    challenge:
      "Build a smooth map and navigation experience with location permissions, satellite imagery, and reliable performance on mid-range devices.",
    solution: [
      "Integrated Google Maps and location services.",
      "Built search, satellite, and navigation flows with MVVM.",
      "Added permission handling and offline-friendly states.",
      "Profiled map rendering and reduced unnecessary work.",
    ],
    outcome: ["100K+ installs", "3.8★ rating", "Map, satellite, and navigation flows shipped", "Permission and error states handled"],
    learned:
      "Map apps live or die on perceived speed. Reducing unnecessary recomposition and network work matters more than adding features.",
    stack: ["Kotlin", "Google Maps SDK", "Location Services", "MVVM", "REST APIs"],
    icon: "assets/apps/street-view/icon.webp",
    screenshots: [
      "assets/apps/street-view/screen-1.webp",
      "assets/apps/street-view/screen-2.webp",
      "assets/apps/street-view/screen-3.webp",
      "assets/apps/street-view/screen-4.webp",
    ],
  },
  {
    slug: "contacts",
    name: "Contacts",
    shortName: "Contacts",
    category: "Utility",
    filter: "Utility",
    glyph: "CO",
    color: "#C4B5FD",
    year: "2025",
    installs: "1M+",
    rating: "4.3",
    ratingCount: "—",
    published: true,
    featured: false,
    playStoreId: "com.contacts.number.add.sim.phone.recent.details",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.contacts.number.add.sim.phone.recent.details",
    tagline: "1M+ installs. Fast, simple contact management.",
    description:
      "A contact management app with SIM details, fast search, and a clean list experience for large address books.",
    overview:
      "Contacts is a straightforward utility with a hard job: make large address books feel instant while respecting Android's contacts provider and permissions.",
    challenge:
      "Make contact management fast and clear while working with Android's contacts provider and SIM details.",
    solution: [
      "Built contact search, detail, and SIM flows with ContactsContract.",
      "Used Room for local caching and MVVM for state.",
      "Optimized list rendering for large address books.",
      "Added clear permission and empty states.",
    ],
    outcome: ["1M+ installs", "4.3★ rating", "Fast search across large contact lists", "Clear permission flows"],
    learned:
      "Performance in list-heavy apps is mostly about doing less: fewer queries, simpler rows, and predictable state.",
    stack: ["Kotlin", "ContactsContract", "Room", "MVVM", "Material Components"],
    icon: "assets/apps/contacts/icon.webp",
    screenshots: [
      "assets/apps/contacts/screen-1.webp",
      "assets/apps/contacts/screen-2.webp",
      "assets/apps/contacts/screen-3.webp",
      "assets/apps/contacts/screen-4.webp",
    ],
  },
  {
    slug: "flirty-messages",
    name: "Flirty Messages & Pickup Lines",
    shortName: "Flirty Messages",
    category: "Lifestyle",
    filter: "Lifestyle",
    glyph: "FM",
    color: "#F9A8D4",
    year: "2025",
    installs: "1M+",
    rating: "4.3",
    ratingCount: "—",
    published: true,
    featured: false,
    hidden: true,
    playStoreId: "pickupline.lovemessages.flirting",
    playStoreUrl: "https://play.google.com/store/apps/details?id=pickupline.lovemessages.flirting",
    tagline: "1M+ installs. Offline-ready messages and sharing.",
    description:
      "A content app with a large offline library, favorites, categories, and one-tap sharing. Built for instant browsing.",
    overview:
      "Flirty Messages is a content-first app. The experience depends on instant loading, easy browsing, and frictionless sharing — even offline.",
    challenge:
      "Deliver a large content library that works offline, loads instantly, and makes sharing frictionless.",
    solution: [
      "Structured the content library for fast local access.",
      "Added favorites, categories, and one-tap sharing.",
      "Used Room and MVVM for offline state.",
      "Polished the UI for quick browsing.",
    ],
    outcome: ["1M+ installs", "4.3★ rating", "Offline content and sharing flows", "Fast category browsing"],
    learned:
      "Content apps need to get out of the way. The fastest path from opening the app to sharing a line is the product.",
    stack: ["Kotlin", "Room", "MVVM", "Material Components", "Android Sharesheet"],
    icon: "assets/apps/flirty-messages/icon.webp",
    screenshots: [
      "assets/apps/flirty-messages/screen-1.webp",
      "assets/apps/flirty-messages/screen-2.webp",
      "assets/apps/flirty-messages/screen-3.webp",
      "assets/apps/flirty-messages/screen-4.webp",
    ],
  },
  {
    slug: "voice-translator",
    name: "AI Live Voice Translator",
    shortName: "Voice Translator",
    category: "AI",
    filter: "AI",
    glyph: "VT",
    color: "#67E8F9",
    year: "2025",
    installs: "5K+",
    rating: "New",
    ratingCount: "—",
    published: true,
    featured: false,
    playStoreId: "com.ai.live.voice.translator",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.ai.live.voice.translator",
    tagline: "Live speech translation with Kotlin, Coroutines, and Flow.",
    description:
      "A live voice translation app that combines Android speech recognition with a translation API and resilient async state.",
    overview:
      "AI Live Voice Translator turns live speech into translated text. The engineering challenge is less about the model and more about managing a fragile async pipeline.",
    challenge:
      "Turn live speech into translated text with a clear, responsive interface and resilient network handling.",
    solution: [
      "Combined Android speech recognition with a translation API.",
      "Used Coroutines and Flow to manage async state.",
      "Added language selection, retry, and error states.",
      "Kept the UI responsive during network calls.",
    ],
    outcome: ["Launched on Google Play", "5K+ installs", "Live speech-to-translation flow", "Resilient retry and error states"],
    learned:
      "AI features are only as good as their failure states. Retry, timeout, and partial results are part of the product.",
    stack: ["Kotlin", "Coroutines", "Flow", "REST APIs", "MVVM"],
    icon: "assets/apps/voice-translator/icon.webp",
    screenshots: [
      "assets/apps/voice-translator/screen-1.webp",
      "assets/apps/voice-translator/screen-2.webp",
      "assets/apps/voice-translator/screen-3.webp",
      "assets/apps/voice-translator/screen-4.webp",
    ],
  },
  {
    slug: "video-downloader",
    name: "Video Downloader and Saver",
    shortName: "Video Downloader",
    category: "Media",
    filter: "Media",
    glyph: "VD",
    color: "#FCA5A5",
    year: "2025",
    installs: "10K+",
    rating: "New",
    ratingCount: "—",
    published: true,
    featured: false,
    playStoreId: "videodownloader.allvideo",
    playStoreUrl: "https://play.google.com/store/apps/details?id=videodownloader.allvideo",
    tagline: "Built from scratch with AdMob and Crashlytics.",
    description:
      "An all-in-one video downloader and saver built from scratch in Kotlin, with AdMob monetization and Crashlytics production monitoring.",
    overview:
      "Video Downloader and Saver was a from-scratch build: product, UI, download flow, monetization, and production monitoring. It is a compact example of owning an app end to end.",
    challenge:
      "Build an all-in-one video downloader from scratch, integrate monetization, and keep production quality visible after launch.",
    solution: [
      "Built the app from scratch in Kotlin.",
      "Integrated Google Mobile Ads for monetization.",
      "Added Firebase Crashlytics to diagnose production issues.",
      "Monitored ad show rate and crash trends after release.",
    ],
    outcome: ["Launched on Google Play", "10K+ installs", "AdMob + Crashlytics integrated", "End-to-end ownership from build to release"],
    learned:
      "Shipping from scratch teaches you where the real cost is: permissions, storage, edge cases, and release hygiene — not the first screen.",
    stack: ["Kotlin", "Android SDK", "AdMob", "Firebase Crashlytics", "Gradle"],
    icon: "assets/apps/video-downloader/icon.webp",
    screenshots: [
      "assets/apps/video-downloader/screen-1.webp",
      "assets/apps/video-downloader/screen-2.webp",
      "assets/apps/video-downloader/screen-3.webp",
      "assets/apps/video-downloader/screen-4.webp",
    ],
  },
];

const POSTS = [
  {
    slug: "android-16kb-page-size",
    title: "Fixing Android 16 KB Page-Size Crashes Before the Play Store Deadline",
    description:
      "A practical checklist for finding 4 KB-only native libraries, updating dependencies, and shipping 16 KB-compatible Android apps.",
    date: "2026-11-18",
    displayDate: "Nov 18, 2026",
    readingTime: "8 min read",
    tags: ["Android", "16 KB", "Play Store", "Native"],
    accent: "#3DDC84",
    intro:
      "When Android 15 introduced 16 KB memory page support, some production apps started failing on devices and Play Store checks. I worked through this on two apps with large existing user bases. Here is the checklist I wish I had on day one.",
    sections: [
      {
        heading: "What changed and why 16 KB matters",
        html: `<p>Android devices have traditionally used 4 KB memory pages. Newer devices can use 16 KB pages, which improve performance but change the alignment requirements for native code. If an app ships a native library built only for 4 KB pages, it can fail to load on a 16 KB device.</p>
<p>For apps targeting Android 15+ on 64-bit devices, Google Play expects 16 KB page-size support. The exact deadline depends on your target SDK and Play Console requirements, but the safe move is to treat it as release-blocking now.</p>`,
      },
      {
        heading: "Step 1 — Check the APK you actually ship",
        html: `<p>Start with the artifact, not the source tree. The APK/AAB is what users install. Use <code>zipalign</code> to verify 16 KB alignment and <code>readelf</code> to inspect native libraries:</p>
<pre><code># Check APK alignment (16 KB)
zipalign -c -P 16 -v 4 app-release.apk

# Inspect the LOAD alignment of each .so
readelf -l lib/arm64-v8a/libexample.so | grep LOAD</code></pre>
<p>A 16 KB-compatible library should show a <code>LOAD</code> alignment of <code>0x4000</code> (16384). If you see <code>0x1000</code> (4096), that library is still 4 KB-only.</p>`,
      },
      {
        heading: "Step 2 — Update the toolchain and native dependencies",
        html: `<p>Most issues come from stale prebuilt <code>.so</code> files, not your own code. Update Android Gradle Plugin, the NDK, and any SDK that ships native libraries. If you build native code yourself, make sure the linker uses a 16 KB max page size:</p>
<pre><code># Example linker flag for CMake / ndk-build
-Wl,-z,max-page-size=16384</code></pre>
<p>Then rebuild, re-check alignment, and confirm every ABI you ship. Do not assume an update fixed it just because the dependency version changed.</p>`,
      },
      {
        heading: "Step 3 — Test on a 16 KB system image",
        html: `<p>Install a 16 KB emulator system image or use a physical 16 KB device. Exercise the flows that touch native code: media, PDF rendering, image processing, camera, and any SDK with a <code>.so</code>.</p>
<p>Watch <code>logcat</code> for loader errors and run a crash-free smoke test before touching the release track. A build that passes on a 4 KB emulator proves nothing about 16 KB.</p>`,
      },
      {
        heading: "Step 4 — Make it part of release hygiene",
        html: `<p>Add the check to CI so future dependencies cannot silently regress. A small script that runs <code>zipalign -c -P 16</code> on the release artifact is enough to catch the common failure. Document the known-good dependency versions and the system image you tested.</p>`,
      },
      {
        heading: "What I learned",
        html: `<p>On Gallery and PDF Reader, the fix was less about rewriting code and more about auditing the dependency graph and testing the right artifact. The teams that struggle are usually the ones that discover page-size issues in the release candidate, not in CI.</p>
<p>Treat 16 KB as a compatibility requirement, not a performance tweak. Check early, check the APK, and check every native library.</p>`,
      },
    ],
  },
  {
    slug: "shipping-arrow-escape-in-one-week",
    title: "Shipping Arrow Escape in One Week with Jetpack Compose",
    description:
      "How I scoped, built, and released a complete Compose puzzle game in seven days — and what I would do differently next time.",
    date: "2026-10-20",
    displayDate: "Oct 20, 2026",
    readingTime: "6 min read",
    tags: ["Kotlin", "Jetpack Compose", "Game", "Release"],
    accent: "#F6C453",
    intro:
      "Arrow Escape started as a constraint: can a complete logic puzzle game go from idea to Play Store in one week? The answer was yes. Here is the process, the shortcuts that worked, and the ones I would not repeat.",
    sections: [
      {
        heading: "Scope the smallest complete game",
        html: `<p>The biggest risk in a one-week build is not code — it is scope. I defined the game as a grid of arrows, a tap-to-rotate interaction, a win condition, and a level list. No accounts, no backend, no meta-game, no shop.</p>
<p>That constraint made every technical decision easier. If a feature did not help the core loop, it was out.</p>`,
      },
      {
        heading: "Model the puzzle before the UI",
        html: `<p>The level model was a simple Kotlin data structure: a grid of cells, each with a direction and a solved state. The game loop checked whether the board matched the solution after every move.</p>
<p>Keeping the model pure made it testable without Compose and made the UI a rendering problem instead of a logic problem.</p>`,
      },
      {
        heading: "Build the UI entirely in Compose",
        html: `<p>The whole UI is Jetpack Compose — no XML layouts. State hoisting kept the screen predictable: the game state lived in a ViewModel, and composables received immutable state plus callbacks.</p>
<pre><code>@Composable
fun ArrowBoard(
  state: GameState,
  onCellClick: (Int, Int) -> Unit,
) {
  // render cells from state, emit taps upward
}</code></pre>
<p>Compose made the feedback loop fast: rotate an arrow, animate it, and see the result immediately.</p>`,
      },
      {
        heading: "Ship with a release checklist",
        html: `<p>A one-week build still needs release hygiene: signed bundle, version code, privacy policy, screenshots, content rating, and a store listing. I budgeted the last day for Play Console rather than code.</p>
<p>The app launched on schedule and passed review without a rewrite.</p>`,
      },
      {
        heading: "What I would do differently",
        html: `<p>I would add save-state and level progress earlier. Those are cheap features that improve retention, and retrofitting them is more expensive than designing for them. I would also add a small level-validation test from the start.</p>
<p>But the core lesson stands: a tight scope and a simple model beat a big plan when the goal is to ship.</p>`,
      },
    ],
  },
  {
    slug: "production-android-lessons",
    title: "What a 10-App, 18.5M+ Install Portfolio Taught Me About Production Android",
    description:
      "Lessons from shipping utility, media, and AI apps: architecture, crash triage, monetization, and release discipline.",
    date: "2026-11-30",
    displayDate: "Nov 30, 2026",
    readingTime: "7 min read",
    tags: ["Android", "Architecture", "Production", "Career"],
    accent: "#2DD4BF",
    intro:
      "A portfolio of 10 apps and 18.5M+ combined installs changes how you think about Android. The interesting part is not the feature list — it is what production keeps teaching you.",
    sections: [
      {
        heading: "Architecture is a release tool",
        html: `<p>MVVM and Clean Architecture are not resume keywords. They are how you make a change without holding the whole app in your head. On a large app, the ability to isolate a data source, swap an implementation, or test a use case is what keeps release velocity sane.</p>
<p>I care less about diagram purity and more about whether a new feature can ship without breaking a screen someone else owns.</p>`,
      },
      {
        heading: "Crash triage is a product skill",
        html: `<p>Firebase Crashlytics is only useful if someone reads it. The habit that matters is turning a crash cluster into a reproducible path: device, OS version, app version, and the last user action. That is product work as much as engineering work.</p>
<p>On a 10M+ install app, a small percentage is a large number of people. Triage early, fix the top cluster, and verify with the next release.</p>`,
      },
      {
        heading: "Monetization and UX are not enemies",
        html: `<p>AdMob and AppLovin integration is easy to add and hard to do well. Show rate matters, but so does the moment an ad appears. The best monetization work is boring: measure, remove intrusive placements, and protect the core flow.</p>`,
      },
      {
        heading: "Compatibility work is invisible until it breaks",
        html: `<p>16 KB page sizes, target SDK changes, permission changes, and OEM behavior are not glamorous. But they are the difference between an app that ships and one that gets stuck in review. Treat compatibility as part of the release checklist, not a cleanup task.</p>`,
      },
      {
        heading: "What I optimize for now",
        html: `<p>I optimize for boring releases: clear architecture, visible crashes, tested upgrade paths, and a store listing that tells the truth. That is less exciting than a rewrite, but it is what a 10-app portfolio actually runs on.</p>`,
      },
    ],
  },
];

const FAQ = [
  {
    q: "Who is Aman Kushwaha?",
    a: "Aman Kushwaha is an Android developer based in Ankleshwar, Gujarat, India. He builds Kotlin apps with Jetpack Compose, MVVM, and Clean Architecture, and has shipped 10 apps with 18.5M+ combined installs.",
  },
  {
    q: "What Android apps has Aman Kushwaha built?",
    a: "His public portfolio includes Gallery (10M+ installs), Voice Calculator (5M+), Show Caller ID (1M+), PDF Reader (1M+), Contacts (1M+), Street View (100K+), Arrow Escape (10K+), Video Downloader (10K+), and AI Live Voice Translator (5K+). That is 9 public case studies from a 10-app portfolio.",
  },
  {
    q: "Is Aman Kushwaha available for hire?",
    a: "Yes. He is open to remote and on-site Android roles, as well as freelance Android work. The fastest way to reach him is kushwahaamanbhunna@gmail.com.",
  },
  {
    q: "What is Aman Kushwaha's tech stack?",
    a: "Kotlin, Jetpack Compose, XML layouts, MVVM, Clean Architecture, Coroutines and Flow, Room, Retrofit, Firebase, AdMob, Gradle, and Play Store release management.",
  },
  {
    q: "Where is Aman Kushwaha based?",
    a: "He is based in Ankleshwar, Gujarat, India, and is open to remote work.",
  },
  {
    q: "What makes Aman Kushwaha's Android work different?",
    a: "He works on production apps with large existing user bases, including 16 KB page-size modernization, crash triage, AdMob monetization, and Play Store release pipelines. He cares about shipping stable apps, not just prototypes.",
  },
];

const STATS = [
  { value: 10, suffix: "", label: "Apps shipped", decimals: 0 },
  { value: 18.5, suffix: "M+", label: "Combined installs", decimals: 1 },
  { value: 2, suffix: "+", label: "Years in Android", decimals: 0 },
  { value: 4.2, suffix: "★", label: "Avg. app rating", decimals: 1 },
];

module.exports = {
  SITE,
  SOCIALS,
  EXPERIENCE,
  SKILL_GROUPS,
  PROCESS,
  APPS,
  POSTS,
  FAQ,
  STATS,
};
