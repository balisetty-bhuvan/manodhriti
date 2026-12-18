/** ManoDhriti v5.8 — Modular Application Logic (dashboard.html) */
(function () {
      "use strict";

      const SESSION_KEY = "mindbridge_session_vault_v2";
      const REFERRAL_KEY = "mindbridge_referrals_zeropii_v5";

      const MODULE_META = {
        "01_stress_lab": { short: "01 Stress Lab", higherIsBetter: false, chip: "chip-teal" },
        "02_pocso_shield": { short: "02 POCSO Shield", higherIsBetter: true, chip: "chip-indigo" },
        "03_hostel_resilience": { short: "03 Hostel Adjust.", higherIsBetter: true, chip: "chip-amber" },
        "04_focus_boundaries_trust": { short: "04 Focus & Trust", higherIsBetter: true, chip: "chip-teal" },
        "05_peer_pressure_refusal": { short: "05 Peer Refusal", higherIsBetter: true, chip: "chip-coral" },
        "06_digital_wellbeing": { short: "06 Digital Habits", higherIsBetter: true, chip: "chip-indigo" },
        "07_exam_readiness_memory": { short: "07 Exam Memory", higherIsBetter: true, chip: "chip-amber" },
        "08_strengths_career_exploration": { short: "08 Career Lab", higherIsBetter: true, chip: "chip-coral" },
        "09_antibullying_upstander": { short: "09 Anti-Bullying", higherIsBetter: true, chip: "chip-teal" }
      };

      const selectedIds = new Set();
      let localLang = "en";

      // -----------------------------------------------------------------------
      // 1. SAFE HELPERS & SELF-CONTAINED STATISTICAL MATH (EXACT FALLBACKS)
      // -----------------------------------------------------------------------
      function esc(str) {
        return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function todayISO() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return y + "-" + m + "-" + day;
      }

      function addDaysISO(baseISO, days) {
        const d = new Date(baseISO + "T00:00:00");
        d.setDate(d.getDate() + days);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return y + "-" + m + "-" + day;
      }

      function daysDiff(fromISO, toISO) {
        const a = new Date(fromISO + "T00:00:00");
        const b = new Date(toISO + "T00:00:00");
        return Math.round((b - a) / 86400000);
      }

      function cleanNums(arr) {
        return (arr || []).map(Number).filter(function (v) { return Number.isFinite(v); });
      }

      function calcDesc(arr) {
        if (window.MindBridgeEngine && typeof window.MindBridgeEngine.descriptives === "function") {
          return window.MindBridgeEngine.descriptives(arr);
        }
        const a = cleanNums(arr).sort(function (x, y) { return x - y; });
        const n = a.length;
        if (!n) return { n: 0, mean: NaN, sd: NaN, median: NaN, q1: NaN, q3: NaN, iqr: NaN, min: NaN, max: NaN };
        const m = a.reduce(function (s, v) { return s + v; }, 0) / n;
        const v = n > 1 ? a.reduce(function (s, x) { return s + Math.pow(x - m, 2); }, 0) / (n - 1) : 0;
        function q(p) {
          const pos = (n - 1) * p;
          const b = Math.floor(pos);
          return a[b + 1] !== undefined ? a[b] + (pos - b) * (a[b + 1] - a[b]) : a[b];
        }
        const q1 = q(0.25), med = q(0.5), q3 = q(0.75);
        return { n: n, mean: m, sd: Math.sqrt(v), median: med, q1: q1, q3: q3, iqr: q3 - q1, min: a[0], max: a[n - 1] };
      }

      // Normal CDF (Abramowitz & Stegun 7.1.26) for p-value fallback
      function normalCDF(z) {
        const t = 1 / (1 + 0.2316419 * Math.abs(z));
        const d = 0.3989422804014327 * Math.exp(-0.5 * z * z);
        const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + 1.330274429 * t))));
        return z > 0 ? 1 - p : p;
      }

      // Regularized Incomplete Beta for exact Student-t p-value
      function logGamma(z) {
        const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953];
        let x = z, y = z, tmp = x + 5.5;
        tmp -= (x + 0.5) * Math.log(tmp);
        let ser = 1.000000000190015;
        for (let j = 0; j < 6; j++) ser += c[j] / (++y);
        return -tmp + Math.log(2.5066282746310005 * ser / x);
      }

      function betacf(a, b, x) {
        const MAXIT = 150, EPS = 3e-7, FPMIN = 1e-30;
        let qab = a + b, qap = a + 1, qam = a - 1;
        let c = 1, d = 1 - qab * x / qap;
        if (Math.abs(d) < FPMIN) d = FPMIN;
        d = 1 / d;
        let h = d;
        for (let m = 1; m <= MAXIT; m++) {
          let m2 = 2 * m;
          let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
          d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
          c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
          d = 1 / d; h *= d * c;
          aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
          d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
          c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
          d = 1 / d;
          let del = d * c;
          h *= del;
          if (Math.abs(del - 1) < EPS) break;
        }
        return h;
      }

      function regBeta(a, b, x) {
        if (x <= 0) return 0;
        if (x >= 1) return 1;
        const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
        return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
      }

      function twoTailedTP(t, df) {
        if (!Number.isFinite(t) || df <= 0) return NaN;
        const x = df / (df + t * t);
        return Math.min(1, Math.max(0, regBeta(df / 2, 0.5, x)));
      }

      function pairedT(pre, post) {
        const n = Math.min(pre.length, post.length);
        if (n < 2) return null;
        const diffs = [];
        for (let i = 0; i < n; i++) diffs.push(post[i] - pre[i]);
        const d = calcDesc(diffs);
        const se = d.sd / Math.sqrt(n);
        const t = se > 0 ? d.mean / se : 0;
        const df = n - 1;
        const p = se > 0 ? twoTailedTP(t, df) : 1;
        const dz = d.sd > 0 ? d.mean / d.sd : 0;
        return { n: n, meanDiff: d.mean, sdDiff: d.sd, t: t, df: df, p: p, dz: dz };
      }

      function wilcoxonSignedRank(pre, post) {
        const n = Math.min(pre.length, post.length);
        const pairs = [];
        for (let i = 0; i < n; i++) {
          const diff = post[i] - pre[i];
          if (diff !== 0) pairs.push({ diff: diff, abs: Math.abs(diff) });
        }
        const m = pairs.length;
        if (m < 5) return null;
        pairs.sort(function (a, b) { return a.abs - b.abs; });
        let wPos = 0, wNeg = 0, tieAdj = 0;
        let i = 0;
        while (i < m) {
          let j = i;
          while (j + 1 < m && pairs[j + 1].abs === pairs[i].abs) j++;
          const avgRank = (i + 1 + j + 1) / 2;
          const cnt = j - i + 1;
          if (cnt > 1) tieAdj += cnt * (cnt * cnt - 1);
          for (let k = i; k <= j; k++) {
            if (pairs[k].diff > 0) wPos += avgRank; else wNeg += avgRank;
          }
          i = j + 1;
        }
        const W = Math.min(wPos, wNeg);
        const mu = m * (m + 1) / 4;
        const sigma = Math.sqrt(Math.max(1e-9, (m * (m + 1) * (2 * m + 1) - tieAdj / 2) / 24));
        const Z = (W - mu) / sigma;
        const p = Math.min(1, 2 * normalCDF(-Math.abs(Z)));
        const r = Math.abs(Z) / Math.sqrt(m);
        return { m: m, W: W, Z: Z, p: p, r: r };
      }

      function welchT(aArr, bArr) {
        const a = calcDesc(aArr), b = calcDesc(bArr);
        if (a.n < 5 || b.n < 5) return null;
        const va = a.sd * a.sd / a.n;
        const vb = b.sd * b.sd / b.n;
        const se = Math.sqrt(va + vb);
        if (se <= 0) return { t: 0, df: a.n + b.n - 2, p: 1, d: 0, meanA: a.mean, meanB: b.mean, nA: a.n, nB: b.n };
        const t = (a.mean - b.mean) / se;
        const df = Math.pow(va + vb, 2) / ((va * va) / (a.n - 1) + (vb * vb) / (b.n - 1));
        const p = twoTailedTP(t, df);
        const pooledSD = Math.sqrt(((a.n - 1) * a.sd * a.sd + (b.n - 1) * b.sd * b.sd) / (a.n + b.n - 2));
        const d = pooledSD > 0 ? (a.mean - b.mean) / pooledSD : 0;
        return { t: t, df: df, p: p, d: d, meanA: a.mean, meanB: b.mean, nA: a.n, nB: b.n };
      }

      function fmt(v, dec) {
        return Number.isFinite(v) ? v.toFixed(dec === undefined ? 2 : dec) : "—";
      }
      function fmtP(p) {
        if (!Number.isFinite(p)) return "—";
        if (p < 0.001) return "< .001";
        return p.toFixed(3);
      }

      // Extract genuinely verified matched pairs (requires explicit anonymous code pairs)
      function extractVerifiedPairs(session) {
        if (!session) return [];
        if (Array.isArray(session.matchedPairs) && session.matchedPairs.length) {
          return session.matchedPairs.filter(function (p) {
            return p && Number.isFinite(Number(p.pre)) && Number.isFinite(Number(p.post));
          }).map(function (p) { return { pre: Number(p.pre), post: Number(p.post) }; });
        }
        if (session.statMode === "matched_codes" && Array.isArray(session.preCodes) && Array.isArray(session.postCodes)) {
          const map = {};
          session.preCodes.forEach(function (c, idx) {
            if (c && session.preScores && Number.isFinite(Number(session.preScores[idx]))) {
              map[String(c).trim().toUpperCase()] = Number(session.preScores[idx]);
            }
          });
          const out = [];
          session.postCodes.forEach(function (c, idx) {
            const key = String(c || "").trim().toUpperCase();
            if (key && map[key] !== undefined && session.postScores && Number.isFinite(Number(session.postScores[idx]))) {
              out.push({ pre: map[key], post: Number(session.postScores[idx]) });
            }
          });
          return out;
        }
        return [];
      }

      // -----------------------------------------------------------------------
      // 2. VAULT STORAGE BRIDGES (100% COMPATIBLE WITH v4.1 ENGINE & CLOUD SYNC)
      // -----------------------------------------------------------------------
      function getSessions() {
        if (window.MindBridgeEngine && typeof window.MindBridgeEngine.getSessions === "function") {
          return window.MindBridgeEngine.getSessions() || [];
        }
        try {
          const raw = localStorage.getItem(SESSION_KEY);
          const arr = raw ? JSON.parse(raw) : [];
          return Array.isArray(arr) ? arr : [];
        } catch (e) {
          return [];
        }
      }

      function saveSessionObj(obj) {
        if (window.MindBridgeEngine && typeof window.MindBridgeEngine.saveSession === "function") {
          return window.MindBridgeEngine.saveSession(obj);
        }
        const list = getSessions();
        const rec = Object.assign({ id: "MB-" + Date.now() + "-" + Math.floor(Math.random() * 999), savedAt: new Date().toISOString() }, obj);
        const idx = list.findIndex(function (x) { return x.id === rec.id; });
        if (idx >= 0) list[idx] = rec; else list.unshift(rec);
        localStorage.setItem(SESSION_KEY, JSON.stringify(list));
        return { ok: true, id: rec.id };
      }

      function deleteSessionById(id) {
        if (window.MindBridgeEngine && typeof window.MindBridgeEngine.deleteSession === "function") {
          window.MindBridgeEngine.deleteSession(id);
        } else {
          const list = getSessions().filter(function (x) { return x.id !== id; });
          localStorage.setItem(SESSION_KEY, JSON.stringify(list));
        }
        selectedIds.delete(id);
      }

      function getReferrals() {
        try {
          const raw = localStorage.getItem(REFERRAL_KEY);
          const arr = raw ? JSON.parse(raw) : [];
          return Array.isArray(arr) ? arr : [];
        } catch (e) {
          return [];
        }
      }

      function saveReferrals(list) {
        localStorage.setItem(REFERRAL_KEY, JSON.stringify(list));
      }

      // -----------------------------------------------------------------------
      // 3. SVG CHART GENERATORS (CALM v5.0 TEAL/AMBER/CORAL PALETTE)
      // -----------------------------------------------------------------------
      function renderPrePostSVG(preDesc, postDesc, higherIsBetter) {
        const w = 440, h = 210, padL = 44, padB = 34, padT = 22, chartH = h - padB - padT;
        const maxY = 10;
        function yPos(val) { return padT + chartH - (Math.max(0, Math.min(maxY, val)) / maxY) * chartH; }
        const preY = yPos(preDesc.mean), postY = yPos(postDesc.mean);
        const preH = Math.max(2, padT + chartH - preY);
        const postH = Math.max(2, padT + chartH - postY);
        const preErrTop = yPos(preDesc.mean + preDesc.sd), preErrBot = yPos(preDesc.mean - preDesc.sd);
        const postErrTop = yPos(postDesc.mean + postDesc.sd), postErrBot = yPos(postDesc.mean - postDesc.sd);

        const preColor = higherIsBetter ? "#E8BD65" : "#E58C70";
        const postColor = "#174B50";

        let grid = "";
        for (let g = 0; g <= 10; g += 2) {
          const gy = yPos(g);
          grid += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (w - 20) + '" y2="' + gy + '" stroke="#D3E0DC" stroke-dasharray="3,3" />' +
                  '<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="11" fill="#445959">' + g + '</text>';
        }

        return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Pre and Post Mean with Standard Deviation Error Bars">' +
          grid +
          '<line x1="' + padL + '" y1="' + (padT + chartH) + '" x2="' + (w - 20) + '" y2="' + (padT + chartH) + '" stroke="#203333" stroke-width="1.4" />' +
          // Pre Bar
          '<rect x="110" y="' + preY + '" width="82" height="' + preH + '" rx="6" fill="' + preColor + '" />' +
          '<line x1="151" y1="' + preErrTop + '" x2="151" y2="' + preErrBot + '" stroke="#203333" stroke-width="2" />' +
          '<line x1="141" y1="' + preErrTop + '" x2="161" y2="' + preErrTop + '" stroke="#203333" stroke-width="2" />' +
          '<line x1="141" y1="' + preErrBot + '" x2="161" y2="' + preErrBot + '" stroke="#203333" stroke-width="2" />' +
          '<text x="151" y="' + Math.max(14, preErrTop - 6) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#203333">' + fmt(preDesc.mean, 2) + ' ± ' + fmt(preDesc.sd, 2) + '</text>' +
          '<text x="151" y="' + (h - 10) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#203333">Pre (n=' + preDesc.n + ')</text>' +
          // Post Bar
          '<rect x="260" y="' + postY + '" width="82" height="' + postH + '" rx="6" fill="' + postColor + '" />' +
          '<line x1="301" y1="' + postErrTop + '" x2="301" y2="' + postErrBot + '" stroke="#203333" stroke-width="2" />' +
          '<line x1="291" y1="' + postErrTop + '" x2="311" y2="' + postErrTop + '" stroke="#203333" stroke-width="2" />' +
          '<line x1="291" y1="' + postErrBot + '" x2="311" y2="' + postErrBot + '" stroke="#203333" stroke-width="2" />' +
          '<text x="301" y="' + Math.max(14, postErrTop - 6) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#174B50">' + fmt(postDesc.mean, 2) + ' ± ' + fmt(postDesc.sd, 2) + '</text>' +
          '<text x="301" y="' + (h - 10) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#174B50">Post (n=' + postDesc.n + ')</text>' +
        '</svg>';
      }

      function renderHistogramSVG(preScores, postScores) {
        const preC = Array(11).fill(0), postC = Array(11).fill(0);
        cleanNums(preScores).forEach(function (v) { const k = Math.max(0, Math.min(10, Math.round(v))); preC[k]++; });
        cleanNums(postScores).forEach(function (v) { const k = Math.max(0, Math.min(10, Math.round(v))); postC[k]++; });
        const maxC = Math.max(1, ...preC, ...postC);
        const w = 440, h = 210, padL = 34, padB = 34, padT = 26, chartH = h - padB - padT;
        const slotW = (w - padL - 16) / 11;

        let bars = "";
        for (let i = 0; i <= 10; i++) {
          const x = padL + i * slotW + 3;
          const bw = Math.max(6, (slotW - 8) / 2);
          const h1 = (preC[i] / maxC) * chartH;
          const h2 = (postC[i] / maxC) * chartH;
          bars += '<rect x="' + x + '" y="' + (padT + chartH - h1) + '" width="' + bw + '" height="' + h1 + '" rx="2" fill="#E8BD65" />' +
                  '<rect x="' + (x + bw + 1) + '" y="' + (padT + chartH - h2) + '" width="' + bw + '" height="' + h2 + '" rx="2" fill="#2F766F" />' +
                  '<text x="' + (x + bw) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="11" fill="#445959">' + i + '</text>';
        }
        return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="0 to 10 Score Distribution Histogram">' +
          '<rect x="250" y="6" width="12" height="10" rx="2" fill="#E8BD65" /><text x="266" y="15" font-size="11" fill="#203333">Pre</text>' +
          '<rect x="310" y="6" width="12" height="10" rx="2" fill="#2F766F" /><text x="326" y="15" font-size="11" fill="#203333">Post</text>' +
          '<line x1="' + padL + '" y1="' + (padT + chartH) + '" x2="' + (w - 14) + '" y2="' + (padT + chartH) + '" stroke="#203333" stroke-width="1.2" />' +
          bars +
        '</svg>';
      }

      function renderHorizontalBarsSVG(items, barColor) {
        if (!items.length) {
          return '<p style="font-size:0.84rem; color:var(--mb-ink-muted); margin:10px 0;">No data recorded yet.</p>';
        }
        const maxV = Math.max(1, ...items.map(function (x) { return x.count; }));
        const rowH = 30, w = 440, labelW = 165, barMaxW = 215;
        const h = items.length * rowH + 14;
        const rows = items.map(function (it, idx) {
          const y = idx * rowH + 8;
          const bw = Math.max(4, (it.count / maxV) * barMaxW);
          const lbl = it.label.length > 23 ? it.label.slice(0, 22) + "…" : it.label;
          return '<text x="' + (labelW - 8) + '" y="' + (y + 15) + '" text-anchor="end" font-size="11.5" fill="#203333">' + esc(lbl) + '</text>' +
                 '<rect x="' + labelW + '" y="' + (y + 3) + '" width="' + bw + '" height="18" rx="5" fill="' + (it.color || barColor || "#2F766F") + '" />' +
                 '<text x="' + (labelW + bw + 7) + '" y="' + (y + 16) + '" font-size="11.5" font-weight="700" fill="#174B50">' + it.count + '</text>';
        }).join("");
        return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Horizontal Summary Bar Chart">' + rows + '</svg>';
      }

      // -----------------------------------------------------------------------
      // 4. PANEL 1: RENDER SESSION VAULT TABLE & COMBINED ANALYTICS
      // -----------------------------------------------------------------------
      function getFilteredSessions() {
        const modF = document.getElementById("filterModule").value;
        const cohF = document.getElementById("filterCohort").value;
        const clsF = document.getElementById("filterClass").value;
        return getSessions().filter(function (s) {
          if (modF !== "all" && s.moduleId !== modF) return false;
          if (cohF !== "all" && (s.genderCohort || "Mixed") !== cohF) return false;
          if (clsF !== "all" && (s.classGrade || "") !== clsF) return false;
          return true;
        });
      }

      function renderVaultTable() {
        const all = getSessions();
        const filtered = getFilteredSessions();
        const tbody = document.getElementById("vaultTableBody");

        // Update hero & badge counters
        const totalStudents = all.reduce(function (sum, s) {
          return sum + Math.max((s.preScores || []).length, (s.postScores || []).length);
        }, 0);
        document.getElementById("vaultCountBadge").textContent = String(all.length);
        document.getElementById("tabSessionsCount").textContent = String(all.length);
        document.getElementById("heroTotalSessions").textContent = String(all.length);
        document.getElementById("heroTotalStudents").textContent = String(totalStudents);

        const hasDemo = all.some(function (s) { return String(s.id || "").indexOf("DEMO-") === 0; });
        document.getElementById("clearDemoSessionsBtn").style.display = hasDemo ? "inline-flex" : "none";

        if (!filtered.length) {
          tbody.innerHTML = '<tr><td colspan="8"><div class="empty-state"><strong>No group sessions match the current filter</strong>Run any of the 9 smartboard modules, import CSV exports, or tap <b>Load Demo Cohorts</b> above to preview reports.</div></td></tr>';
          renderOverview();
          return;
        }

        tbody.innerHTML = filtered.map(function (s) {
          const meta = MODULE_META[s.moduleId] || { short: s.moduleName || s.moduleId || "Module", higherIsBetter: s.higherIsBetter !== false, chip: "chip-teal" };
          const preD = calcDesc(s.preScores);
          const postD = calcDesc(s.postScores);
          const delta = Number.isFinite(preD.mean) && Number.isFinite(postD.mean) ? postD.mean - preD.mean : NaN;
          const favourable = Number.isFinite(delta) && (meta.higherIsBetter ? delta > 0 : delta < 0);
          const pairs = extractVerifiedPairs(s);
          const modeLabel = pairs.length >= 10 ? "Matched (" + pairs.length + ")" : "Group Pulse";
          const checked = selectedIds.has(s.id) ? "checked" : "";
          const demoTag = String(s.id || "").indexOf("DEMO-") === 0 ? ' <span class="chip chip-amber">Demo</span>' : "";

          return '<tr>' +
            '<td><input type="checkbox" class="sess-chk" data-id="' + esc(s.id) + '" ' + checked + ' aria-label="Select session ' + esc(s.id) + '" /></td>' +
            '<td style="white-space:nowrap;">' + esc(s.dateISO || (s.savedAt || "").slice(0, 10) || "—") + '</td>' +
            '<td><span class="chip ' + meta.chip + '">' + esc(meta.short) + '</span>' + demoTag + '</td>' +
            '<td><strong>' + esc(s.classGrade || "—") + '</strong> &bull; ' + esc(s.genderCohort || "Mixed") + '<br><span style="font-size:0.75rem; color:var(--mb-ink-muted);">' + esc(s.school || "School") + '</span></td>' +
            '<td><span class="chip ' + (pairs.length >= 10 ? "chip-teal" : "chip-neutral") + '">' + modeLabel + '</span><br><span style="font-size:0.75rem; color:var(--mb-ink-muted);">Pre ' + preD.n + ' / Post ' + postD.n + '</span></td>' +
            '<td style="white-space:nowrap;"><strong>' + fmt(preD.mean, 2) + '</strong> &rarr; <strong>' + fmt(postD.mean, 2) + '</strong></td>' +
            '<td><span class="chip ' + (favourable ? "chip-teal" : "chip-amber") + '">' + (Number.isFinite(delta) ? (delta > 0 ? "+" : "") + delta.toFixed(2) : "—") + '</span></td>' +
            '<td class="no-print"><div class="row-actions">' +
              '<button type="button" class="mini-btn" data-inspect="' + esc(s.id) + '">Inspect</button>' +
              '<button type="button" class="mini-btn del" data-del-sess="' + esc(s.id) + '">Delete</button>' +
            '</div></td>' +
          '</tr>';
        }).join("");

        tbody.querySelectorAll(".sess-chk").forEach(function (chk) {
          chk.addEventListener("change", function () {
            if (chk.checked) selectedIds.add(chk.dataset.id); else selectedIds.delete(chk.dataset.id);
          });
        });
        tbody.querySelectorAll("[data-inspect]").forEach(function (btn) {
          btn.addEventListener("click", function () { openSessionInspector(btn.dataset.inspect); });
        });
        tbody.querySelectorAll("[data-del-sess]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (!confirm("Delete this saved session record from this browser?")) return;
            deleteSessionById(btn.dataset.delSess);
            renderVaultTable();
          });
        });

        renderOverview();
      }

      function runCombinedAnalysis() {
        const all = getSessions();
        const chosen = all.filter(function (s) { return selectedIds.has(s.id); });
        const sec = document.getElementById("combinedReportSection");
        if (!chosen.length) {
          alert("Please tick at least one session checkbox in the table above to run combined analytics.");
          return;
        }
        sec.style.display = "block";

        const allPre = [], allPost = [];
        const matchedPre = [], matchedPost = [];
        const boysPost = [], girlsPost = [];
        const directions = new Set();
        const modSet = new Set();
        const catMap = {};

        chosen.forEach(function (s) {
          const meta = MODULE_META[s.moduleId] || { higherIsBetter: s.higherIsBetter !== false };
          directions.add(meta.higherIsBetter ? "higher" : "lower");
          modSet.add(s.moduleId || "unknown");

          const pr = cleanNums(s.preScores);
          const po = cleanNums(s.postScores);
          pr.forEach(function (v) { allPre.push(v); });
          po.forEach(function (v) { allPost.push(v); });

          if (s.genderCohort === "Boys") po.forEach(function (v) { boysPost.push(v); });
          if (s.genderCohort === "Girls") po.forEach(function (v) { girlsPost.push(v); });

          extractVerifiedPairs(s).forEach(function (p) {
            matchedPre.push(p.pre);
            matchedPost.push(p.post);
          });

          if (Array.isArray(s.categories)) {
            s.categories.forEach(function (c) {
              const lbl = c.label || c.en || c.key;
              if (!lbl) return;
              if (!catMap[lbl]) catMap[lbl] = { label: lbl, count: 0, color: "#2F766F" };
              catMap[lbl].count += Number(c.count || 0);
            });
          }
        });

        const mixedScale = directions.size > 1;
        document.getElementById("mixedScaleWarn").style.display = mixedScale ? "block" : "none";
        const higherIsBetter = !directions.has("lower");

        const preD = calcDesc(allPre);
        const postD = calcDesc(allPost);
        const shift = Number.isFinite(preD.mean) && Number.isFinite(postD.mean) ? postD.mean - preD.mean : NaN;

        document.getElementById("combReportTitle").textContent = "Combined Statistical Report (" + chosen.length + " Batch" + (chosen.length > 1 ? "es" : "") + ")";
        document.getElementById("combReportSubtitle").textContent = "Generated " + todayISO() + " • Verified matched pairs: " + matchedPre.length + " • Independent cohorts: Boys (" + boysPost.length + "), Girls (" + girlsPost.length + ")";

        // KPIs
        document.getElementById("combKpis").innerHTML =
          '<div class="stat-tile"><span class="lbl">Batches Analysed</span><span class="val">' + chosen.length + '</span><span class="sub">Pre n=' + preD.n + ' / Post n=' + postD.n + '</span></div>' +
          '<div class="stat-tile"><span class="lbl">Baseline Mean &plusmn; SD</span><span class="val">' + fmt(preD.mean, 2) + ' &plusmn; ' + fmt(preD.sd, 2) + '</span><span class="sub">Median ' + fmt(preD.median, 1) + ' (IQR ' + fmt(preD.iqr, 1) + ')</span></div>' +
          '<div class="stat-tile"><span class="lbl">Post-Session Mean &plusmn; SD</span><span class="val">' + fmt(postD.mean, 2) + ' &plusmn; ' + fmt(postD.sd, 2) + '</span><span class="sub">Median ' + fmt(postD.median, 1) + ' (IQR ' + fmt(postD.iqr, 1) + ')</span></div>' +
          '<div class="stat-tile"><span class="lbl">Group Mean Shift</span><span class="val">' + (Number.isFinite(shift) ? (shift > 0 ? "+" : "") + shift.toFixed(2) : "—") + '</span><span class="sub">' + (mixedScale ? "Mixed scales — filter by module" : (higherIsBetter ? "Higher post-score favourable" : "Lower post-score favourable")) + '</span></div>';

        // Charts
        document.getElementById("combBarChart").innerHTML = renderPrePostSVG(preD, postD, higherIsBetter);
        document.getElementById("combHistChart").innerHTML = renderHistogramSVG(allPre, allPost);

        const catItems = Object.values(catMap).filter(function (c) { return c.count > 0; }).sort(function (a, b) { return b.count - a.count; });
        const catWrap = document.getElementById("combCatChartWrap");
        if (modSet.size === 1 && catItems.length) {
          catWrap.style.display = "block";
          document.getElementById("combCatChart").innerHTML = renderHorizontalBarsSVG(catItems, "#2F766F");
        } else {
          catWrap.style.display = "none";
        }

        // Table 1: Descriptives
        document.getElementById("combDescTable").innerHTML =
          '<tr><td><strong>Pre-Session Baseline</strong></td><td>' + preD.n + '</td><td>' + fmt(preD.mean) + '</td><td>' + fmt(preD.sd) + '</td><td>' + fmt(preD.median, 1) + '</td><td>' + fmt(preD.iqr, 1) + ' (' + fmt(preD.q1, 1) + '–' + fmt(preD.q3, 1) + ')</td><td>' + fmt(preD.min, 0) + '–' + fmt(preD.max, 0) + '</td></tr>' +
          '<tr><td><strong>Post-Session Check-In</strong></td><td>' + postD.n + '</td><td>' + fmt(postD.mean) + '</td><td>' + fmt(postD.sd) + '</td><td>' + fmt(postD.median, 1) + '</td><td>' + fmt(postD.iqr, 1) + ' (' + fmt(postD.q1, 1) + '–' + fmt(postD.q3, 1) + ')</td><td>' + fmt(postD.min, 0) + '–' + fmt(postD.max, 0) + '</td></tr>';

        // Table 2: Honest Inferential Rules
        const infRows = [];
        if (matchedPre.length >= 10 && !mixedScale) {
          const pt = pairedT(matchedPre, matchedPost);
          const wx = wilcoxonSignedRank(matchedPre, matchedPost);
          infRows.push(
            '<tr><td><strong>Paired-Samples <i>t</i>-Test</strong></td><td>Verified anonymous codes (<i>n</i> = ' + pt.n + ')</td>' +
            '<td><i>t</i>(' + pt.df + ') = ' + fmt(pt.t, 2) + '</td><td><i>p</i> = ' + fmtP(pt.p) + '</td><td><i>d<sub>z</sub></i> = ' + fmt(pt.dz, 2) + '</td>' +
            '<td>' + (pt.p < 0.05 ? "Statistically notable immediate shift in matched ratings" : "No statistically significant shift at &alpha; = .05") + '</td></tr>'
          );
          if (wx) {
            infRows.push(
              '<tr><td><strong>Wilcoxon Signed-Rank</strong></td><td>Non-parametric check (<i>n</i><sub>nz</sub> = ' + wx.m + ')</td>' +
              '<td><i>W</i> = ' + fmt(wx.W, 1) + ', <i>Z</i> = ' + fmt(wx.Z, 2) + '</td><td><i>p</i> = ' + fmtP(wx.p) + '</td><td><i>r</i> = ' + fmt(wx.r, 2) + '</td>' +
              '<td>Ordinal-safe confirmation for 0–10 classroom check-ins</td></tr>'
            );
          }
        } else {
          infRows.push(
            '<tr><td><strong>Within-Batch Pre/Post Inference</strong></td><td>' + (mixedScale ? "Blocked (mixed scales)" : "Descriptive Only (" + matchedPre.length + " verified pairs; requires n &ge; 10)") + '</td>' +
            '<td>—</td><td>—</td><td>—</td>' +
            '<td>Unmatched anonymous classroom polls are reported descriptively to prevent invalid paired-test inflation.</td></tr>'
          );
        }

        if (boysPost.length >= 5 && girlsPost.length >= 5 && !mixedScale) {
          const wt = welchT(boysPost, girlsPost);
          infRows.push(
            '<tr><td><strong>Welch\'s Independent <i>t</i>-Test (Boys vs. Girls Post)</strong></td><td>Separate cohorts (Boys <i>n</i> = ' + wt.nA + ', Girls <i>n</i> = ' + wt.nB + ')</td>' +
            '<td><i>t</i>(' + fmt(wt.df, 1) + ') = ' + fmt(wt.t, 2) + '</td><td><i>p</i> = ' + fmtP(wt.p) + '</td><td><i>d</i> = ' + fmt(wt.d, 2) + '</td>' +
            '<td>Boys <i>M</i> = ' + fmt(wt.meanA, 2) + ' vs. Girls <i>M</i> = ' + fmt(wt.meanB, 2) + (wt.p < 0.05 ? " (notable cohort difference)" : " (comparable post-session ratings)") + '</td></tr>'
          );
        } else {
          infRows.push(
            '<tr><td><strong>Boys vs. Girls Cohort Comparison</strong></td><td>Requires &ge; 5 Boys &amp; &ge; 5 Girls post-ratings on matching scale</td>' +
            '<td>—</td><td>—</td><td>—</td><td>Select at least one Boys batch and one Girls batch from the same module to run Welch\'s <i>t</i>-test.</td></tr>'
          );
        }

        document.getElementById("combInfTable").innerHTML = infRows.join("");

        document.getElementById("combNarrativeBox").innerHTML =
          '<strong>Plain-Language Summary:</strong> Across <b>' + chosen.length + '</b> selected group session(s), baseline classroom ratings averaged <b>M = ' + fmt(preD.mean) + ' (SD = ' + fmt(preD.sd) + ', Median = ' + fmt(preD.median, 1) + ')</b> and post-session ratings averaged <b>M = ' + fmt(postD.mean) + ' (SD = ' + fmt(postD.sd) + ', Median = ' + fmt(postD.median, 1) + ')</b>. ' +
          (matchedPre.length >= 10 && !mixedScale
            ? 'Among <b>' + matchedPre.length + '</b> verified anonymous code pairs, paired analysis confirmed the direction of immediate classroom change. '
            : 'Because ratings were gathered as anonymous group pulses (or fewer than 10 matched code pairs), results are reported descriptively without claiming inferential clinical proof. ') +
          'These summaries reflect immediate Tier-1 classroom check-ins and should be paired with qualitative facilitator observations.';

        sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      // Single-Session Inspector Modal
      function openSessionInspector(id) {
        const s = getSessions().find(function (x) { return x.id === id; });
        if (!s) return;
        const meta = MODULE_META[s.moduleId] || { short: s.moduleName || "Module", higherIsBetter: s.higherIsBetter !== false };
        const preD = calcDesc(s.preScores), postD = calcDesc(s.postScores);
        const pairs = extractVerifiedPairs(s);

        document.getElementById("inspTitle").textContent = meta.short + " — " + (s.classGrade || "") + " (" + (s.genderCohort || "Mixed") + ")";
        let html =
          '<p style="margin-top:0;"><strong>School:</strong> ' + esc(s.school || "—") + ' &bull; <strong>Date:</strong> ' + esc(s.dateISO || "—") + ' &bull; <strong>Facilitator:</strong> ' + esc(s.facilitator || "School Counsellor") + '</p>' +
          '<div class="charts-grid" style="margin:12px 0;">' +
            '<div class="chart-box"><h3>Pre vs. Post Mean (&plusmn; 1 SD)</h3>' + renderPrePostSVG(preD, postD, meta.higherIsBetter) + '</div>' +
            '<div class="chart-box"><h3>0–10 Rating Distribution</h3>' + renderHistogramSVG(s.preScores, s.postScores) + '</div>' +
          '</div>' +
          '<p><strong>Data Mode:</strong> ' + (pairs.length >= 10 ? "Verified Matched Anonymous Codes (n = " + pairs.length + ")" : "Anonymous Group Pulse (Descriptive Only)") + '</p>';

        if (s.structured) {
          html += '<div class="ev-item"><strong>Structured Non-PII Log:</strong> Status: ' + esc(s.structured.status || "Completed") + ' | Engagement: ' + esc(s.structured.engagement || "—") + ' | Follow-Up Flag: ' + (s.structured.followUp ? "Yes" : "No") + ' | Referral Flag: ' + (s.structured.referral ? "Yes" : "No") + '</div>';
        }
        if (s.notes) {
          html += '<div class="ev-item"><strong>Device-Only Facilitator Reflection (Not Synced to Cloud):</strong> ' + esc(s.notes) + '</div>';
        }
        document.getElementById("inspectorBody").innerHTML = html;
        document.getElementById("sessionInspectorModal").classList.add("open");
      }

      // Demo Cohorts Loader (24 Verified Anonymous Code Pairs across Boys & Girls)
      function loadDemoSessions() {
        const d = todayISO();
        const boysPairs = [
          [7,3],[8,4],[6,3],[8,4],[7,3],[9,5],[6,2],[7,3],[8,4],[7,3],[6,3],[8,4]
        ].map(function (p, i) { return { code: "B" + String(101 + i), pre: p[0], post: p[1] }; });
        const girlsPairs = [
          [8,4],[7,3],[9,4],[7,3],[8,4],[6,2],[8,3],[9,4],[7,3],[8,3],[7,2],[8,4]
        ].map(function (p, i) { return { code: "G" + String(201 + i), pre: p[0], post: p[1] }; });

        saveSessionObj({
          id: "DEMO-BOYS-V5",
          moduleId: "01_stress_lab",
          moduleName: "01 — Stress Lab",
          higherIsBetter: false,
          statMode: "matched_codes",
          schoolType: "EMRS / Central Residential",
          school: "EMRS, Gangaraju Madugula (Demo)",
          classGrade: "Class 9",
          genderCohort: "Boys",
          facilitator: "B. Bhuvan",
          dateISO: d,
          preScores: boysPairs.map(function (p) { return p.pre; }),
          postScores: boysPairs.map(function (p) { return p.post; }),
          matchedPairs: boysPairs,
          categories: [{ label: "Head & Mind", count: 5 }, { label: "Neck & Shoulders", count: 3 }, { label: "Chest & Heart", count: 2 }, { label: "Stomach & Gut", count: 2 }],
          feedback: { safe: 11, skill: 10, more: 11 },
          structured: { status: "Completed", engagement: "High", followUp: false, referral: false }
        });

        saveSessionObj({
          id: "DEMO-GIRLS-V5",
          moduleId: "01_stress_lab",
          moduleName: "01 — Stress Lab",
          higherIsBetter: false,
          statMode: "matched_codes",
          schoolType: "EMRS / Central Residential",
          school: "EMRS, Gangaraju Madugula (Demo)",
          classGrade: "Class 9",
          genderCohort: "Girls",
          facilitator: "B. Bhuvan",
          dateISO: d,
          preScores: girlsPairs.map(function (p) { return p.pre; }),
          postScores: girlsPairs.map(function (p) { return p.post; }),
          matchedPairs: girlsPairs,
          categories: [{ label: "Head & Mind", count: 6 }, { label: "Stomach & Gut", count: 3 }, { label: "Chest & Heart", count: 2 }, { label: "Neck & Shoulders", count: 1 }],
          feedback: { safe: 12, skill: 11, more: 12 },
          structured: { status: "Completed", engagement: "High", followUp: true, referral: false }
        });

        selectedIds.add("DEMO-BOYS-V5");
        selectedIds.add("DEMO-GIRLS-V5");
        renderVaultTable();
        runCombinedAnalysis();
      }

      // -----------------------------------------------------------------------
      // 5. PANEL 2: ZERO-PII REFERRAL & FOLLOW-UP TRACKER + ACTIVE PII GUARD
      // -----------------------------------------------------------------------
      function validateZeroPII(codeStr) {
        const val = String(codeStr || "").trim();
        if (!val) return "Please enter a restricted school case code (e.g., MD-2026-001).";
        if (val.length < 3 || val.length > 20) return "Case code must be 3–20 characters (letters, numbers, hyphens, underscores).";
        if (!/^[A-Za-z0-9_-]+$/.test(val)) {
          return "Blocked by Zero-PII Guard: Spaces and special characters are disallowed so student names cannot be entered. Use a code like MB-2026-001.";
        }
        if (/\d{10,12}/.test(val)) {
          return "Blocked by Zero-PII Guard: Long digit sequences (phone or ID numbers) cannot be stored in this tracker.";
        }
        if (/^[A-Za-z]{5,}$/.test(val)) {
          return "Blocked by Zero-PII Guard: Pure alphabetic words look like a person's name. Include a prefix and digits (e.g., MD-2026-001).";
        }
        return null;
      }

      function nextSuggestedRefCode() {
        const list = getReferrals();
        const year = new Date().getFullYear();
        let maxN = 0;
        list.forEach(function (r) {
          const m = String(r.code || "").match(/(\d+)$/);
          if (m) maxN = Math.max(maxN, parseInt(m[1], 10));
        });
        return "MD-" + year + "-" + String(maxN + 1).padStart(3, "0");
      }

      function getFollowUpState(ref) {
        if (ref.status === "Closed") return { state: "closed", label: "Closed", chip: "chip-neutral", sortKey: 9999 };
        if (!ref.followUpDate) return { state: "unscheduled", label: "Not Scheduled", chip: "chip-neutral", sortKey: 5000 };
        const diff = daysDiff(todayISO(), ref.followUpDate);
        if (diff < 0) return { state: "overdue", label: "Overdue (" + Math.abs(diff) + "d)", chip: "chip-urgent", sortKey: diff };
        if (diff === 0) return { state: "today", label: "Due Today", chip: "chip-coral", sortKey: 0 };
        if (diff <= 7) return { state: "soon", label: "In " + diff + "d (" + ref.followUpDate + ")", chip: "chip-amber", sortKey: diff };
        return { state: "upcoming", label: ref.followUpDate, chip: "chip-teal", sortKey: diff };
      }

      function renderReferralsTable() {
        const list = getReferrals();
        const today = todayISO();

        let pending = 0, overdue = 0, soon = 0, closed = 0, external = 0, activeCount = 0;
        list.forEach(function (r) {
          const fu = getFollowUpState(r);
          if (r.status === "Received" || r.status === "Reviewed") pending++;
          if (r.status === "Closed") closed++;
          else activeCount++;
          if (r.status === "External Referral") external++;
          if (fu.state === "overdue") overdue++;
          if (fu.state === "today" || fu.state === "soon") soon++;
        });

        document.getElementById("refKpiPending").textContent = String(pending);
        document.getElementById("refKpiOverdue").textContent = String(overdue);
        document.getElementById("refKpiSoon").textContent = String(soon);
        document.getElementById("refKpiClosed").textContent = String(closed);
        document.getElementById("refKpiExternalSub").textContent = external + " specialist escalation" + (external === 1 ? "" : "s");

        document.getElementById("heroActiveReferrals").textContent = String(activeCount);
        document.getElementById("heroOverdueCount").textContent = String(overdue);
        document.getElementById("heroOverdueBox").classList.toggle("alert-box", overdue > 0);

        const tabPill = document.getElementById("tabReferralsCount");
        tabPill.textContent = overdue > 0 ? (activeCount + " (" + overdue + " due)") : String(activeCount);
        tabPill.classList.toggle("overdue-pill", overdue > 0);

        const hasDemo = list.some(function (r) { return r.isDemo; });
        document.getElementById("clearDemoRefBtn").style.display = hasDemo ? "inline-flex" : "none";

        // Filters
        const fStatus = document.getElementById("refFilterStatus").value;
        const fPrio = document.getElementById("refFilterPriority").value;
        const fCat = document.getElementById("refFilterCategory").value;
        const fQuery = document.getElementById("refSearchCode").value.trim().toUpperCase();

        const filtered = list.filter(function (r) {
          const fu = getFollowUpState(r);
          if (fStatus === "open" && r.status === "Closed") return false;
          if (fStatus === "overdue" && fu.state !== "overdue") return false;
          if (fStatus !== "all" && fStatus !== "open" && fStatus !== "overdue" && r.status !== fStatus) return false;
          if (fPrio !== "all" && r.priority !== fPrio) return false;
          if (fCat !== "all" && r.category !== fCat) return false;
          if (fQuery && String(r.code || "").toUpperCase().indexOf(fQuery) === -1) return false;
          return true;
        }).sort(function (a, b) {
          return getFollowUpState(a).sortKey - getFollowUpState(b).sortKey;
        });

        const tbody = document.getElementById("referralTableBody");
        if (!filtered.length) {
          tbody.innerHTML = '<tr><td colspan="9"><div class="empty-state"><strong>No coded referrals match the current filter</strong>Add a Zero-PII coded entry above or click <b>Load Synthetic Demo</b> to preview overdue follow-up alerts.</div></td></tr>';
          renderOverview();
          return;
        }

        tbody.innerHTML = filtered.map(function (r) {
          const fu = getFollowUpState(r);
          const prioChip = r.priority === "Urgent" ? "chip-urgent" : (r.priority === "Prompt" ? "chip-coral" : "chip-neutral");
          const statChip = r.status === "Closed" ? "chip-neutral" : (r.status === "External Referral" ? "chip-indigo" : "chip-teal");
          const demoBadge = r.isDemo ? ' <span class="chip chip-amber">Synthetic</span>' : "";

          return '<tr>' +
            '<td style="white-space:nowrap;"><strong>' + esc(r.code) + '</strong>' + demoBadge + '</td>' +
            '<td style="white-space:nowrap;">' + esc(r.dateReceived || today) + '</td>' +
            '<td><strong>' + esc(r.classGrade) + '</strong> (' + esc(r.cohort || "—") + ')<br><span style="font-size:0.75rem; color:var(--mb-ink-muted);">Source: ' + esc(r.source) + '</span></td>' +
            '<td><strong>' + esc(r.category) + '</strong><br><span style="font-size:0.75rem; color:var(--mb-ink-muted);">' + esc(r.approach) + ' &bull; ' + esc(r.nextAction) + '</span></td>' +
            '<td><span class="chip ' + prioChip + '">' + esc(r.priority) + '</span></td>' +
            '<td><span class="chip ' + statChip + '">' + esc(r.status) + '</span></td>' +
            '<td><span class="chip ' + fu.chip + '">' + esc(fu.label) + '</span></td>' +
            '<td style="white-space:nowrap;"><strong>' + Number(r.sessionsCompleted || 0) + '</strong> <button type="button" class="mini-btn no-print" data-inc-ref="' + esc(r.id) + '" title="Log 1 completed check-in">+1</button></td>' +
            '<td class="no-print"><div class="row-actions">' +
              '<button type="button" class="mini-btn" data-edit-ref="' + esc(r.id) + '">Edit</button>' +
              '<button type="button" class="mini-btn del" data-del-ref="' + esc(r.id) + '">Delete</button>' +
            '</div></td>' +
          '</tr>';
        }).join("");

        tbody.querySelectorAll("[data-inc-ref]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const arr = getReferrals();
            const rec = arr.find(function (x) { return x.id === btn.dataset.incRef; });
            if (!rec) return;
            rec.sessionsCompleted = Number(rec.sessionsCompleted || 0) + 1;
            if (rec.status === "Received" || rec.status === "Reviewed" || rec.status === "Scheduled") rec.status = "Ongoing";
            rec.updatedAt = new Date().toISOString();
            saveReferrals(arr);
            renderReferralsTable();
          });
        });

        tbody.querySelectorAll("[data-edit-ref]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const rec = getReferrals().find(function (x) { return x.id === btn.dataset.editRef; });
            if (!rec) return;
            document.getElementById("refEditId").value = rec.id;
            document.getElementById("refCode").value = rec.code;
            document.getElementById("refDate").value = rec.dateReceived || todayISO();
            document.getElementById("refSource").value = rec.source || "Teacher";
            document.getElementById("refClass").value = rec.classGrade || "Class 9";
            document.getElementById("refCohort").value = rec.cohort || "Boys";
            document.getElementById("refCategory").value = rec.category || "Academic & Study";
            document.getElementById("refPriority").value = rec.priority || "Routine";
            document.getElementById("refStatus").value = rec.status || "Received";
            document.getElementById("refFollowUp").value = rec.followUpDate || "";
            document.getElementById("refApproach").value = rec.approach || "Initial Intake Pending";
            document.getElementById("refNextAction").value = rec.nextAction || "Schedule initial private check-in";
            document.getElementById("refSessions").value = Number(rec.sessionsCompleted || 0);
            document.getElementById("refFormHeading").textContent = "Edit Coded Entry (" + rec.code + ")";
            document.getElementById("refSaveBtn").textContent = "Update Entry";
            document.getElementById("refCancelEditBtn").style.display = "inline-flex";
            toggleSafeguardWarning();
            document.getElementById("referralForm").scrollIntoView({ behavior: "smooth", block: "center" });
          });
        });

        tbody.querySelectorAll("[data-del-ref]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (!confirm("Delete this coded referral entry from this browser?")) return;
            saveReferrals(getReferrals().filter(function (x) { return x.id !== btn.dataset.delRef; }));
            renderReferralsTable();
          });
        });

        renderOverview();
      }

      function resetRefForm() {
        document.getElementById("refEditId").value = "";
        document.getElementById("refCode").value = nextSuggestedRefCode();
        document.getElementById("refDate").value = todayISO();
        document.getElementById("refFollowUp").value = addDaysISO(todayISO(), 7);
        document.getElementById("refSessions").value = "0";
        document.getElementById("refStatus").value = "Received";
        document.getElementById("refPriority").value = "Routine";
        document.getElementById("refFormHeading").textContent = "Log Coded Referral / Follow-Up Entry";
        document.getElementById("refSaveBtn").textContent = "Save Entry";
        document.getElementById("refCancelEditBtn").style.display = "none";
        document.getElementById("piiGuardMsg").classList.remove("visible");
        toggleSafeguardWarning();
      }

      function toggleSafeguardWarning() {
        const isSg = document.getElementById("refCategory").value.indexOf("Safeguarding") === 0;
        document.getElementById("safeguardCategoryAlert").style.display = isSg ? "block" : "none";
      }

      function loadDemoReferrals() {
        const t = todayISO();
        const samples = [
          {
            id: "DEMO-REF-01",
            isDemo: true,
            code: "MB-2026-001",
            dateReceived: addDaysISO(t, -12),
            source: "Teacher",
            classGrade: "Class 10",
            cohort: "Boys",
            category: "Academic & Study",
            priority: "Prompt",
            status: "Ongoing",
            followUpDate: addDaysISO(t, -2),
            approach: "Study & Routine Planning",
            nextAction: "Review study/sleep routine at follow-up",
            sessionsCompleted: 2
          },
          {
            id: "DEMO-REF-02",
            isDemo: true,
            code: "MB-2026-002",
            dateReceived: addDaysISO(t, -5),
            source: "Hostel Warden",
            classGrade: "Class 6",
            cohort: "Girls",
            category: "Hostel Adjustment",
            priority: "Routine",
            status: "Scheduled",
            followUpDate: addDaysISO(t, 2),
            approach: "Person-Centred Listening",
            nextAction: "Schedule initial private check-in",
            sessionsCompleted: 1
          },
          {
            id: "DEMO-REF-03",
            isDemo: true,
            code: "MB-2026-003",
            dateReceived: addDaysISO(t, -1),
            source: "Self",
            classGrade: "Class 11",
            cohort: "Girls",
            category: "Career & Stream",
            priority: "Routine",
            status: "Received",
            followUpDate: addDaysISO(t, 5),
            approach: "Career Exploration",
            nextAction: "Invite to Tier-1 group lab",
            sessionsCompleted: 0
          },
          {
            id: "DEMO-REF-04",
            isDemo: true,
            code: "MB-2026-004",
            dateReceived: addDaysISO(t, -20),
            source: "Parent",
            classGrade: "Class 9",
            cohort: "Boys",
            category: "Emotional Wellbeing",
            priority: "Urgent",
            status: "External Referral",
            followUpDate: addDaysISO(t, 10),
            approach: "External Specialist Escalation",
            nextAction: "External mental health / Tele-MANAS referral",
            sessionsCompleted: 3
          }
        ];
        const existing = getReferrals().filter(function (r) { return !r.isDemo; });
        saveReferrals(samples.concat(existing));
        renderReferralsTable();
        resetRefForm();
      }

      // -----------------------------------------------------------------------
      // 6. PANEL 3: PRINCIPAL-SAFE SCHOOL WELLBEING OVERVIEW
      // -----------------------------------------------------------------------
      function renderOverview() {
        const sessions = getSessions();
        const refs = getReferrals();

        const totalCheckins = sessions.reduce(function (s, x) { return s + Math.max((x.preScores || []).length, (x.postScores || []).length); }, 0);
        const modCounts = {};
        sessions.forEach(function (s) {
          const m = MODULE_META[s.moduleId] ? MODULE_META[s.moduleId].short : (s.moduleName || "Other");
          modCounts[m] = (modCounts[m] || 0) + 1;
        });

        const refCats = {};
        let closedRefs = 0, extRefs = 0, pendingRefs = 0, overdueRefs = 0, totalOneOnOne = 0;
        refs.forEach(function (r) {
          refCats[r.category] = (refCats[r.category] || 0) + 1;
          if (r.status === "Closed") closedRefs++;
          if (r.status === "External Referral") extRefs++;
          if (r.status === "Received" || r.status === "Reviewed") pendingRefs++;
          if (getFollowUpState(r).state === "overdue") overdueRefs++;
          totalOneOnOne += Number(r.sessionsCompleted || 0);
        });

        const uniqueModules = Object.keys(modCounts).length;
        const followUpRate = refs.length ? Math.round(((refs.length - overdueRefs) / refs.length) * 100) : 100;

        document.getElementById("overviewKpis").innerHTML =
          '<div class="stat-tile"><span class="lbl">Group Sessions Delivered</span><span class="val">' + sessions.length + '</span><span class="sub">' + uniqueModules + ' of 9 modules active</span></div>' +
          '<div class="stat-tile"><span class="lbl">Total Group Participations</span><span class="val">' + totalCheckins + '</span><span class="sub">Anonymous Tier-1 check-ins</span></div>' +
          '<div class="stat-tile"><span class="lbl">Coded Support Referrals</span><span class="val">' + refs.length + '</span><span class="sub">' + totalOneOnOne + ' documented check-ins</span></div>' +
          '<div class="stat-tile"><span class="lbl">On-Time Follow-Up Rate</span><span class="val">' + followUpRate + '%</span><span class="sub">' + overdueRefs + ' currently overdue</span></div>';

        const modItems = Object.keys(modCounts).map(function (k) { return { label: k, count: modCounts[k], color: "#174B50" }; }).sort(function (a, b) { return b.count - a.count; });
        const refItems = Object.keys(refCats).map(function (k) { return { label: k, count: refCats[k], color: "#2F766F" }; }).sort(function (a, b) { return b.count - a.count; });

        document.getElementById("ovModuleChart").innerHTML = renderHorizontalBarsSVG(modItems, "#174B50");
        document.getElementById("ovRefCatChart").innerHTML = renderHorizontalBarsSVG(refItems, "#2F766F");

        const topConcern = refItems.length ? refItems[0].label + " (" + refItems[0].count + ")" : "No referrals logged yet";
        document.getElementById("overviewIndicatorsBody").innerHTML =
          '<tr><td><strong>Tier-1 Group Psychoeducation Reach</strong></td><td>' + sessions.length + ' batches (' + totalCheckins + ' check-ins across ' + uniqueModules + ' modules)</td><td>Shows universal preventive coverage across grades and hostel batches.</td></tr>' +
          '<tr><td><strong>Individual Support Demand</strong></td><td>' + refs.length + ' coded referrals (' + pendingRefs + ' awaiting intake)</td><td>Helps school leadership gauge counselling workload and scheduling needs.</td></tr>' +
          '<tr><td><strong>Leading Support Theme</strong></td><td>' + esc(topConcern) + '</td><td>Guides which Tier-1 classroom module or staff briefing to schedule next.</td></tr>' +
          '<tr><td><strong>Continuity of Care</strong></td><td>' + followUpRate + '% on-schedule (' + closedRefs + ' closed, ' + overdueRefs + ' overdue)</td><td>Ensures no referred student falls through the cracks between exams or breaks.</td></tr>' +
          '<tr><td><strong>Specialist Escalations</strong></td><td>' + extRefs + ' external referral(s)</td><td>Tracks coordination with Tele-MANAS (14416), medical officers, or district services.</td></tr>';
      }

      // -----------------------------------------------------------------------
      // 7. IMPORT / EXPORT UTILITIES (JSON & CSV)
      // -----------------------------------------------------------------------
      function downloadFile(content, filename, mime) {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      }

      function parseSimpleCSV(text) {
        const lines = text.replace(/\r/g, "").split("\n").filter(function (l) { return l.trim().length > 0; });
        if (lines.length < 2) return [];
        const headers = lines[0].split(",").map(function (h) { return h.trim().replace(/^"|"$/g, ""); });
        return lines.slice(1).map(function (line) {
          const cols = line.split(",").map(function (c) { return c.trim().replace(/^"|"$/g, ""); });
          const obj = {};
          headers.forEach(function (h, i) { obj[h] = cols[i] !== undefined ? cols[i] : ""; });
          return obj;
        });
      }

      // -----------------------------------------------------------------------
      // 8. EVENT WIRING
      // -----------------------------------------------------------------------
      // Tabs
      document.querySelectorAll(".ws-tab-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const target = btn.dataset.tab;
          document.querySelectorAll(".ws-tab-btn").forEach(function (b) {
            const act = b.dataset.tab === target;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", act ? "true" : "false");
          });
          document.querySelectorAll(".ws-panel").forEach(function (p) {
            p.classList.toggle("active", p.id === "panel-" + target);
          });
          if (target === "overview") renderOverview();
        });
      });

      // Language fallback hook for v4.1 engine
      window.toggleLanguage = function () {
        localLang = localLang === "en" ? "te" : "en";
        document.querySelectorAll("[data-en][data-te]").forEach(function (el) {
          el.textContent = el.getAttribute("data-" + localLang);
        });
        const btn = document.getElementById("langBtn");
        if (btn) btn.textContent = localLang === "en" ? "EN / తెలుగు" : "తెలుగు / EN";
      };

      // Fullscreen & Print
      document.getElementById("fullscreenBtn").addEventListener("click", function () {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(function () {});
        } else {
          document.exitFullscreen && document.exitFullscreen().catch(function () {});
        }
      });
      document.getElementById("topPrintBtn").addEventListener("click", function () { window.print(); });

      // Guarded fallbacks for Security Strip buttons (prevents double firing when module-patches-v4.js binds them)
      document.getElementById("mbDashPinBtn").addEventListener("click", function () {
        if (window.MindBridgeModulePatches) return;
        if (window.MindBridgeEngine && window.MindBridgeEngine.openPinModal) window.MindBridgeEngine.openPinModal("settings");
      });
      document.getElementById("mbDashCurtainBtn").addEventListener("click", function () {
        if (window.MindBridgeModulePatches) return;
        if (window.MindBridgeEngine && window.MindBridgeEngine.togglePrivacyCurtain) window.MindBridgeEngine.togglePrivacyCurtain();
      });
      document.getElementById("mbDashWipeBtn").addEventListener("click", function () {
        if (window.MindBridgeModulePatches) return;
        if (!confirm("Clear ALL local group session records from this browser?")) return;
        localStorage.removeItem(SESSION_KEY);
        selectedIds.clear();
        renderVaultTable();
      });

      // Session Filters & Selection
      ["filterModule", "filterCohort", "filterClass"].forEach(function (id) {
        document.getElementById(id).addEventListener("change", renderVaultTable);
      });
      document.getElementById("masterSelectChk").addEventListener("change", function (e) {
        getFilteredSessions().forEach(function (s) {
          if (e.target.checked) selectedIds.add(s.id); else selectedIds.delete(s.id);
        });
        renderVaultTable();
      });
      document.getElementById("selectAllVisibleBtn").addEventListener("click", function () {
        getFilteredSessions().forEach(function (s) { selectedIds.add(s.id); });
        renderVaultTable();
      });
      document.getElementById("clearSelectionBtn").addEventListener("click", function () {
        selectedIds.clear();
        document.getElementById("masterSelectChk").checked = false;
        renderVaultTable();
      });
      document.getElementById("runCombinedBtn").addEventListener("click", runCombinedAnalysis);
      document.getElementById("loadDemoSessionsBtn").addEventListener("click", loadDemoSessions);
      document.getElementById("clearDemoSessionsBtn").addEventListener("click", function () {
        getSessions().filter(function (s) { return String(s.id || "").indexOf("DEMO-") === 0; }).forEach(function (s) { deleteSessionById(s.id); });
        document.getElementById("combinedReportSection").style.display = "none";
        renderVaultTable();
      });

      // Vault JSON Export / Restore / CSV Import
      document.getElementById("exportJsonBtn").addEventListener("click", function () {
        if (window.MindBridgeEngine && typeof window.MindBridgeEngine.exportVaultJSON === "function") {
          window.MindBridgeEngine.exportVaultJSON();
        } else {
          downloadFile(JSON.stringify({ platform: "ManoDhriti", version: "5.6", exportedAt: new Date().toISOString(), sessions: getSessions() }, null, 2), "ManoDhriti_Session_Vault_" + todayISO() + ".json", "application/json");
        }
      });
      document.getElementById("restoreJsonTrigger").addEventListener("click", function () { document.getElementById("restoreJsonInput").click(); });
      document.getElementById("restoreJsonInput").addEventListener("change", function (e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            if (window.MindBridgeEngine && typeof window.MindBridgeEngine.importVaultJSON === "function") {
              window.MindBridgeEngine.importVaultJSON(reader.result);
            } else {
              const parsed = JSON.parse(reader.result);
              const incoming = Array.isArray(parsed) ? parsed : (parsed.sessions || []);
              incoming.forEach(function (s) { saveSessionObj(s); });
            }
            alert("Session backup merged successfully.");
            renderVaultTable();
          } catch (err) {
            alert("Could not import JSON backup: " + err.message);
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });

      document.getElementById("importCsvTrigger").addEventListener("click", function () { document.getElementById("importCsvInput").click(); });
      document.getElementById("importCsvInput").addEventListener("change", function (e) {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        let done = 0, imported = 0;
        files.forEach(function (file) {
          const reader = new FileReader();
          reader.onload = function () {
            const rows = parseSimpleCSV(reader.result);
            if (rows.length) {
              const r0 = rows[0];
              const pre = [], post = [];
              rows.forEach(function (r) {
                const pv = r.pre_score !== undefined ? r.pre_score : r.Pre_Score;
                const qv = r.post_score !== undefined ? r.post_score : r.Post_Score;
                if (pv !== "" && pv !== undefined && Number.isFinite(Number(pv))) pre.push(Number(pv));
                if (qv !== "" && qv !== undefined && Number.isFinite(Number(qv))) post.push(Number(qv));
              });
              if (pre.length || post.length) {
                const modId = r0.module_id || r0.moduleId || "01_stress_lab";
                const meta = MODULE_META[modId] || { short: modId, higherIsBetter: modId !== "01_stress_lab" };
                const res = saveSessionObj({
                  moduleId: modId,
                  moduleName: r0.module_name || meta.short,
                  higherIsBetter: meta.higherIsBetter,
                  school: r0.school || "Imported School Batch",
                  classGrade: r0.class_grade || "Class 9",
                  genderCohort: r0.gender_cohort || "Mixed",
                  dateISO: r0.session_date || todayISO(),
                  preScores: pre,
                  postScores: post
                });
                if (res && res.id) selectedIds.add(res.id);
                imported++;
              }
            }
            done++;
            if (done === files.length) {
              alert("Imported " + imported + " CSV file(s) into Session Records.");
              renderVaultTable();
            }
          };
          reader.readAsText(file);
        });
        e.target.value = "";
      });

      document.getElementById("exportCombinedCsvBtn").addEventListener("click", function () {
        const chosen = getSessions().filter(function (s) { return selectedIds.has(s.id); });
        if (!chosen.length) return;
        const lines = ["session_id,date,module_id,school,class_grade,gender_cohort,pre_n,pre_mean,pre_sd,post_n,post_mean,post_sd,verified_pairs"];
        chosen.forEach(function (s) {
          const pr = calcDesc(s.preScores), po = calcDesc(s.postScores);
          lines.push([
            s.id, s.dateISO || "", s.moduleId || "", '"' + String(s.school || "").replace(/"/g, '""') + '"',
            s.classGrade || "", s.genderCohort || "", pr.n, fmt(pr.mean), fmt(pr.sd), po.n, fmt(po.mean), fmt(po.sd), extractVerifiedPairs(s).length
          ].join(","));
        });
        downloadFile(lines.join("\n"), "ManoDhriti_Combined_Summary_" + todayISO() + ".csv", "text/csv");
      });

      // Referral Form & Controls
      document.getElementById("refCategory").addEventListener("change", toggleSafeguardWarning);
      document.getElementById("refCancelEditBtn").addEventListener("click", resetRefForm);
      document.getElementById("referralForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const code = document.getElementById("refCode").value.trim().toUpperCase();
        const err = validateZeroPII(code);
        const msg = document.getElementById("piiGuardMsg");
        if (err) {
          msg.textContent = err;
          msg.classList.add("visible");
          document.getElementById("refCode").focus();
          return;
        }
        msg.classList.remove("visible");

        const editId = document.getElementById("refEditId").value;
        const status = document.getElementById("refStatus").value;
        const entry = {
          id: editId || ("REF-" + Date.now() + "-" + Math.floor(Math.random() * 999)),
          isDemo: false,
          code: code,
          dateReceived: document.getElementById("refDate").value || todayISO(),
          source: document.getElementById("refSource").value,
          classGrade: document.getElementById("refClass").value,
          cohort: document.getElementById("refCohort").value,
          category: document.getElementById("refCategory").value,
          priority: document.getElementById("refPriority").value,
          status: status,
          followUpDate: status === "Closed" ? "" : document.getElementById("refFollowUp").value,
          approach: document.getElementById("refApproach").value,
          nextAction: document.getElementById("refNextAction").value,
          sessionsCompleted: Math.max(0, parseInt(document.getElementById("refSessions").value || "0", 10)),
          updatedAt: new Date().toISOString()
        };

        const list = getReferrals();
        const idx = list.findIndex(function (x) { return x.id === entry.id; });
        if (idx >= 0) list[idx] = entry; else list.unshift(entry);
        saveReferrals(list);
        renderReferralsTable();
        resetRefForm();
      });

      ["refFilterStatus", "refFilterPriority", "refFilterCategory"].forEach(function (id) {
        document.getElementById(id).addEventListener("change", renderReferralsTable);
      });
      document.getElementById("refSearchCode").addEventListener("input", renderReferralsTable);
      document.getElementById("loadDemoRefBtn").addEventListener("click", loadDemoReferrals);
      document.getElementById("clearDemoRefBtn").addEventListener("click", function () {
        saveReferrals(getReferrals().filter(function (r) { return !r.isDemo; }));
        renderReferralsTable();
      });
      document.getElementById("wipeRefBtn").addEventListener("click", function () {
        if (!confirm("Wipe ALL local coded referral entries from this browser? Export a backup first if needed.")) return;
        localStorage.removeItem(REFERRAL_KEY);
        renderReferralsTable();
        resetRefForm();
      });

      document.getElementById("exportRefJsonBtn").addEventListener("click", function () {
        downloadFile(JSON.stringify({ platform: "ManoDhriti Zero-PII Referral Tracker", version: "5.6", exportedAt: new Date().toISOString(), referrals: getReferrals() }, null, 2), "ManoDhriti_Coded_Referrals_" + todayISO() + ".json", "application/json");
      });
      document.getElementById("restoreRefJsonTrigger").addEventListener("click", function () { document.getElementById("restoreRefJsonInput").click(); });
      document.getElementById("restoreRefJsonInput").addEventListener("change", function (e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const parsed = JSON.parse(reader.result);
            const incoming = Array.isArray(parsed) ? parsed : (parsed.referrals || []);
            const current = getReferrals();
            const map = {};
            current.forEach(function (r) { map[r.id] = r; });
            incoming.forEach(function (r) { if (r && r.code && !validateZeroPII(r.code)) map[r.id || r.code] = r; });
            saveReferrals(Object.values(map));
            alert("Coded referral backup merged successfully.");
            renderReferralsTable();
          } catch (err) {
            alert("Could not import referral backup: " + err.message);
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });
      document.getElementById("exportRefCsvBtn").addEventListener("click", function () {
        const rows = getReferrals();
        const lines = ["case_code,date_received,source,class_grade,cohort,category,priority,status,follow_up_date,sessions_completed,approach,action_tag"];
        rows.forEach(function (r) {
          lines.push([
            r.code, r.dateReceived, r.source, r.classGrade, r.cohort,
            '"' + String(r.category || "").replace(/"/g, '""') + '"',
            r.priority, r.status, r.followUpDate || "", r.sessionsCompleted || 0,
            '"' + String(r.approach || "").replace(/"/g, '""') + '"',
            '"' + String(r.nextAction || "").replace(/"/g, '""') + '"'
          ].join(","));
        });
        downloadFile(lines.join("\n"), "ManoDhriti_Coded_Referrals_" + todayISO() + ".csv", "text/csv");
      });

      // Inspector Modal Close
      document.getElementById("closeInspectorBtn").addEventListener("click", function () {
        document.getElementById("sessionInspectorModal").classList.remove("open");
      });
      document.getElementById("sessionInspectorModal").addEventListener("click", function (e) {
        if (e.target === e.currentTarget) e.currentTarget.classList.remove("open");
      });

      // Expose exact global hooks required by mindbridge-engine.js & cloud-sync.js
      window.renderVaultTable = renderVaultTable;
      window.runCombinedAnalysis = runCombinedAnalysis;

      // Deep-link hash routing (#referrals or #overview)
      function activateTabByName(name) {
        const btn = document.querySelector('.ws-tab-btn[data-tab="' + name + '"]');
        if (btn) btn.click();
      }
      if (window.location.hash === "#referrals") activateTabByName("referrals");
      else if (window.location.hash === "#overview") activateTabByName("overview");
      window.addEventListener("hashchange", function () {
        if (window.location.hash === "#referrals") activateTabByName("referrals");
        else if (window.location.hash === "#overview") activateTabByName("overview");
        else if (window.location.hash === "#sessions") activateTabByName("sessions");
      });

      // Boot workspace
      resetRefForm();
      renderVaultTable();
      renderReferralsTable();
    })();
