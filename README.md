# MindBridge Counselling Lab (v5.0)

An offline-capable (after initial load), facilitator-led **School Wellbeing, Psychoeducation & Guidance Platform** designed for Indian residential and day schools (**EMRS, APREIS / Gurukulam, KVS, CBSE, and State Government / ZPHS** campuses, Classes 6–12).

- **Live Platform:** https://balisetty-bhuvan.github.io/mindbridge-counselling-lab/
- **Author & Designer:** B. Bhuvan (Balisetty Bhuvan), School Counsellor — M.Sc. Psychology, DCGC (NCERT)
- **Licence:** CC BY-NC-SA 4.0 (Free for non-commercial educational and school use with attribution)

---

## Scope of Practice & Ethical Boundary
MindBridge Counselling Lab is a **Tier-1 universal classroom psychoeducation, skill-building, and operational guidance toolkit**. It is **not** a clinical diagnostic battery, standardised psychometric test suite, or individual psychotherapy substitute. Students showing acute emotional distress, self-harm risk, or abuse disclosure require immediate private 1-on-1 support and statutory escalation per school safeguarding policies and Indian law.

---

## What Is Included in v5.0

### 1. Visual Design System & 3-Zone Architecture (`mindbridge-theme-v5.css`, `index.html`)
- **Calm, WCAG 2.2 AA Verified Palette:** Deep Teal (`#174B50`), Teal Green (`#2F766F`), Warm Ivory (`#F5F4ED`), Pale Mint (`#E9F2EF`), Muted Coral (`#E58C70`), Warm Amber (`#E8BD65`), and reserved Crisis Crimson (`#A61B1B`).
- **Four Wellbeing Labs** organising all **9 active group modules** (`worksheets/01`–`09`) with grade-band filters (`Classes 6–8`, `9–10`, `11–12`, `Residential / Hostel`), a non-diagnostic Classroom Topic Matcher, and a 30-second Arrival Reset (paced breathing + non-breath 5-4-3-2-1 sensory grounding).
- **Trilingual & Smartboard Accessibility:** English, Telugu (`తెలుగు`), and Hindi (`हिन्दी`), Projector High-Contrast mode (`◐`), text scaling (`A− / A+`), Privacy Curtain (`B` key), 40-minute period timer, and one-tap **Crisis SOP**.

### 2. Nine Group Psychoeducation Modules (`worksheets/01`–`09`)
| # | Module | Wellbeing Lab | Grades | Duration |
| :- | :--- | :--- | :--- | :--- |
| 01 | Stress Lab: Body Signals, Control & Reset | Emotional Wellbeing | Classes 6–12 | 40 min |
| 02 | Safe Boundaries & POCSO Shield | Relationships & Safety | Classes 6–12 | 40 min |
| 03 | Rooted & Ready: Hostel Adjustment | Emotional Wellbeing | Classes 6–10 (Hostel) | 40 min |
| 04 | Focus, Self-Control & Friendship Boundaries | Focus & Learning | Classes 6–12 | 40 min |
| 05 | Peer Pressure & Substance Refusal | Relationships & Safety | Classes 6–12 | 40 min |
| 06 | Digital Wellbeing & Screen Habits | Focus & Learning | Classes 6–12 | 40 min |
| 07 | Exam Readiness & Memory Skills | Focus & Learning | Classes 6–12 | 40 min |
| 08 | Strengths & Career Exploration | Identity & Careers | Classes 9–12 | 45 min |
| 09 | Anti-Bullying, Empathy & Upstander Action | Relationships & Safety | Classes 6–12 | 40 min |

### 3. Focus & Cognitive Development Lab (`focus-lab.html`)
Five interactive, non-diagnostic smartboard skill stations with built-in classroom debrief guides and printable facilitator notes:
1. **Selective Attention:** Stroop Colour-Word Challenge (3 difficulty modes, reaction speed & accuracy).
2. **Inhibitory Control:** Go / No-Go Impulse Pause (shape + colour + text cues, 3 speeds, Spacebar support).
3. **Working Memory:** Digit Forward, Digit Reverse, and 3×3 Visual Grid Sequence Span (3–7 items).
4. **Sustained Attention:** 48-tile Visual Symbol Cancellation (Shapes, Look-Alike Letters `b/d/p/q`, Digits).
5. **Cognitive Flexibility:** Rule-Switching Card Sorter (Shape ↔ Colour ↔ Count switch-cost comparison).

### 4. Counsellor Workspace & Zero-PII Referral Tracker (`dashboard.html`)
- **Group Sessions & Honest Dual-Mode Analytics:**
  - *Anonymous Group Pulse (Default):* Descriptive summaries only (`n`, Mean ± SD, Median, IQR, Group Shift).
  - *Verified Matched Anonymous Codes (`n >= 10`):* Paired-Samples *t*-test ($t, df, p, d_z$) and Wilcoxon Signed-Rank Test ($W, Z, p, r$).
  - *Boys vs. Girls Cohort Comparisons (`n >= 5` per cohort):* Welch's Independent-Samples *t*-test.
