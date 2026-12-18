# ManoDhriti (v5.8)

[![DOI](https://zenodo.org/badge/github/1470107586.svg)](https://doi.org/10.5281/zenodo.25337002)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-174B50.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

*Formerly archived under v5.4.0 as MindBridge Counselling Lab — rebranded to **ManoDhriti** for original institutional and academic identity while preserving full continuity under Zenodo Concept DOI [`10.5281/zenodo.25337002`](https://doi.org/10.5281/zenodo.25337002).*

An offline-capable (after initial load), trilingual (**English | తెలుగు | हिन्दी**), facilitator-led **School Wellbeing, Psychoeducation & Focus Lab** designed for Indian residential and day schools (**EMRS, APREIS / Gurukulam, KVS, CBSE, and State Government / ZPHS** campuses, Classes 6–12).

- **Live Platform:** https://balisetty-bhuvan.github.io/mindbridge-counselling-lab/
- **Official Zenodo Concept DOI (All Versions):** [10.5281/zenodo.25337002](https://doi.org/10.5281/zenodo.25337002)
- **Author & Designer:** B. Bhuvan (Balisetty Bhuvan), School Counsellor — M.Sc. Psychology, DCGC (NCERT)
- **Licence:** CC BY-NC-SA 4.0 (Free for non-commercial educational and school use with attribution)

---

## Why *ManoDhriti*? (Classical Indian Psychological Foundation)

In classical Indian psychology (*Charaka Samhita*, Sharirasthana 1.98–102; *Bhagavad Gita* 18.33), ***Dhriti*** (*niyamika* — the mind's regulatory steadiness) works alongside ***Dhi*** (discernment) and ***Smriti*** (reflective recall) to prevent *Prajnaparadha*—acting harmfully or impulsively despite knowing better.

**ManoDhriti** operationalises this triad for Indian school classrooms (aligned with **NEP 2020 Indian Knowledge Systems** and evidence-based cognitive-behavioural psychology):
- **Dhi (Discernment):** Safe Boundaries & POCSO Shield, Peer Pressure Refusal, Anti-Bullying Detector, and Strengths & Career Exploration.
- **Dhriti (Self-Regulation & Steadiness):** Stress Lab, Hostel Adjustment, Digital Wellbeing, and FocusLab Pro's Selective Attention & Inhibitory Control games.
- **Smriti (Memory & Active Recall):** Exam Readiness & Memory Skills, Shape & Color Flash, and Memory Matrix Grid.

---

## How to Cite

### APA 7th Edition
> Balisetty, B. (2026). ManoDhriti: Offline-Capable Interactive Smartboard Platform for School Wellbeing, Psychoeducation & Guidance (Version 5.8.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25337002

### BibTeX
```bibtex
@software{balisetty_2026_manodhriti,
  author       = {Balisetty, Bhuvan},
  title        = {{ManoDhriti: Offline-Capable Interactive Smartboard Platform for School Wellbeing, Psychoeducation \& Guidance}},
  month        = dec,
  year         = 2026,
  publisher    = {Zenodo},
  version      = {v5.8.0},
  doi          = {10.5281/zenodo.25337002},
  url          = {https://doi.org/10.5281/zenodo.25337002}
}
```

---

## Scope of Practice & Ethical Boundary
ManoDhriti is a **Tier-1 universal classroom psychoeducation, skill-building, and operational guidance toolkit**. It is **not** a clinical diagnostic battery, standardised psychometric test suite, or individual psychotherapy substitute. Students showing acute emotional distress, self-harm risk, or abuse disclosure require immediate private 1-on-1 support and statutory escalation per school safeguarding policies and Indian law (POCSO Act 2012 Section 19 SJPU / Local Police, Childline 1098, Tele-MANAS 14416, Emergency 112).

---

## Platform Suite (v5.8)
1. **Four Wellbeing Labs & 9 Trilingual Group Modules (`index.html`, `worksheets/01`–`09`):** Stress Lab, POCSO Shield, Hostel Adjustment, Focus & Friendship Boundaries, Peer Pressure Refusal, Digital Wellbeing, Exam Readiness, Strengths & Career Exploration, and Anti-Bullying & Upstander Action.
2. **FocusLab Pro (`focus-lab.html`):** Six 100% offline dark-arena smartboard cognitive games (*Stroop Color Challenge*, *Shape & Color Flash*, *Target Spotter Go/No-Go & 1-Back*, *Memory Matrix Grid*, *Schulte Table*, *Rule-Switch Card Sorter*) with fullscreen mode, countdown timers, Web Audio cues, Privacy Curtain (`B`), and trilingual debriefs.
3. **Counsellor Workspace (`dashboard.html`):** Dual-mode statistical reporting (descriptive summaries for unmatched pulses; paired *t*-test + Wilcoxon strictly for verified matched codes *n* ≥ 10; Welch's *t*-test for Boys vs. Girls), **Zero-PII Referral & Follow-Up Tracker**, and **Principal Wellbeing Summary**.
4. **Operational Safeguarding Guide (`safeguarding-guide.html`):** Seven ephemeral action checklists aligned with POCSO Act 2012 (Sec. 19), CBSE Acad.-17/2015, RTE Sec. 17, and verified Indian helplines (`cybercrime.gov.in` vs. financial fraud `1930`).
5. **Observation & Printable A4 Forms Library (`observation-tools.html`):** Six photocopy-ready non-diagnostic A4 templates including 4-per-page anonymous matched-code 0–10 classroom slips.
6. **Smart Hybrid Access & Zero-PII Cloud Sync (`cloud-sync.js`):** Open public homepage, free facilitator login for tools, offline classroom pass, device-only facilitator notes, and private Author Usage Dashboard.

## Version History
- **v5.8 (Dec 2026):** Fixed 4-digit Counsellor PIN security flow (enforces current-PIN verification, confirm-PIN check, Lock Now button & 5-attempt 30s cooldown); added uncluttered **`☰` Slide-Out Side Navigation Drawer** across all pages; refactored duplicated inline CSS & JS into clean modular external JS/CSS files (`manodhriti-nav.js`, `manodhriti-i18n-v5.js`, `index-app.js`, `dashboard-app.js`, `focus-lab-app.js`, `safeguarding-app.js`, `observation-app.js`, `mindbridge-theme-v5.css`); added `sitemap.xml` for Google indexing.
- **v5.7 (Dec 2026):** Implemented handcrafted pure-SVG **Mindful Pause** official logo & browser favicons across all pages, PWA app icon, and printable monochrome A4 forms; fixed Hindi language switching flicker/buffering on breathing exercises and activity headings.
- **v5.6 (Dec 2026):** Official rebrand to **ManoDhriti** (*Charaka Samhita* *Dhi–Dhriti–Smriti* foundation), new steadiness mandala emblem, updated `CITATION.cff` / Zenodo metadata, and automatic runtime rebranding for legacy worksheets `01`–`09`.
- **v5.5 (Dec 2026):** Embedded permanent Zenodo Concept & Version DOIs (`10.5281/zenodo.25337002` / `25337003`) and 1-click Copy APA / BibTeX box.
- **v5.4 (Dec 2026):** Option B Smart Hybrid Login Gate, Private Author Usage Dashboard, and Zero-PII cross-device Firebase sync.
- **v5.3 / v5.0 (Dec 2026):** FocusLab Pro (6 games), Deep Teal & Warm Ivory WCAG 2.2 AA design system, full trilingual engine (EN | తెలుగు | हिन्दी), Zero-PII Referral Tracker, Safeguarding Guide, and Printable A4 Forms.
