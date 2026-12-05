/* ============================================================
   AMAN KUSHWAHA — V2 INTERACTIONS
   Vanilla JS only. No dependencies. Respects reduced motion.
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCoarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const raf = window.requestAnimationFrame;

  /* ---------------- nav ---------------- */
  function initNav() {
    const nav = $("#site-nav");
    const burger = $("#nav-burger");
    const menu = $("#mobile-menu");
    if (!nav) return;

    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!burger || !menu) return;
    const setOpen = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    };
    burger.addEventListener("click", () => {
      setOpen(burger.getAttribute("aria-expanded") !== "true");
    });
    $$(".mob-link, .mob-cta", menu).forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        burger.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) setOpen(false);
    });
  }

  /* ---------------- progress bar ---------------- */
  function initProgress() {
    const bar = $("#scroll-progress");
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.setProperty("--progress", `${Math.min(100, Math.max(0, pct))}%`);
      ticking = false;
    };
    update();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          raf(update);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", update, { passive: true });
  }

  /* ---------------- ambient pointer glow ---------------- */
  function initAmbient() {
    const glow = $("#ambient-glow");
    if (!glow || isCoarse || reduceMotion) return;
    let x = window.innerWidth * 0.7;
    let y = window.innerHeight * 0.2;
    let tx = x;
    let ty = y;
    let ticking = false;
    window.addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!ticking) {
          ticking = true;
          raf(() => {
            x += (tx - x) * 0.08;
            y += (ty - y) * 0.08;
            glow.style.setProperty("--glow-x", `${x}px`);
            glow.style.setProperty("--glow-y", `${y}px`);
            ticking = false;
          });
        }
      },
      { passive: true }
    );
  }

  /* ---------------- custom cursor ---------------- */
  function initCursor() {
    const dot = $(".cursor-dot");
    const ring = $(".cursor-ring");
    if (!dot || !ring || isCoarse || reduceMotion) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf(loop);
    };
    raf(loop);

    window.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!visible) {
          visible = true;
          document.body.classList.add("cursor-on");
        }
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => {
      visible = false;
      document.body.classList.remove("cursor-on");
    });
    const hoverTargets = "a, button, summary, input, textarea, .app-card, .hero-float, .filter-btn, .shot";
    document.addEventListener(
      "pointerover",
      (e) => {
        if (e.target.closest(hoverTargets)) document.body.classList.add("cursor-active");
      },
      { passive: true }
    );
    document.addEventListener(
      "pointerout",
      (e) => {
        if (e.target.closest(hoverTargets)) document.body.classList.remove("cursor-active");
      },
      { passive: true }
    );
  }

  /* ---------------- reveal ---------------- */
  function initReveal() {
    const els = $$("[data-reveal]");
    if (!els.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------------- counters ---------------- */
  function initCounters() {
    const els = $$("[data-count]");
    if (!els.length) return;
    const animate = (el) => {
      const target = parseFloat(el.getAttribute("data-count"));
      const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      const suffix = el.getAttribute("data-suffix") || "";
      if (!Number.isFinite(target)) return;
      if (reduceMotion) {
        el.textContent = target.toFixed(decimals) + suffix;
        return;
      }
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) raf(tick);
      };
      raf(tick);
    };
    if (!("IntersectionObserver" in window)) {
      els.forEach(animate);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------------- tilt + spotlight ---------------- */
  function initTilt() {
    if (isCoarse || reduceMotion) return;
    $$(".app-card.tilt").forEach((card) => {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
        card.style.setProperty("--ry", `${(px - 0.5) * 6}deg`);
        card.style.setProperty("--rx", `${(0.5 - py) * 5}deg`);
      };
      const onLeave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };
      card.addEventListener("pointermove", onMove, { passive: true });
      card.addEventListener("pointerleave", onLeave);
    });
  }

  /* ---------------- magnetic buttons ---------------- */
  function initMagnetic() {
    if (isCoarse || reduceMotion) return;
    $$(".magnetic").forEach((el) => {
      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        el.style.transform = `translate(${x}px, ${y}px)`;
      };
      const reset = () => {
        el.style.transform = "";
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", reset);
    });
  }

  /* ---------------- robot eyes ---------------- */
  function initRobot() {
    const robot = $(".robot");
    if (!robot) return;
    const pupils = $$(".robot-pupil");
    if (!pupils.length) return;
    if (isCoarse || reduceMotion) return;
    let ticking = false;
    let px = 0;
    let py = 0;
    robot.addEventListener(
      "pointermove",
      (e) => {
        const rect = robot.getBoundingClientRect();
        px = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
        py = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
        if (!ticking) {
          ticking = true;
          raf(() => {
            pupils.forEach((p) => {
              p.style.transform = `translate(${px * 6}px, ${py * 5}px)`;
            });
            ticking = false;
          });
        }
      },
      { passive: true }
    );
    robot.addEventListener("pointerleave", () => {
      pupils.forEach((p) => {
        p.style.transform = "";
      });
    });
    robot.addEventListener("click", () => {
      robot.classList.remove("is-waving");
      void robot.offsetWidth;
      robot.classList.add("is-waving");
      window.setTimeout(() => robot.classList.remove("is-waving"), 1200);
    });
  }

  /* ---------------- project filters ---------------- */
  function initFilters() {
    const bar = $(".filter-bar");
    const grid = $("#project-grid");
    if (!bar || !grid) return;
    const buttons = $$(".filter-btn", bar);
    const cards = $$(".app-card", grid);
    const empty = $("#empty-state");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        let shown = 0;
        cards.forEach((card) => {
          const match = filter === "All" || card.getAttribute("data-category") === filter;
          card.hidden = !match;
          if (match) {
            shown++;
            card.classList.add("is-visible");
          }
        });
        if (empty) empty.hidden = shown !== 0;
      });
    });
  }

  /* ---------------- lightbox ---------------- */
  function initLightbox() {
    const box = $("#lightbox");
    const img = $("#lightbox-img");
    const close = $("#lightbox-close");
    if (!box || !img || !close) return;
    let lastFocus = null;
    const open = (src, alt) => {
      lastFocus = document.activeElement;
      img.src = src;
      img.alt = alt || "";
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      close.focus();
    };
    const hide = () => {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      img.src = "";
      if (lastFocus) lastFocus.focus();
    };
    $$("[data-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const thumb = btn.querySelector("img");
        open(btn.getAttribute("data-lightbox"), thumb ? thumb.alt : "");
      });
    });
    close.addEventListener("click", hide);
    box.addEventListener("click", (e) => {
      if (e.target === box) hide();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && box.classList.contains("is-open")) hide();
    });
  }

  /* ---------------- contact form ---------------- */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const note = $("#form-note");
    const submit = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (note) {
        note.textContent = "";
        note.classList.remove("is-error");
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const original = submit ? submit.innerHTML : "";
      if (submit) {
        submit.disabled = true;
        submit.textContent = "Sending…";
      }
      try {
        const fd = new FormData(form);
        const res = await fetch(form.action, {
          method: "POST",
          body: fd,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Form service returned " + res.status);
        form.reset();
        if (note) note.textContent = "Message sent. I'll get back to you within 24 hours.";
      } catch (err) {
        if (note) {
          note.textContent = "Could not send right now. Email me directly at kushwahaamanbhunna@gmail.com.";
          note.classList.add("is-error");
        }
      } finally {
        if (submit) {
          submit.disabled = false;
          submit.innerHTML = original;
        }
      }
    });
  }

  /* ---------------- copy email ---------------- */
  function initCopy() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.getAttribute("data-copy");
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          const label = btn.querySelector("span:last-child");
          if (label) {
            const old = label.textContent;
            label.textContent = "COPIED";
            window.setTimeout(() => {
              label.textContent = old;
            }, 1600);
          }
        } catch (err) {
          window.location.href = "mailto:" + text;
        }
      });
    });
  }

  /* ---------------- resume print ---------------- */
  function initPrint() {
    const btn = $("#print-resume");
    if (btn) btn.addEventListener("click", () => window.print());
  }

  /* ---------------- init ---------------- */
  function init() {
    initNav();
    initProgress();
    initAmbient();
    initCursor();
    initReveal();
    initCounters();
    initTilt();
    initMagnetic();
    initRobot();
    initFilters();
    initLightbox();
    initContactForm();
    initCopy();
    initPrint();
    document.documentElement.classList.add("js-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
