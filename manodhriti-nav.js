/**
 * ManoDhriti — Unified Slide-Out Side Navigation Drawer (v5.8)
 * Provides a clean 3-line (☰) menu button + collapsible side drawer across
 * index.html, dashboard.html, focus-lab.html, safeguarding-guide.html & observation-tools.html.
 */
(function (global) {
  "use strict";

  const PAGE_FILE = (((global.location && global.location.pathname) || "").split("/").pop() || "index.html").toLowerCase();
  const IS_DARK_PAGE = PAGE_FILE === "focus-lab.html";

  function injectDarkDrawerOverrideIfNeeded() {
    if (!IS_DARK_PAGE || document.getElementById("mdDrawerDarkCSS")) return;
    const st = document.createElement("style");
    st.id = "mdDrawerDarkCSS";
    st.textContent = `
      .md-drawer-backdrop {
        position: fixed; inset: 0; z-index: 950;
        background: rgba(5, 10, 20, 0.72); backdrop-filter: blur(5px);
        opacity: 0; visibility: hidden; transition: opacity 0.22s ease, visibility 0.22s ease;
      }
      .md-drawer-backdrop.open { opacity: 1; visibility: visible; }
      .md-drawer {
        position: fixed; top: 0; left: 0; bottom: 0; z-index: 960;
        width: min(332px, 88vw); background: #0f172a; color: #f8fafc;
        border-right: 1px solid #334155; box-shadow: 12px 0 40px rgba(0, 0, 0, 0.55);
        display: flex; flex-direction: column;
        transform: translateX(-104%); transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .md-drawer.open { transform: translateX(0); }
      .md-drawer-head {
        background: #174B50; color: #fff; padding: 16px 18px;
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
      }
      .md-drawer-brand { display: flex; align-items: center; gap: 10px; }
      .md-drawer-brand strong { display: block; font-size: 1.02rem; font-weight: 800; color: #fff; }
      .md-drawer-brand span { display: block; font-size: 0.72rem; color: #cfe3df; }
      .md-drawer-close {
        width: 34px; height: 34px; border-radius: 9px;
        border: 1px solid rgba(255,255,255,0.34); background: rgba(255,255,255,0.14);
        color: #fff; font-size: 1rem; font-weight: 700; cursor: pointer; display: grid; place-items: center;
      }
      .md-drawer-body { flex: 1; overflow-y: auto; padding: 14px 14px 20px; display: flex; flex-direction: column; gap: 14px; }
      .md-drawer-sec-title { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.07em; color: #38bdf8; padding: 0 8px 4px; }
      .md-drawer-list { display: flex; flex-direction: column; gap: 4px; }
      .md-drawer-link {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        width: 100%; padding: 10px 12px; border-radius: 11px; border: 1px solid transparent;
        background: transparent; color: #e2e8f0; text-decoration: none;
        font-size: 0.88rem; font-weight: 600; cursor: pointer; font-family: inherit; text-align: left;
      }
      .md-drawer-link:hover { background: #1e293b; color: #fff; }
      .md-drawer-link.active { background: #174B50; color: #fff; border-color: #66B8AD; }
      .md-drawer-link .md-dl-left { display: inline-flex; align-items: center; gap: 9px; }
      .md-drawer-badge { font-size: 0.7rem; font-weight: 800; padding: 2px 7px; border-radius: 999px; background: #fbbf24; color: #0f172a; }
      .md-drawer-mods-details { border: 1px solid #334155; border-radius: 11px; background: #162033; padding: 4px 6px; }
      .md-drawer-mods-details summary { list-style: none; cursor: pointer; padding: 8px; font-size: 0.85rem; font-weight: 700; color: #7dd3fc; display: flex; align-items: center; justify-content: space-between; }
      .md-drawer-mods-details summary::-webkit-details-marker { display: none; }
      .md-drawer-mod-sub { display: flex; flex-direction: column; gap: 3px; padding: 4px 2px 6px; border-top: 1px solid #334155; }
      .md-drawer-mod-sub a { display: block; padding: 7px 9px; border-radius: 8px; font-size: 0.81rem; font-weight: 600; color: #cbd5e1; text-decoration: none; }
      .md-drawer-mod-sub a:hover { background: #1e293b; color: #fff; }
      .md-drawer-foot { padding: 12px 16px; border-top: 1px solid #334155; background: #0b1220; font-size: 0.74rem; color: #94a3b8; display: flex; justify-content: space-between; align-items: center; }
      .md-drawer-foot a { color: #38bdf8; font-weight: 700; text-decoration: none; }
    `;
    document.head.appendChild(st);
  }

  function buildDrawer() {
    if (document.getElementById("mdSideDrawer")) return;
    injectDarkDrawerOverrideIfNeeded();

    const backdrop = document.createElement("div");
    backdrop.id = "mdDrawerBackdrop";
    backdrop.className = "md-drawer-backdrop mb-no-print";

    const aside = document.createElement("aside");
    aside.id = "mdSideDrawer";
    aside.className = "md-drawer mb-no-print";
    aside.setAttribute("role", "dialog");
    aside.setAttribute("aria-modal", "true");
    aside.setAttribute("aria-label", "ManoDhriti Navigation Menu");

    const isAct = (file) => PAGE_FILE === file ? "active" : "";

    aside.innerHTML = `
      <div class="md-drawer-head">
        <div class="md-drawer-brand">
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="40" height="40" rx="11" fill="#0F3539"/>
            <rect x="8.75" y="8.25" width="5.75" height="23.5" rx="2.875" fill="#66B8AD"/>
            <circle cx="20" cy="20" r="3.1" fill="#E8BD65"/>
            <rect x="25.5" y="8.25" width="5.75" height="23.5" rx="2.875" fill="#F5F4ED"/>
          </svg>
          <div>
            <strong>ManoDhriti</strong>
            <span>v5.8 • Dhi–Dhriti–Smriti</span>
          </div>
        </div>
        <button type="button" class="md-drawer-close" id="mdDrawerCloseBtn" aria-label="Close navigation menu">✕</button>
      </div>

      <div class="md-drawer-body">
        <div>
          <div class="md-drawer-sec-title">Platform &amp; Interactive Labs</div>
          <nav class="md-drawer-list" aria-label="Main Platform Sections">
            <a class="md-drawer-link ${isAct("index.html")}" href="index.html">
              <span class="md-dl-left">🏠 <span>Home &amp; Wellbeing Labs</span></span>
            </a>
            <a class="md-drawer-link ${isAct("focus-lab.html")}" href="focus-lab.html">
              <span class="md-dl-left">🧠 <span>FocusLab Pro</span></span>
              <span class="md-drawer-badge">6 Games</span>
            </a>
          </nav>
        </div>

        <details class="md-drawer-mods-details">
          <summary>
            <span>📚 All 9 Group Modules (01–09)</span>
            <span>▾</span>
          </summary>
          <div class="md-drawer-mod-sub">
            <a href="worksheets/01_stress_lab.html">01 — Stress Lab: Body Signals &amp; Reset</a>
            <a href="worksheets/02_pocso_shield.html">02 — Safe Boundaries &amp; POCSO Shield</a>
            <a href="worksheets/03_hostel_resilience.html">03 — Rooted &amp; Ready (Hostel Life)</a>
            <a href="worksheets/04_focus_boundaries_trust.html">04 — Focus, Self-Control &amp; Trust</a>
            <a href="worksheets/05_peer_pressure_refusal.html">05 — Peer Pressure &amp; Refusal Skills</a>
            <a href="worksheets/06_digital_wellbeing.html">06 — Digital Wellbeing &amp; Sleep</a>
            <a href="worksheets/07_exam_readiness_memory.html">07 — Exam Readiness &amp; Memory</a>
            <a href="worksheets/08_strengths_career_exploration.html">08 — Strengths &amp; Career Lab</a>
            <a href="worksheets/09_antibullying_upstander.html">09 — Anti-Bullying &amp; Upstander</a>
          </div>
        </details>

        <div>
          <div class="md-drawer-sec-title">Counsellor &amp; Safeguarding Suite</div>
          <nav class="md-drawer-list" aria-label="Counsellor Tools">
            <a class="md-drawer-link ${isAct("dashboard.html")}" href="dashboard.html">
              <span class="md-dl-left">📊 <span>Counsellor Workspace</span></span>
            </a>
            <a class="md-drawer-link" href="dashboard.html#referrals">
              <span class="md-dl-left">🗂️ <span>Zero-PII Referral Tracker</span></span>
            </a>
            <a class="md-drawer-link ${isAct("safeguarding-guide.html")}" href="safeguarding-guide.html">
              <span class="md-dl-left">🛡️ <span>Safeguarding &amp; Crisis Guide</span></span>
              <span class="md-drawer-badge">7 SOPs</span>
            </a>
            <a class="md-drawer-link ${isAct("observation-tools.html")}" href="observation-tools.html">
              <span class="md-dl-left">🖨️ <span>Printable A4 Forms Library</span></span>
              <span class="md-drawer-badge">6 A4</span>
            </a>
          </nav>
        </div>

        <div>
          <div class="md-drawer-sec-title">Guides &amp; Academic Reference</div>
          <nav class="md-drawer-list" aria-label="Guides and Reference">
            <button type="button" class="md-drawer-link" id="mdDrawerGuideAction">
              <span class="md-dl-left">⏱️ <span>40-Min Facilitator Guide</span></span>
            </button>
            <button type="button" class="md-drawer-link" id="mdDrawerEvidenceAction">
              <span class="md-dl-left">🔬 <span>Evidence &amp; Policy Register</span></span>
            </button>
            <button type="button" class="md-drawer-link" id="mdDrawerAuthorAction">
              <span class="md-dl-left">👤 <span>Counsellor / Author Profile</span></span>
            </button>
            <a class="md-drawer-link" href="index.html#citeMindBridge">
              <span class="md-dl-left">🎓 <span>Cite ManoDhriti (Zenodo DOI)</span></span>
            </a>
          </nav>
        </div>
      </div>

      <div class="md-drawer-foot">
        <span>Offline-Capable • Zero-PII</span>
        <a href="https://doi.org/10.5281/zenodo.25337002" target="_blank" rel="noopener noreferrer">DOI 25337002</a>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(aside);

    function closeDrawer() {
      backdrop.classList.remove("open");
      aside.classList.remove("open");
      document.body.style.overflow = "";
      const trig = document.getElementById("mdMenuToggleBtn");
      if (trig) trig.setAttribute("aria-expanded", "false");
    }

    function openDrawer() {
      backdrop.classList.add("open");
      aside.classList.add("open");
      document.body.style.overflow = "hidden";
      const trig = document.getElementById("mdMenuToggleBtn");
      if (trig) trig.setAttribute("aria-expanded", "true");
      if (global.MindBridgeV5I18n && global.MindBridgeV5I18n.getLang) {
        const l = global.MindBridgeV5I18n.getLang();
        if (l === "te" || l === "hi") global.MindBridgeV5I18n.apply(l);
      }
    }

    backdrop.addEventListener("click", closeDrawer);
    document.getElementById("mdDrawerCloseBtn").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && aside.classList.contains("open")) closeDrawer();
    });

    // Wire modal shortcuts (works directly on index.html or navigates cleanly from other pages)
    function bindModalShortcut(btnId, modalId, fallbackHash) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener("click", function () {
        closeDrawer();
        const modal = document.getElementById(modalId);
        if (modal) {
          modal.classList.add("open");
        } else {
          global.location.href = "index.html" + fallbackHash;
        }
      });
    }
    bindModalShortcut("mdDrawerGuideAction", "quickStartModal", "#top");
    bindModalShortcut("mdDrawerEvidenceAction", "evidenceModal", "#counsellorWorkspace");
    bindModalShortcut("mdDrawerAuthorAction", "counsellorModal", "#citeMindBridge");

    // Bind hamburger trigger button in the header
    const trigger = document.getElementById("mdMenuToggleBtn");
    if (trigger) {
      trigger.addEventListener("click", function () {
        if (aside.classList.contains("open")) closeDrawer();
        else openDrawer();
      });
    }

    global.ManoDhritiNav = { open: openDrawer, close: closeDrawer };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildDrawer);
  } else {
    buildDrawer();
  }
})(window);
