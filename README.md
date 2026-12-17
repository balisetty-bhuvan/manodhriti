# MindBridge Counselling Lab (v5.5)

[![DOI](https://zenodo.org/badge/github/1470107586.svg)](https://doi.org/10.5281/zenodo.25337002)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-174B50.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

An offline-capable (after initial load), facilitator-led **School Wellbeing, Psychoeducation & Guidance Platform** designed for Indian residential and day schools (**EMRS, APREIS / Gurukulam, KVS, CBSE, and State Government / ZPHS** campuses, Classes 6–12).

- **Live Platform:** https://balisetty-bhuvan.github.io/mindbridge-counselling-lab/
- **Official Zenodo DOI (All Versions):** [10.5281/zenodo.25337002](https://doi.org/10.5281/zenodo.25337002)
- **Version DOI (v5.4.0 Snapshot):** [10.5281/zenodo.25337003](https://doi.org/10.5281/zenodo.25337003)
- **Author & Designer:** B. Bhuvan (Balisetty Bhuvan), School Counsellor — M.Sc. Psychology, DCGC (NCERT)
- **Licence:** CC BY-NC-SA 4.0 (Free for non-commercial educational and school use with attribution)

---

## How to Cite

If you use **MindBridge Counselling Lab** in your school, counsellor training workshop, internship documentation, or academic research, please cite it via its permanent Zenodo DOI:

### APA 7th Edition
> Balisetty, B. (2026). MindBridge Counselling Lab: Offline-Capable Interactive Smartboard Platform for School Wellbeing, Psychoeducation & Guidance (Version 5.4.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25337002

*(To cite the exact archived `v5.4.0` software snapshot in a research manuscript or DCGC report, use Version DOI [`10.5281/zenodo.25337003`](https://doi.org/10.5281/zenodo.25337003).)*

### BibTeX
```bibtex
@software{balisetty_2026_mindbridge,
  author       = {Balisetty, Bhuvan},
  title        = {{MindBridge Counselling Lab: Offline-Capable Interactive Smartboard Platform for School Wellbeing, Psychoeducation \& Guidance}},
  month        = dec,
  year         = 2026,
  publisher    = {Zenodo},
  version      = {v5.4.0},
  doi          = {10.5281/zenodo.25337002},
  url          = {https://doi.org/10.5281/zenodo.25337002}
}
```

---

## Scope of Practice & Ethical Boundary
MindBridge Counselling Lab is a **Tier-1 universal classroom psychoeducation, skill-building, and operational guidance toolkit**. It is **not** a clinical diagnostic battery, standardised psychometric test suite, or individual psychotherapy substitute. Students showing acute emotional distress, self-harm risk, or abuse disclosure require immediate private 1-on-1 support and statutory escalation per school safeguarding policies and Indian law (POCSO Act 2012 Section 19 SJPU / Local Police, Childline 1098, Tele-MANAS 14416, Emergency 112).

---

## Platform Architecture (v5.5)

1. **Four Wellbeing Labs & 9 Trilingual Group Modules (`index.html`, `worksheets/01`–`09`):**
   - **Emotional Wellbeing:** Module 01 (Stress Lab), Module 03 (Rooted & Ready — Hostel Adjustment)
   - **Focus & Learning:** Module 04 (Focus, Self-Control & Friendship Boundaries), Module 06 (Digital Wellbeing & Sleep), Module 07 (Exam Readiness & Memory Skills)
   - **Relationships & Safety:** Module 02 (Safe Boundaries & POCSO Shield), Module 05 (Peer Pressure & Substance Refusal), Module 09 (Anti-Bullying, Empathy & Upstander Action)
   - **Identity & Careers:** Module 08 (Strengths & Career Exploration — RIASEC, NCERT Tamanna, NCS, NSP)
   - Full **English | తెలుగు | हिन्दी** switching across all pages.
2. **FocusLab Pro (`focus-lab.html`):**
   - Six 100% offline dark-arena smartboard cognitive games with fullscreen mode, countdown timers, Web Audio cues, Privacy Curtain (`B` key), and collapsible trilingual Classroom Debriefs: *Stroop Color Challenge*, *Shape & Color Flash*, *Target Spotter (Go/No-Go & 1-Back)*, *Memory Matrix Grid*, *Schulte Table*, and *Rule-Switch Card Sorter*.
3. **Counsellor Workspace (`dashboard.html`):**
   - Honest dual-mode session analytics (Descriptive summaries for unmatched group pulses; paired *t*-test + Wilcoxon signed-rank strictly for verified matched anonymous codes *n* ≥ 10; Welch's *t*-test for Boys vs. Girls comparisons).
   - **Zero-PII Referral & Follow-Up Tracker** with active PII input blocker and overdue alerts.
   - **Principal-Safe School Wellbeing Term Summary** (1-click A4 PDF print).
4. **Operational Safeguarding & Crisis Guide (`safeguarding-guide.html`):**
   - Seven ephemeral interactive escalation checklists aligned with POCSO Act 2012 (Sec. 19), CBSE Circular No. Acad.-17/2015, RTE Section 17, and verified Indian helplines (clearly distinguishing `cybercrime.gov.in` from financial cyber fraud helpline `1930`).
5. **Observation & Printable A4 Forms Library (`observation-tools.html`):**
   - Six photocopy-ready non-diagnostic A4 templates (Referral, Classroom Attention, Hostel Warden Check, Student Strengths, Parent Consultation, and Anonymous 4-per-page 0–10 Paper Slips).
6. **Smart Hybrid Access & Zero-PII Cloud Sync (`cloud-sync.js`):**
   - Open public homepage (`index.html`) for institutional reviewers; free facilitator login required to open modules and tools; offline classroom pass after first sign-in; device-only facilitator notes; and private Author Usage Dashboard.

---

## Offline Classroom Installation (PWA)
1. Open the live site once while online and hard-refresh (`Ctrl + Shift + R`) until the utility bar displays **`Offline Ready`**.
2. All 22 core platform assets are cached locally by `sw.js` (`mindbridge-lab-v5.5`) for reliable smartboard delivery even when campus internet drops.

## Version History
- **v5.5 (Dec 2026):** Embedded permanent Zenodo Concept & Version DOIs (`10.5281/zenodo.25337002` / `25337003`), official Zenodo badge, 1-click Copy APA & BibTeX citation box on homepage, and `CITATION.cff`.
- **v5.4 (Dec 2026):** Option B Smart Hybrid Login Gate, Private Author Usage & Adoption Dashboard, and Zero-PII cross-device Firebase sync.
- **v5.3 (Dec 2026):** FocusLab Pro (6-game 100% offline smartboard arena with fullscreen, timers, and trilingual debriefs).
- **v5.2 / v5.0 (Dec 2026):** Complete Deep Teal & Warm Ivory WCAG 2.2 AA redesign, self-contained trilingual engine (EN | తెలుగు | हिन्दी), Zero-PII Referral Tracker, Safeguarding Guide, and Printable A4 Forms Library.
