/**
 * Our Story Timeline — Interactive Engine
 * Reads all content from window.STORY_CONFIG (story-config.js)
 */

(function () {
  "use strict";

  const config = window.STORY_CONFIG;
  if (!config) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // ============================================================
  // 1. SAFE DATE HELPERS
  // ============================================================
  function parseISODate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  }

  function daysBetween(startIso, endIso) {
    const msPerDay = 86400000;
    return Math.round(
      (parseISODate(endIso) - parseISODate(startIso)) / msPerDay
    );
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ============================================================
  // 2. INLINE SVG ICONS FOR TIMELINE NODES
  // ============================================================
  const ICONS = {
    message:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    movie:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M17 9h5M2 15h5M17 15h5"/></svg>',
    sparkle:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3z"/></svg>',
    coffee:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    leaf:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 5.1-6.5"/></svg>',
    road:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    infinity:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>',
  };

  // ============================================================
  // 2B. SECRET MEMORY GATE ("What a black pp ??" -> June 30)
  // ============================================================
  function isJune30Answer(rawInput) {
    if (!rawInput) return false;
    const cleaned = String(rawInput)
      .trim()
      .toLowerCase()
      .replace(/,/g, " ")
      .replace(/\s+/g, " ");

    // Match word forms: "june 30", "jun 30", "30 june", "30th june", "june 30th",
    // "june30", "30june", optional year 2026 or 26
    const monthFirst =
      /^(?:june|jun)\s*[-/.]?\s*30(?:th)?(?:\s*[-/.]?\s*(?:2026|26))?$/;
    const dayFirst =
      /^30(?:th)?\s*(?:of\s+)?(?:june|jun)(?:\s*[-/.]?\s*(?:2026|26))?$/;

    // Match numeric forms: 6/30, 06/30, 30/6, 30/06, 2026-06-30, 30-06-2026, 06-30-26, etc.
    const numericMonthDay =
      /^0?6\s*[-/.]\s*30(?:\s*[-/.]\s*(?:2026|26))?$/;
    const numericDayMonth =
      /^30\s*[-/.]\s*0?6(?:\s*[-/.]\s*(?:2026|26))?$/;
    const numericIso = /^(?:2026|26)\s*[-/.]\s*0?6\s*[-/.]\s*30$/;

    return (
      monthFirst.test(cleaned) ||
      dayFirst.test(cleaned) ||
      numericMonthDay.test(cleaned) ||
      numericDayMonth.test(cleaned) ||
      numericIso.test(cleaned)
    );
  }

  function initSecretGate(onUnlocked) {
    const gate = document.getElementById("secretGate");
    const gateCard = gate ? gate.querySelector(".gate-card") : null;
    const form = document.getElementById("gateForm");
    const input = document.getElementById("gateInput");
    const feedback = document.getElementById("gateFeedback");
    const relockBtn = document.getElementById("relockBtn");
    const gateCfg = config.secretGate;

    if (!gate || !form || !input) {
      document.body.classList.remove("story-locked");
      onUnlocked();
      return;
    }

    if (gateCfg) {
      document.getElementById("gateEyebrow").textContent = gateCfg.eyebrow;
      document.getElementById("gateHeading").textContent = gateCfg.heading;
      document.getElementById("gateQuestionPrefix").textContent =
        gateCfg.questionPrefix;
      document.getElementById("gateQuote").textContent = gateCfg.quote;
      input.placeholder = gateCfg.placeholder;
      document.getElementById("gateBtnText").textContent = gateCfg.buttonText;
    }

    let storyInitialized = false;
    let wrongAttempts = 0;

    function revealStory(withCelebration) {
      document.body.classList.remove("story-locked");
      window.scrollTo(0, 0);
      if (!storyInitialized) {
        storyInitialized = true;
        onUnlocked();
      }
      if (withCelebration) {
        launchCelebrationBurst(85);
      }
    }

    // Keep unlocked during the same tab session after answering once
    let alreadyUnlocked = false;
    try {
      alreadyUnlocked = sessionStorage.getItem("story-unlocked-jun30") === "1";
    } catch (_) {}

    if (alreadyUnlocked) {
      revealStory(false);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;

      if (isJune30Answer(val)) {
        feedback.textContent =
          (gateCfg && gateCfg.unlockedToast) ||
          "You remembered! June 30, 2026 ♥";
        feedback.classList.add("success");
        try {
          sessionStorage.setItem("story-unlocked-jun30", "1");
        } catch (_) {}

        launchCelebrationBurst(90);
        gate.classList.add("unlocking");
        setTimeout(() => {
          gate.classList.remove("unlocking");
          revealStory(false);
        }, 700);
      } else {
        const hints = (gateCfg && gateCfg.hints) || [
          "Not quite! Think back to the very first day we ever talked…",
          "Hint: it was the last day of June!",
        ];
        feedback.classList.remove("success");
        feedback.textContent = hints[Math.min(wrongAttempts, hints.length - 1)];
        wrongAttempts++;

        if (gateCard) {
          gateCard.classList.remove("shake");
          void gateCard.offsetWidth;
          gateCard.classList.add("shake");
        }
        input.focus();
        input.select();
      }
    });

    if (relockBtn) {
      relockBtn.addEventListener("click", () => {
        try {
          sessionStorage.removeItem("story-unlocked-jun30");
        } catch (_) {}
        input.value = "";
        feedback.textContent = "";
        feedback.classList.remove("success");
        wrongAttempts = 0;
        document.body.classList.add("story-locked");
        window.scrollTo(0, 0);
        input.focus();
      });
    }
  }
  // ============================================================
  // 3. POPULATE HERO, NAVIGATION, STATS & LETTER
  // ============================================================
  function hydrateStaticContent() {
    document.getElementById("heroEyebrow").textContent = config.hero.eyebrow;
    document.getElementById("heroTitlePrefix").textContent =
      config.hero.titlePrefix;
    document.getElementById("heroHerName").textContent = config.herName;
    document.getElementById("heroSubtitle").textContent = config.hero.subtitle;
    document.querySelector("#heroScrollCta span").textContent =
      config.hero.scrollCta;
    document.getElementById("envelopeHerName").textContent = config.herName;

    // Navigation pills
    const navChapters = document.getElementById("navChapters");
    const chapterLinks = config.chapters
      .map(
        (ch) =>
          `<a class="nav-pill" href="#chapter-${escapeHtml(
            ch.id
          )}" data-chapter="${escapeHtml(ch.id)}">${escapeHtml(ch.navLabel)}</a>`
      )
      .join("");
    navChapters.innerHTML =
      chapterLinks +
      '<a class="nav-pill" href="#birthday-finale" data-chapter="birthday-finale">Birthday</a>';

    // Stats cards
    const statsGrid = document.getElementById("statsGrid");
    statsGrid.innerHTML = config.stats
      .map(
        (s) => `
      <div class="stat-card reveal">
        <span class="stat-value" data-target="${Number(s.value)}" data-suffix="${escapeHtml(
          s.suffix
        )}">0${escapeHtml(s.suffix)}</span>
        <span class="stat-label">${escapeHtml(s.label)}</span>
        <span class="stat-detail">${escapeHtml(s.detail)}</span>
      </div>
    `
      )
      .join("");

    // Love letter
    document.getElementById("letterDate").textContent = config.letter.dateLine;
    document.getElementById("letterSalutation").textContent =
      config.letter.salutation;
    document.getElementById("letterBody").innerHTML = config.letter.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    document.getElementById("letterClosing").textContent =
      config.letter.closing;
    document.getElementById("letterSignature").textContent = config.yourName;
  }

  // ============================================================
  // 4. RENDER 2026 CONSTELLATION CALENDAR (JUN – DEC 2026)
  // ============================================================
  function renderCalendar() {
    const container = document.getElementById("calendarMonths");
    const eventMap = new Map();

    // Index all dated milestones (exclude the symbolic "and-so-on" range item)
    config.milestones.forEach((m) => {
      if (m.id === "and-so-on") return;
      let type = "meetup";
      if (m.featured === "origin") type = "origin";
      if (m.featured === "hetauda") type = "hetauda";
      eventMap.set(m.date, {
        id: m.id,
        label: `${m.badge}: ${m.title}`,
        type,
      });
    });

    // Add her birthday
    eventMap.set(config.birthdayDate, {
      id: "birthday-finale",
      label: `Happy Birthday, ${config.herName}!`,
      type: "birthday",
    });

    const monthNames = [
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

    let html = "";
    for (let idx = 0; idx < 7; idx++) {
      const monthIndex = 5 + idx; // 5 = June (0-indexed), 11 = December
      const year = 2026;
      const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
      const daysInMonth = new Date(
        Date.UTC(year, monthIndex + 1, 0)
      ).getUTCDate();

      let eventCount = 0;
      let cellsHtml = "";

      for (let pad = 0; pad < firstWeekday; pad++) {
        cellsHtml += '<span class="cal-day" aria-hidden="true"></span>';
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const mm = String(monthIndex + 1).padStart(2, "0");
        const dd = String(d).padStart(2, "0");
        const iso = `${year}-${mm}-${dd}`;
        const ev = eventMap.get(iso);

        if (ev) {
          eventCount++;
          cellsHtml += `
            <button
              type="button"
              class="cal-day is-event type-${ev.type}"
              data-jump="${escapeHtml(ev.id)}"
              aria-label="${monthNames[idx]} ${d}, 2026 — ${escapeHtml(ev.label)}"
            >
              ${d}
              <span class="cal-tooltip">${escapeHtml(ev.label)}</span>
            </button>
          `;
        } else {
          cellsHtml += `<span class="cal-day">${d}</span>`;
        }
      }

      const countLabel =
        eventCount === 0
          ? "Counting days"
          : eventCount === 1
          ? "1 special day"
          : `${eventCount} special days`;

      html += `
        <div class="month-card">
          <div class="month-header">
            <span class="month-name">${monthNames[idx]}</span>
            <span class="month-count">${countLabel}</span>
          </div>
          <div class="month-weekdays">
            ${weekdays.map((w) => `<span>${w}</span>`).join("")}
          </div>
          <div class="month-days">
            ${cellsHtml}
          </div>
        </div>
      `;
    }

    container.innerHTML = html;

    // Smooth jump to milestone on click
    container.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump]");
      if (!btn) return;
      const targetId = btn.getAttribute("data-jump");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      const card = targetEl.querySelector(".milestone-card");
      if (card) {
        card.classList.remove("highlight-pulse");
        void card.offsetWidth;
        card.classList.add("highlight-pulse");
      }
    });
  }

  // ============================================================
  // 5. RENDER STORY TIMELINE & BUILD LIGHTBOX GALLERY INDEX
  // ============================================================
  const galleryPhotos = [];

  function renderTimeline() {
    const container = document.getElementById("timelineContent");
    galleryPhotos.length = 0;
    let globalIndex = 0;
    let html = "";

    config.chapters.forEach((chapter) => {
      html += `
        <div class="chapter-banner reveal" id="chapter-${escapeHtml(chapter.id)}">
          <span class="chapter-roman">${escapeHtml(chapter.roman)}</span>
          <span class="chapter-range">${escapeHtml(chapter.range)}</span>
          <h3 class="chapter-title">${escapeHtml(chapter.title)}</h3>
          <p class="chapter-intro">${escapeHtml(chapter.intro)}</p>
        </div>
      `;

      const items = config.milestones.filter((m) => m.chapterId === chapter.id);

      items.forEach((m) => {
        const sideClass = globalIndex % 2 === 0 ? "side-left" : "side-right";
        globalIndex++;

        const featuredClass = m.featured ? `featured-${m.featured}` : "";
        const dayNum =
          m.id === "and-so-on"
            ? "Ongoing"
            : `Day ${daysBetween(config.firstTalkDate, m.date) + 1}`;
        const iconSvg = ICONS[m.icon] || ICONS.heart;

        // Special card enrichments
        let extraFeatureHtml = "";
        if (m.featured === "movie") {
          extraFeatureHtml = `
            <div class="ticket-strip" aria-label="Movie ticket stub">
              <span>&#9733; Admit Two</span>
              <span>Aug 09, 2026</span>
              <span>Row &#10084;</span>
            </div>
          `;
        } else if (m.featured === "hetauda") {
          extraFeatureHtml = `
            <div class="hetauda-route">
              <div class="route-stops">
                <span>On My Way</span>
                <span class="route-line" aria-hidden="true"></span>
                <span>Hetauda</span>
              </div>
              <p class="route-sub">Picked you up &mdash; the best trip of December</p>
            </div>
          `;
        }

        // Normalize photo list (supports `photos: [...]` or legacy single `photo: "..."`)
        const rawPhotos = Array.isArray(m.photos)
          ? m.photos
          : m.photo && m.photo.trim() !== ""
          ? [{ thumb: m.photo, full: m.photo, time: "" }]
          : [];

        let photoHtml = "";
        if (rawPhotos.length > 0) {
          const countClass =
            rawPhotos.length === 1
              ? "count-1"
              : rawPhotos.length === 2
              ? "count-2"
              : "count-multi";

          const cardsHtml = rawPhotos
            .map((p, idx) => {
              const photoIndex = galleryPhotos.length;
              const thumbSrc = p.thumb || p.full;
              const fullSrc = p.full || p.thumb;
              const timeText = p.time || "";
              galleryPhotos.push({
                thumb: thumbSrc,
                full: fullSrc,
                time: timeText,
                badge: m.badge,
                displayDate: m.displayDate,
                weekday: m.weekday,
                title: m.title,
              });

              return `
                <button
                  type="button"
                  class="photo-polaroid"
                  data-photo-index="${photoIndex}"
                  aria-label="Open photo ${idx + 1} from ${escapeHtml(
                m.displayDate
              )} — ${escapeHtml(m.title)}"
                >
                  <div class="photo-thumb-wrap">
                    <img
                      src="${escapeHtml(thumbSrc)}"
                      alt="${escapeHtml(m.title)} (${escapeHtml(m.displayDate)})"
                      loading="lazy"
                      decoding="async"
                    />
                    <span class="photo-zoom-hint" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <polyline points="9 21 3 21 3 15"></polyline>
                        <line x1="21" y1="3" x2="14" y2="10"></line>
                        <line x1="3" y1="21" x2="10" y2="14"></line>
                      </svg>
                    </span>
                  </div>
                  <div class="photo-polaroid-foot">
                    <span class="photo-time">${escapeHtml(
                      timeText || m.displayDate
                    )}</span>
                    <span class="photo-tap-cue">view</span>
                  </div>
                </button>
              `;
            })
            .join("");

          photoHtml = `<div class="card-photo-gallery ${countClass}">${cardsHtml}</div>`;
        }

        html += `
          <article class="milestone-row ${sideClass} ${featuredClass} reveal" id="${escapeHtml(
          m.id
        )}">
            <div class="milestone-node" aria-hidden="true">
              ${iconSvg}
            </div>

            <div class="milestone-card-slot">
              <div class="milestone-card">
                <div class="card-meta-row">
                  <span class="card-badge">${escapeHtml(m.badge)}</span>
                  <span class="card-day-count">${escapeHtml(dayNum)}</span>
                </div>
                <div class="card-mobile-date">
                  ${escapeHtml(m.displayDate)} &middot; ${escapeHtml(m.weekday)}
                </div>
                <h4 class="card-title">${escapeHtml(m.title)}</h4>
                <p class="card-note">${escapeHtml(m.note)}</p>
                ${
                  m.handwritten
                    ? `<p class="card-handwritten-mobile">${escapeHtml(
                        m.handwritten
                      )}</p>`
                    : ""
                }
                ${extraFeatureHtml}
                ${photoHtml}
              </div>
            </div>

            <div class="milestone-date-side">
              <span class="side-date-main">${escapeHtml(m.displayDate)}</span>
              <span class="side-date-meta">${escapeHtml(m.weekday)} &middot; ${escapeHtml(
          dayNum
        )}</span>
              ${
                m.handwritten
                  ? `<span class="side-handwritten">${escapeHtml(
                      m.handwritten
                    )}</span>`
                  : ""
              }
            </div>
          </article>
        `;
      });
    });

    container.innerHTML = html;
  }

  // ============================================================
  // 5B. FULL-SCREEN PHOTO LIGHTBOX GALLERY
  // ============================================================
  function initLightbox() {
    const lightbox = document.getElementById("photoLightbox");
    const backdrop = document.getElementById("lightboxBackdrop");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    const imgEl = document.getElementById("lightboxImg");
    const badgeEl = document.getElementById("lightboxBadge");
    const dateEl = document.getElementById("lightboxDate");
    const counterEl = document.getElementById("lightboxCounter");
    const titleEl = document.getElementById("lightboxTitle");
    const timelineContainer = document.getElementById("timelineContent");

    if (!lightbox || !timelineContainer) return;

    let activeIdx = 0;
    let touchStartX = 0;

    function showPhoto(index) {
      if (galleryPhotos.length === 0) return;
      activeIdx =
        ((index % galleryPhotos.length) + galleryPhotos.length) %
        galleryPhotos.length;
      const item = galleryPhotos[activeIdx];

      // Show crisp thumbnail immediately, then upgrade seamlessly to full-res
      imgEl.src = item.thumb;
      imgEl.alt = `${item.title} (${item.displayDate})`;

      if (item.full && item.full !== item.thumb) {
        const hiRes = new Image();
        const targetIdx = activeIdx;
        hiRes.onload = () => {
          if (activeIdx === targetIdx && !lightbox.classList.contains("hidden")) {
            imgEl.src = item.full;
          }
        };
        hiRes.src = item.full;
      }

      badgeEl.textContent = item.badge;
      dateEl.textContent = item.time
        ? `${item.displayDate} · ${item.time}`
        : item.displayDate;
      counterEl.textContent = `${activeIdx + 1} / ${galleryPhotos.length}`;
      titleEl.textContent = item.title;
    }

    function openLightbox(index) {
      showPhoto(index);
      lightbox.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.add("hidden");
      document.body.style.overflow = "";
    }

    timelineContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-photo-index]");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-photo-index"));
      if (!Number.isNaN(idx)) openLightbox(idx);
    });

    closeBtn.addEventListener("click", closeLightbox);
    backdrop.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => showPhoto(activeIdx - 1));
    nextBtn.addEventListener("click", () => showPhoto(activeIdx + 1));

    document.addEventListener("keydown", (e) => {
      if (lightbox.classList.contains("hidden")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPhoto(activeIdx - 1);
      else if (e.key === "ArrowRight") showPhoto(activeIdx + 1);
    });

    // Touch swipe support for mobile
    lightbox.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          showPhoto(dx > 0 ? activeIdx - 1 : activeIdx + 1);
        }
      },
      { passive: true }
    );
  }

  // ============================================================
  // 6. SCROLL REVEAL, ANIMATED COUNTERS & SPINE PROGRESS
  // ============================================================
  function initScrollEffects() {
    const topNav = document.getElementById("topNav");
    const timelineWrapper = document.getElementById("timelineWrapper");
    const spineFill = document.getElementById("timelineSpineFill");

    // Reveal observer
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);

              // Trigger number count-up if this is a stat card
              const valEl = entry.target.querySelector(".stat-value[data-target]");
              if (valEl) animateNumber(valEl);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
      );

      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => {
        el.classList.add("visible");
        const valEl = el.querySelector(".stat-value[data-target]");
        if (valEl) {
          valEl.textContent =
            valEl.getAttribute("data-target") +
            (valEl.getAttribute("data-suffix") || "");
        }
      });
    }

    // Active chapter nav highlight
    const chapterTargets = [
      ...config.chapters.map((c) => document.getElementById(`chapter-${c.id}`)),
      document.getElementById("birthday-finale"),
    ].filter(Boolean);

    const navPills = document.querySelectorAll(".nav-pill");

    function updateOnScroll() {
      const scrollY = window.scrollY;
      topNav.classList.toggle("scrolled", scrollY > 24);

      // Update spine progress
      if (timelineWrapper && spineFill) {
        const rect = timelineWrapper.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(
          1,
          Math.max(0, (vh * 0.55 - rect.top) / Math.max(1, rect.height))
        );
        spineFill.style.height = `${(progress * 100).toFixed(2)}%`;
      }

      // Highlight current chapter pill
      let activeId = "";
      for (const sec of chapterTargets) {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          activeId = sec.id.replace(/^chapter-/, "");
        }
      }
      navPills.forEach((pill) => {
        pill.classList.toggle(
          "active",
          pill.getAttribute("data-chapter") === activeId
        );
      });
    }

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateOnScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
    updateOnScroll();
  }

  function animateNumber(el) {
    const target = Number(el.getAttribute("data-target"));
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1100;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  // ============================================================
  // 7. LIVE BIRTHDAY COUNTDOWN (DEC 25, 2026 00:00 LOCAL TIME)
  // ============================================================
  function initCountdown() {
    const [y, m, d] = config.birthdayDate.split("-").map(Number);
    const targetTime = new Date(y, m - 1, d, 0, 0, 0).getTime();

    const grid = document.getElementById("countdownGrid");
    const banner = document.getElementById("birthdayBanner");
    const label = document.getElementById("countdownLabel");
    const celebrateBtn = document.getElementById("celebrateBtn");

    const elDays = document.getElementById("cdDays");
    const elHours = document.getElementById("cdHours");
    const elMinutes = document.getElementById("cdMinutes");
    const elSeconds = document.getElementById("cdSeconds");

    let birthdayTriggered = false;
    let previewMode = false;

    function showBirthdayMode(withConfetti) {
      grid.classList.add("hidden");
      banner.classList.remove("hidden");
      label.textContent = `December 25, 2026 — Celebrating ${config.herName}`;
      celebrateBtn.innerHTML =
        '<span aria-hidden="true">&#10024;</span> Shower More Sparkles';
      if (withConfetti) launchCelebrationBurst(95);
    }

    function tick() {
      if (previewMode) return;

      const diff = targetTime - Date.now();
      if (diff <= 0) {
        if (!birthdayTriggered) {
          birthdayTriggered = true;
          showBirthdayMode(true);
        }
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      elDays.textContent = String(days).padStart(2, "0");
      elHours.textContent = String(hours).padStart(2, "0");
      elMinutes.textContent = String(minutes).padStart(2, "0");
      elSeconds.textContent = String(seconds).padStart(2, "0");
    }

    celebrateBtn.addEventListener("click", () => {
      previewMode = true;
      showBirthdayMode(true);
    });

    tick();
    setInterval(tick, 1000);
  }

  // ============================================================
  // 8. INTERACTIVE WAX-SEALED LOVE LETTER & CANDLE WISH
  // ============================================================
  function initBirthdayInteractions() {
    // Wax-sealed envelope
    const openBtn = document.getElementById("openEnvelopeBtn");
    const closeBtn = document.getElementById("closeLetterBtn");
    const letterPaper = document.getElementById("letterPaper");

    openBtn.addEventListener("click", () => {
      openBtn.classList.add("hidden");
      openBtn.setAttribute("aria-expanded", "true");
      letterPaper.classList.remove("hidden");
      letterPaper.focus({ preventScroll: true });
      launchCelebrationBurst(65);
    });

    closeBtn.addEventListener("click", () => {
      letterPaper.classList.add("hidden");
      openBtn.classList.remove("hidden");
      openBtn.setAttribute("aria-expanded", "false");
    });

    // Birthday candle wish
    const candleBtn = document.getElementById("candleBtn");
    const wishTitle = document.getElementById("wishTitle");
    const wishText = document.getElementById("wishText");
    const relightBtn = document.getElementById("relightBtn");

    const defaultTitle = wishTitle.textContent;
    const defaultText = wishText.textContent;

    candleBtn.addEventListener("click", () => {
      if (candleBtn.classList.contains("blown")) return;
      candleBtn.classList.add("blown");
      wishTitle.textContent = `Happy Birthday, ${config.herName}!`;
      wishText.textContent = config.letter.wishResponse;
      relightBtn.classList.remove("hidden");
      launchCelebrationBurst(120);
    });

    relightBtn.addEventListener("click", () => {
      candleBtn.classList.remove("blown");
      wishTitle.textContent = defaultTitle;
      wishText.textContent = defaultText;
      relightBtn.classList.add("hidden");
    });
  }

  // ============================================================
  // 9. THEME TOGGLE (CANDLELIGHT <-> STARLIGHT)
  // ============================================================
  function initThemeToggle() {
    const html = document.documentElement;
    const btn = document.getElementById("themeToggle");
    const label = document.getElementById("themeLabel");

    function applyTheme(theme) {
      html.setAttribute("data-theme", theme);
      label.textContent = theme === "starlight" ? "Candlelight" : "Starlight";
      try {
        localStorage.setItem("story-theme", theme);
      } catch (_) {}
    }

    let saved = "candlelight";
    try {
      const stored = localStorage.getItem("story-theme");
      if (stored === "starlight" || stored === "candlelight") saved = stored;
    } catch (_) {}

    applyTheme(saved);

    btn.addEventListener("click", () => {
      const next =
        html.getAttribute("data-theme") === "starlight"
          ? "candlelight"
          : "starlight";
      applyTheme(next);
    });
  }

  // ============================================================
  // 10. GENTLE WEB AUDIO MUSIC BOX ("HAPPY BIRTHDAY")
  // ============================================================
  function initMusicBox() {
    const btn = document.getElementById("musicToggle");
    const label = document.getElementById("musicLabel");
    let audioCtx = null;
    let isPlaying = false;
    let timerId = null;

    // Gentle Happy Birthday melody in C major: [frequencyHz, durationBeats]
    const melody = [
      [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [523.25, 1.0], [493.88, 2.0],
      [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [587.33, 1.0], [523.25, 2.0],
      [392.0, 0.75], [392.0, 0.25], [783.99, 1.0], [659.25, 1.0], [523.25, 1.0], [493.88, 1.0], [440.0, 1.8],
      [698.46, 0.75], [698.46, 0.25], [659.25, 1.0], [523.25, 1.0], [587.33, 1.0], [523.25, 2.4],
    ];
    const beatMs = 460;
    let noteIndex = 0;

    function playBellNote(freq, durSec) {
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const overtone = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = audioCtx.createGain();
      overtoneGain.gain.setValueAtTime(0.08, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.45, durSec * 1.4));

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + Math.max(0.5, durSec * 1.45));
      overtone.stop(now + Math.max(0.5, durSec * 1.45));
    }

    function scheduleNext() {
      if (!isPlaying) return;
      const [freq, beats] = melody[noteIndex];
      playBellNote(freq, (beats * beatMs) / 1000);
      noteIndex = (noteIndex + 1) % melody.length;
      const pauseExtra = noteIndex === 0 ? 1100 : 0;
      timerId = setTimeout(scheduleNext, beats * beatMs + pauseExtra);
    }

    function stopMusic() {
      isPlaying = false;
      clearTimeout(timerId);
      btn.classList.remove("playing");
      label.textContent = "Melody";
    }

    btn.addEventListener("click", () => {
      if (isPlaying) {
        stopMusic();
        return;
      }
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();

      isPlaying = true;
      noteIndex = 0;
      btn.classList.add("playing");
      label.textContent = "Playing";
      scheduleNext();
    });
  }

  // ============================================================
  // 11. AMBIENT CANVAS (FLOATING PETALS / TWINKLING STARS)
  // ============================================================
  function initAmbientCanvas() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById("ambientCanvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(44, Math.max(18, Math.floor(width / 34)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.4 + Math.random() * 2.8,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.12 - Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.015,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isDark =
        document.documentElement.getAttribute("data-theme") === "starlight";

      for (const p of particles) {
        p.phase += p.speed;
        p.x += p.vx + Math.sin(p.phase) * 0.14;
        p.y += isDark ? p.vy * 0.25 : p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const alpha = (0.22 + 0.35 * (0.5 + 0.5 * Math.sin(p.phase))).toFixed(3);
        ctx.beginPath();
        if (isDark) {
          ctx.fillStyle = `rgba(245, 222, 185, ${alpha})`;
          ctx.arc(p.x, p.y, p.r * 0.72, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = `rgba(199, 108, 126, ${(alpha * 0.55).toFixed(3)})`;
          ctx.ellipse(p.x, p.y, p.r * 1.15, p.r * 0.65, p.phase, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(draw);
  }

  // ============================================================
  // 12. CELEBRATION CONFETTI & GOLDEN SPARKLE BURST
  // ============================================================
  const celebrationCanvas = document.getElementById("celebrationCanvas");
  const celebCtx = celebrationCanvas.getContext("2d");
  let confetti = [];
  let confettiRunning = false;

  function resizeCelebrationCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    celebrationCanvas.width = window.innerWidth * dpr;
    celebrationCanvas.height = window.innerHeight * dpr;
    celebCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCelebrationCanvas();
  window.addEventListener("resize", resizeCelebrationCanvas, { passive: true });

  function launchCelebrationBurst(count) {
    if (prefersReducedMotion) return;
    const colors = [
      "#d96c7f",
      "#e8a8b4",
      "#cfa361",
      "#f2d59c",
      "#7aa189",
      "#fff2e6",
    ];
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.38;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8.5;
      confetti.push({
        x: cx + (Math.random() - 0.5) * 160,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.2,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.007 + Math.random() * 0.007,
      });
    }

    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    celebCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    confetti = confetti.filter((p) => p.life > 0);
    for (const p of confetti) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.18;
      p.vx *= 0.99;
      p.rot += p.vRot;
      p.life -= p.decay;

      celebCtx.save();
      celebCtx.globalAlpha = Math.max(0, p.life);
      celebCtx.translate(p.x, p.y);
      celebCtx.rotate(p.rot);
      celebCtx.fillStyle = p.color;
      celebCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      celebCtx.restore();
    }

    if (confetti.length > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiRunning = false;
      celebCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  // ============================================================
  // INIT
  // ============================================================
  hydrateStaticContent();
  renderCalendar();
  renderTimeline();
  initLightbox();
  initCountdown();
  initBirthdayInteractions();
  initThemeToggle();
  initMusicBox();
  initAmbientCanvas();
  initSecretGate(() => {
    initScrollEffects();
  });
})();