- **Zero-PII Referral & Follow-Up Tracker:** Tracks coded referrals (`MB-2026-001`), priorities, statuses, and automatic overdue follow-up alerts with an active PII input guard blocking names/phone numbers and zero free-text disclosure boxes.
- **School Wellbeing Summary (Principal View):** Aggregate, printer-friendly term dashboard showing programme reach and coded support demand without revealing individual student details.

### 5. Operational Safeguarding & Printable Forms (`safeguarding-guide.html`, `observation-tools.html`)
- **Seven Interactive Safeguarding Pathways:** POCSO Act 2012 (Section 19 SJPU / Local Police), Self-Harm Supervision, Acute Medical/Physical Danger, Violence/Threats (RTE Section 17), Severe Bullying/Ragging (CBSE Acad.-17/2015), Cyber Harassment vs. Financial Fraud (`cybercrime.gov.in` vs. `1930`), and Severe Distress / External Specialist Referral.
- **Six Photocopy-Ready A4 Forms:** Confidential Student Referral Form, Classroom Attention & Environment Observation, Hostel Adjustment Observation (Warden), Student Strengths & Support Sheet, Parent Consultation Plan (with AASM age-banded sleep guidance), and Private Anonymous 0–10 Matched-Code Paper Slips (4 per page).

---

## Privacy, Security & Shared-Smartboard Governance
- **Public Site Stays Zero-PII:** No student names, admission numbers, phone numbers, or abuse disclosures are collected or synced to cloud storage.
- **Strict Separation:** Coded referral logs stay strictly on the local browser (`mindbridge_referrals_zeropii_v5`); optional free-text session notes stay device-only; Firestore group sync (`cloud-sync.js`) is isolated per authenticated counsellor under `users/{uid}/sessions/{sessionId}`.
- **Shared Smartboard Controls:** 4-digit Counsellor PIN lock, Privacy Curtain (`B` key), auto-idle sign-out, and 1-click local cache wipe. Confidential individual case notes and safeguarding disclosures must remain strictly in locked physical school registers.

---

## Verified Indian Helplines & Statutory Reporting Routes
- **Immediate Emergency / Police:** `112` • **Ambulance:** `108`
- **Childline India (24×7):** `1098`
- **POCSO Act, 2012 (Sec. 19):** Mandatory reporting to **Special Juvenile Police Unit (SJPU) or Local Police**
- **Tele-MANAS Mental Health (24×7):** `14416` / `1800-891-4416`
- **Cyberbullying / Harassment / CSAM:** `cybercrime.gov.in` *(Note: `1930` is specifically for financial cyber fraud)*
- **NCERT Manodarpan:** `8448440632` • **NMBA De-addiction:** `14446`

---

## Offline Deployment & Repository Structure
```text
mindbridge-counselling-lab/
├── index.html                  ← v5.0 3-Zone Homepage
├── dashboard.html              ← v5.0 Counsellor Workspace + Zero-PII Referral Tracker
├── focus-lab.html              ← v5.0 5-Station Focus & Cognitive Lab
├── safeguarding-guide.html     ← v5.0 7-Pathway Safeguarding & Crisis SOP Guide
├── observation-tools.html      ← v5.0 6 Photocopy-Ready A4 Observation & Referral Forms
├── mindbridge-theme-v5.css     ← v5.0 WCAG 2.2 AA Visual Design System
├── manifest.json               ← v5.0 Offline PWA Manifest
├── sw.js                       ← v5.0 Offline Service Worker (22 Core Assets)
├── README.md                   ← v5.0 Institutional Documentation
├── mindbridge-engine.js        ← Existing v4.1 Core Engine (Keep untouched)
├── mindbridge-ui.css           ← Existing v4.1 Engine/Modal CSS (Keep untouched)
├── hindi-pack.js               ← Existing v4.1 Hindi Dictionary (Keep untouched)
├── cloud-sync.js               ← Existing v4.1 Firebase Cloud Sync (Keep untouched)
├── module-patches-v4.js        ← Existing v4.1 Worksheet Patch Layer (Keep untouched)
└── worksheets/
    ├── 01_stress_lab.html ... 09_antibullying_upstander.html (Keep untouched)
```

1. Open the live GitHub Pages site once while online and press `Ctrl + Shift + R` twice until the utility bar displays **`Offline Ready`**.
2. All 22 core assets are cached for offline classroom smartboard use.

## Version History
- **v5.0 (Dec 2026):** Complete architectural & visual redesign—WCAG 2.2 AA Deep Teal/Warm Ivory design system, 4 Wellbeing Labs, 5-station Focus & Cognitive Lab, Zero-PII Referral & Follow-Up Tracker, Principal Wellbeing Summary, 7-pathway Safeguarding Guide, 6 printable A4 observation/referral forms, and 22-asset offline PWA caching.
- **v4.1 (Dec 2026):** Honest dual-mode statistical engine, Wilcoxon signed-rank test, non-PII cloud allowlist, Smartboard PIN lock, unified POCSO Sec. 19 workflow, accurate `1930`/`cybercrime.gov.in` routing, and AASM age-banded sleep guidance.
- **v3.x / v2.0:** Complete 9-module smartboard suite, trilingual Hindi pack, Firebase sync, Crisis SOP, and local Session Vault.
