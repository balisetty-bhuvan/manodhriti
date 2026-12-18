/** ManoDhriti v5.8 — Modular Application Logic (index.html) */
(function () {
      "use strict";

      // -----------------------------------------------------------------------
      // 1. BILINGUAL FALLBACK HOOK (Works seamlessly alongside mindbridge-engine.js v4.1)
      // -----------------------------------------------------------------------
      let localLang = "en";
      window.toggleLanguage = function () {
        localLang = localLang === "en" ? "te" : "en";
        document.querySelectorAll("[data-en][data-te]").forEach(function (el) {
          el.textContent = el.getAttribute("data-" + localLang);
        });
        const btn = document.getElementById("langBtn");
        if (btn) btn.textContent = localLang === "en" ? "EN / తెలుగు" : "తెలుగు / EN";
      };

      // -----------------------------------------------------------------------
      // 2. FULLSCREEN SMARTBOARD TOGGLE
      // -----------------------------------------------------------------------
      const fsBtn = document.getElementById("fullscreenBtn");
      if (fsBtn) {
        fsBtn.addEventListener("click", function () {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(function () {});
          } else {
            document.exitFullscreen && document.exitFullscreen().catch(function () {});
          }
        });
      }

      // -----------------------------------------------------------------------
      // 3. CLASSROOM TOPIC MATCHER (NAVIGATION AID)
      // -----------------------------------------------------------------------
      const TOPIC_MAP = {
        stress: {
          text: "Recommended: Module 01 (Stress Lab) for body signals, control sorting, and calm reset.",
          links: [{ label: "Open Module 01", href: "worksheets/01_stress_lab.html", card: "card-m1" }]
        },
        safety: {
          text: "Recommended: Module 02 (Safe Boundaries & POCSO Shield) for boys' and girls' batches.",
          links: [{ label: "Open Module 02", href: "worksheets/02_pocso_shield.html", card: "card-m2" }]
        },
        hostel: {
          text: "Recommended: Module 03 (Rooted & Ready) for residential transition and homesickness.",
          links: [{ label: "Open Module 03", href: "worksheets/03_hostel_resilience.html", card: "card-m3" }]
        },
        focus: {
          text: "Recommended: Module 04 (Focus, Self-Control & Friendship Boundaries) for distraction and trust skills.",
          links: [
            { label: "Open Module 04", href: "worksheets/04_focus_boundaries_trust.html", card: "card-m4" },
            { label: "Launch Focus Lab", href: "focus-lab.html", card: "card-m4" }
          ]
        },
        peers: {
          text: "Recommended for peer and online safety: Module 05 (Peer Pressure), Module 06 (Digital), or Module 09 (Anti-Bullying).",
          links: [
            { label: "Module 05", href: "worksheets/05_peer_pressure_refusal.html", card: "card-m5" },
            { label: "Module 06", href: "worksheets/06_digital_wellbeing.html", card: "card-m6" },
            { label: "Module 09", href: "worksheets/09_antibullying_upstander.html", card: "card-m9" }
          ]
        },
        study: {
          text: "Recommended for academic & future clarity: Module 07 (Exam Readiness) or Module 08 (Strengths & Career).",
          links: [
            { label: "Module 07", href: "worksheets/07_exam_readiness_memory.html", card: "card-m7" },
            { label: "Module 08", href: "worksheets/08_strengths_career_exploration.html", card: "card-m8" }
          ]
        }
      };

      const finderResult = document.getElementById("finderResult");
      document.querySelectorAll(".finder-choice").forEach(function (btn) {
        btn.addEventListener("click", function () {
          document.querySelectorAll(".finder-choice").forEach(function (b) { b.classList.remove("selected"); });
          btn.classList.add("selected");
          const item = TOPIC_MAP[btn.dataset.topic];
          if (!item || !finderResult) return;

          const linksHtml = item.links.map(function (l) {
            return '<a class="finder-launch" href="' + l.href + '">' + l.label + ' &rarr;</a>';
          }).join("");
          finderResult.innerHTML = '<p>' + item.text + '</p><div class="finder-result-actions">' + linksHtml + '</div>';

          // Reset filters and subtly highlight matched cards below
          activeLab = "all";
          activeBand = "all";
          applyModuleFilters();
          document.querySelectorAll(".mod-card").forEach(function (c) { c.classList.remove("highlighted"); });
          item.links.forEach(function (l) {
            const card = document.getElementById(l.card);
            if (card) card.classList.add("highlighted");
          });
        });
      });

      // -----------------------------------------------------------------------
      // 4. FOUR WELLBEING LABS + GRADE-BAND FILTERING
      // -----------------------------------------------------------------------
      let activeLab = "all";
      let activeBand = "all";

      function applyModuleFilters() {
        let shown = 0;
        document.querySelectorAll(".mod-card").forEach(function (card) {
          const cardLab = card.dataset.lab || "";
          const cardBands = (card.dataset.bands || "").split(" ");
          const matchLab = activeLab === "all" || cardLab === activeLab;
          const matchBand = activeBand === "all" || cardBands.indexOf(activeBand) !== -1;
          const visible = matchLab && matchBand;
          card.classList.toggle("hidden-card", !visible);
          if (visible) shown += 1;
        });

        document.querySelectorAll(".lab-pill-card").forEach(function (tab) {
          const isAct = tab.dataset.labFilter === activeLab;
          tab.classList.toggle("active", isAct);
          tab.setAttribute("aria-selected", isAct ? "true" : "false");
        });

        document.querySelectorAll(".filter-bar .filter-btn").forEach(function (b) {
          b.classList.toggle("active", b.dataset.band === activeBand);
        });

        const readout = document.getElementById("filterCountReadout");
        if (readout) {
          const labLabel = activeLab === "all" ? "" : " in " + activeLab + " lab";
          readout.textContent = "Showing " + shown + " of 9 active modules" + labLabel;
        }
      }

      document.querySelectorAll(".lab-pill-card").forEach(function (tab) {
        tab.addEventListener("click", function () {
          const clicked = tab.dataset.labFilter;
          activeLab = activeLab === clicked ? "all" : clicked;
          applyModuleFilters();
        });
      });

      document.querySelectorAll(".filter-bar .filter-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeBand = btn.dataset.band;
          if (activeBand === "all") activeLab = "all";
          applyModuleFilters();
        });
      });

      // -----------------------------------------------------------------------
      // 5. 30-SECOND ARRIVAL RESET (NATIVELY TRILINGUAL, ZERO-BUFFERING)
      // -----------------------------------------------------------------------
      const breathBtn = document.getElementById("breathToggleBtn");
      const groundBtn = document.getElementById("groundingModeBtn");
      const orb = document.getElementById("breathOrb");
      const phaseEl = document.getElementById("breathPhase");
      const countEl = document.getElementById("breathCount");
      const resetInstr = document.getElementById("resetInstruction");
      let breathTimer = null;
      let runningBreath = false;
      let groundingActive = false;
      let curStepIdx = -1;
      let curRem = 4;

      const BREATH_COPY = {
        en: {
          intro: "Begin any class period calmly with 4-4-4 paced breathing—or switch to the 5-4-3-2-1 sensory grounding cue for students who prefer a non-breath exercise.",
          grounding: "5-4-3-2-1 Sensory Grounding (Non-Breath Option): Quietly notice 5 things you can see in the room, 4 surfaces you can feel (desk, chair, floor), 3 sounds around you, 2 scents or fresh air cues, and 1 calm goal for this period.",
          start: "Start 4-4-4 Pacer",
          stop: "Stop Pacer",
          ready: "Ready",
          rhythm: "4s rhythm",
          groundTitle: "5-4-3-2-1",
          groundSub: "Sensory focus",
          secUnit: "s",
          steps: ["Breathe In", "Hold Gently", "Breathe Out"]
        },
        te: {
          intro: "ఏదైనా తరగతిని ప్రశాంతంగా ప్రారంభించడానికి 4-4-4 శ్వాస అభ్యాసం లేదా 5-4-3-2-1 ఇంద్రియ గ్రౌండింగ్ ఉపయోగించండి.",
          grounding: "5-4-3-2-1 ఇంద్రియ గ్రౌండింగ్: గదిలో కనిపించే 5 వస్తువులు, తాకే 4 ఉపరితలాలు (బల్ల, కుర్చీ, నేల), వినిపించే 3 శబ్దాలు, 2 గాలి/వాసనలు మరియు ఈ పీరియడ్ కోసం 1 ప్రశాంత లక్ష్యాన్ని నిశ్శబ్దంగా గమనించండి.",
          start: "4-4-4 శ్వాస అభ్యాసం ప్రారంభించండి",
          stop: "ఆపండి",
          ready: "సిద్ధం",
          rhythm: "4 సె. లయ",
          groundTitle: "5-4-3-2-1",
          groundSub: "ఇంద్రియ ఏకాగ్రత",
          secUnit: " సె.",
          steps: ["శ్వాస లోపలికి", "మెల్లగా ఆపండి", "శ్వాస బయటకు"]
        },
        hi: {
          intro: "किसी भी कक्षा को शांत ढंग से शुरू करने के लिए 4-4-4 श्वास अभ्यास करें या श्वास-रहित 5-4-3-2-1 इंद्रिय ग्राउंडिंग चुनें।",
          grounding: "5-4-3-2-1 इंद्रिय ग्राउंडिंग: कमरे में दिखने वाली 5 चीज़ें, छूने वाली 4 सतहें (डेस्क, कुर्सी, फ़र्श), सुनाई देने वाली 3 आवाज़ें, 2 ताज़ी हवा/गंध के संकेत और इस पीरियड का 1 शांत लक्ष्य ध्यान से महसूस करें।",
          start: "4-4-4 श्वास अभ्यास शुरू करें",
          stop: "रोकें",
          ready: "तैयार",
          rhythm: "4 सेकंड लय",
          groundTitle: "5-4-3-2-1",
          groundSub: "इंद्रिय ध्यान",
          secUnit: " से.",
          steps: ["साँस अंदर लें", "धीरे से रोकें", "साँस बाहर छोड़ें"]
        }
      };

      const BREATH_CLS = ["inhale", "hold", "exhale"];

      function activeBreathLang() {
        const l = (window.MindBridgeV5I18n && window.MindBridgeV5I18n.getLang) ? window.MindBridgeV5I18n.getLang() : (document.documentElement.lang || "en");
        return BREATH_COPY[l] ? l : "en";
      }

      function renderBreathUI(forcePhase) {
        const c = BREATH_COPY[activeBreathLang()];
        if (resetInstr) resetInstr.textContent = groundingActive ? c.grounding : c.intro;
        if (breathBtn) breathBtn.textContent = runningBreath ? c.stop : c.start;
        if (runningBreath && curStepIdx >= 0) {
          if (forcePhase) {
            if (orb) orb.className = "breath-visual " + BREATH_CLS[curStepIdx];
            if (phaseEl) phaseEl.textContent = c.steps[curStepIdx];
          }
          if (countEl) countEl.textContent = curRem + c.secUnit;
        } else if (groundingActive) {
          if (orb) orb.className = "breath-visual";
          if (phaseEl) phaseEl.textContent = c.groundTitle;
          if (countEl) countEl.textContent = c.groundSub;
        } else {
          if (orb) orb.className = "breath-visual";
          if (phaseEl) phaseEl.textContent = c.ready;
          if (countEl) countEl.textContent = c.rhythm;
        }
      }

      window.syncBreathLanguage = function () {
        renderBreathUI(true);
      };

      function stopBreath() {
        runningBreath = false;
        curStepIdx = -1;
        if (breathTimer) clearInterval(breathTimer);
        breathTimer = null;
        renderBreathUI(true);
      }

      if (breathBtn) {
        breathBtn.addEventListener("click", function () {
          if (runningBreath) {
            stopBreath();
            return;
          }
          groundingActive = false;
          runningBreath = true;
          curStepIdx = 0;
          curRem = 4;
          renderBreathUI(true);

          breathTimer = setInterval(function () {
            curRem -= 1;
            let phaseChanged = false;
            if (curRem <= 0) {
              curStepIdx = (curStepIdx + 1) % 3;
              curRem = 4;
              phaseChanged = true;
            }
            renderBreathUI(phaseChanged);
          }, 1000);
        });
      }

      if (groundBtn) {
        groundBtn.addEventListener("click", function () {
          groundingActive = true;
          stopBreath();
        });
      }

      // -----------------------------------------------------------------------
      // 6. FLEXIBLE SCHOOL-CONTEXT TERM FRAMEWORK (ZERO PLACEHOLDER BRACKETS)
      // -----------------------------------------------------------------------
      const SCHOOL_PLANS = {
        emrs: [
          { n: "1", title: "Term 1 — Arrival & Belonging", timing: "Scheduled per residential academic calendar", desc: "Module 03 (Hostel Adjustment) & Module 02 (POCSO Shield) for incoming and returning hostel cohorts." },
          { n: "2", title: "Term 2 — Regulation & Safety", timing: "Mid-year residential review window", desc: "Module 01 (Stress Lab), Module 04 (Focus & Boundaries), and Module 09 (Anti-Bullying)." },
          { n: "3", title: "Term 3 — Peer Resilience & Habits", timing: "Pre-examination preparation phase", desc: "Module 05 (Peer Pressure & Substance Refusal) and Module 06 (Digital Wellbeing & Sleep)." },
          { n: "4", title: "Term 4 — Exams & Future Pathways", timing: "Board & annual assessment window", desc: "Module 07 (Exam Readiness & Memory) and Module 08 (Strengths & Career Exploration for Classes 9–12)." }
        ],
        apreis: [
          { n: "1", title: "Phase 1 — Campus Settling", timing: "Aligned to AP residential opening schedule", desc: "Module 03 (Rooted & Ready) & Module 02 (Safe Boundaries) in bilingual English / Telugu batches." },
          { n: "2", title: "Phase 2 — Attention & Peer Harmony", timing: "First formative assessment cycle", desc: "Module 04 (Focus & Self-Control) and Module 09 (Anti-Bullying & Upstander Action)." },
          { n: "3", title: "Phase 3 — Healthy Choices", timing: "Second academic quarter", desc: "Module 01 (Stress Lab), Module 05 (Peer Pressure Refusal), and Module 06 (Digital Balance)." },
          { n: "4", title: "Phase 4 — SSC / Inter Readiness", timing: "Pre-final & board preparation window", desc: "Module 07 (Exam Memory Skills) and Module 08 (Career Exploration & Polytechnic/Degree Pathways)." }
        ],
        kvs: [
          { n: "1", title: "Quarter 1 — Safety & Climate", timing: "Aligned to CBSE term calendar", desc: "Module 02 (POCSO Shield) and Module 09 (CBSE Acad.-17/2015 Anti-Bullying) across middle & secondary sections." },
          { n: "2", title: "Quarter 2 — Emotional & Focus Skills", timing: "Mid-term pastoral periods", desc: "Module 01 (Stress Lab) and Module 04 (Focus, Self-Control & Friendship Boundaries)." },
          { n: "3", title: "Quarter 3 — Digital & Peer Agency", timing: "Post-autumn term periods", desc: "Module 06 (Digital Wellbeing) and Module 05 (Peer Pressure & Substance Refusal)." },
          { n: "4", title: "Quarter 4 — Boards & Stream Clarity", timing: "Pre-board & Tamanna window", desc: "Module 07 (Exam Readiness) and Module 08 (Strengths & Career Exploration with NCERT Tamanna)." }
        ],
        zphs: [
          { n: "1", title: "Stage 1 — Foundation Safety", timing: "Scheduled per state school timetable", desc: "Module 02 (POCSO Rights) and Module 09 (Respectful Classrooms) using bilingual smartboard prompts." },
          { n: "2", title: "Stage 2 — Everyday Stress & Focus", timing: "Mid-year guidance periods", desc: "Module 01 (Stress Lab) and Module 04 (Classroom Focus & Friendship Boundaries)." },
          { n: "3", title: "Stage 3 — Youth Protection", timing: "Adolescence Education periods", desc: "Module 05 (Peer Pressure & NMBA Refusal) and Module 06 (Responsible Mobile & Cyber Safety)." },
          { n: "4", title: "Stage 4 — SSC Exams & Careers", timing: "Pre-examination & transition phase", desc: "Module 07 (Exam Memory Skills) and Module 08 (Careers, ITI/Polytechnic, and NSP Scholarships)." }
        ]
      };

      const termGrid = document.getElementById("termGrid");
      function renderSchoolPlan(key) {
        const rows = SCHOOL_PLANS[key] || SCHOOL_PLANS.emrs;
        if (!termGrid) return;
        termGrid.innerHTML = rows.map(function (r) {
          return '<div class="term-card">' +
            '<span class="term-num">' + r.n + '</span>' +
            '<h3>' + r.title + '</h3>' +
            '<span class="term-timing">' + r.timing + '</span>' +
            '<p>' + r.desc + '</p>' +
          '</div>';
        }).join("");
      }

      document.querySelectorAll(".context-tabs .filter-btn").forEach(function (tab) {
        tab.addEventListener("click", function () {
          document.querySelectorAll(".context-tabs .filter-btn").forEach(function (t) {
            t.classList.remove("active");
            t.setAttribute("aria-selected", "false");
          });
          tab.classList.add("active");
          tab.setAttribute("aria-selected", "true");
          renderSchoolPlan(tab.dataset.school);
        });
      });
      renderSchoolPlan("emrs");

      // -----------------------------------------------------------------------
      // 7. MODAL CONTROLS & CRISIS SOP BRIDGE
      // -----------------------------------------------------------------------
      function openModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.add("open");
      }
      function closeModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.remove("open");
      }

      [
        ["openQuickStartBtn", "quickStartModal"],
        ["heroGuideBtn", "quickStartModal"],
        ["footerGuideBtn", "quickStartModal"],
        ["openEvidenceBtn", "evidenceModal"],
        ["openEvidenceCardBtn", "evidenceModal"],
        ["footerEvidenceBtn", "evidenceModal"],
        ["openCounsellorBtn", "counsellorModal"],
        ["footerCounsellorBtn", "counsellorModal"]
      ].forEach(function (pair) {
        const trigger = document.getElementById(pair[0]);
        if (trigger) trigger.addEventListener("click", function () { openModal(pair[1]); });
      });

      document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
        btn.addEventListener("click", function () { closeModal(btn.dataset.closeModal); });
      });

      document.querySelectorAll(".v5-modal-backdrop").forEach(function (ov) {
        ov.addEventListener("click", function (e) {
          if (e.target === ov) ov.classList.remove("open");
        });
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          document.querySelectorAll(".v5-modal-backdrop.open").forEach(function (m) { m.classList.remove("open"); });
        }
      });

      const crisisCardBtn = document.getElementById("openCrisisCardBtn");
      if (crisisCardBtn) {
        crisisCardBtn.addEventListener("click", function () {
          if (window.MindBridgeEngine && typeof window.MindBridgeEngine.openCrisisSOP === "function") {
            window.MindBridgeEngine.openCrisisSOP();
          } else {
            alert("Immediate Indian Helplines: Childline 1098 | Tele-MANAS 14416 | Emergency / Police 112 | National Cyber Portal cybercrime.gov.in.");
          }
        });
      }


      // -----------------------------------------------------------------------
      // 8. 1-CLICK ZENODO CITATION COPY (APA 7TH & BIBTEX)
      // -----------------------------------------------------------------------
      const APA_TEXT = "Balisetty, B. (2026). ManoDhriti: Offline-Capable Interactive Smartboard Platform for School Wellbeing, Psychoeducation & Guidance (Version 5.8.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25337002";
      const BIB_TEXT = "@software{balisetty_2026_manodhriti,\n  author       = {Balisetty, Bhuvan},\n  title        = {{ManoDhriti: Offline-Capable Interactive Smartboard Platform for School Wellbeing, Psychoeducation \\& Guidance}},\n  month        = dec,\n  year         = 2026,\n  publisher    = {Zenodo},\n  version      = {v5.8.0},\n  doi          = {10.5281/zenodo.25337002},\n  url          = {https://doi.org/10.5281/zenodo.25337002}\n}";

      function copyToClipboard(text, btn, okLabel) {
        const origText = btn.textContent;
        function showOk() {
          btn.textContent = okLabel;
          setTimeout(function () { btn.textContent = origText; }, 2200);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(showOk).catch(function () { fallbackCopy(text, showOk); });
        } else {
          fallbackCopy(text, showOk);
        }
      }

      function fallbackCopy(text, done) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        ta.remove();
        done();
      }

      const copyApaBtn = document.getElementById("copyApaBtn");
      if (copyApaBtn) {
        copyApaBtn.addEventListener("click", function () {
          copyToClipboard(APA_TEXT, copyApaBtn, "✓ APA Citation Copied!");
        });
      }
      const copyBibBtn = document.getElementById("copyBibtexBtn");
      if (copyBibBtn) {
        copyBibBtn.addEventListener("click", function () {
          copyToClipboard(BIB_TEXT, copyBibBtn, "✓ BibTeX Copied!");
        });
      }

      // Sync vault counter on load even before engine finishes async checks
      try {
        const raw = localStorage.getItem("mindbridge_session_vault_v2");
        if (raw) {
          const arr = JSON.parse(raw);
          const badge = document.getElementById("vaultCountBadge");
          if (badge && Array.isArray(arr)) badge.textContent = String(arr.length);
        }
      } catch (e) {}
    })();
