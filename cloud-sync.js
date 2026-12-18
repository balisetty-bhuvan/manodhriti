/**
 * ManoDhriti — Smart Hybrid Login Gate, Cloud Sync & Author Usage Panel (v5.7)
 * Author: B. Bhuvan (School Counsellor, M.Sc. Psychology, DCGC — NCERT)
 *
 * ARCHITECTURE (Option B — Smart Hybrid Gate):
 *  - Homepage (index.html) stays open for principals, NCERT reviewers, and visitors.
 *  - Opening any tool (Modules 01-09, FocusLab Pro, Safeguarding Guide, Printable Forms,
 *    or Counsellor Workspace) requires a free Email/Password sign-in.
 *  - Offline Classroom Safety: Once signed in at least once on a device, an offline Wi-Fi drop
 *    never locks out the facilitator (cleared immediately on "Sign Out & Clear Smartboard").
 *  - Private Author Usage Dashboard: Exclusively visible & Firestore-authorised for
 *    bhuvanakash36@gmail.com — displays registered users, schools, roles, last active time,
 *    most-used tools, login counts, and 1-click CSV export.
 *  - Zero Student PII: Only aggregate group session metrics sync under users/{uid}/sessions;
 *    device-only facilitator notes are stripped before cloud upload and kept local-only.
 */
(function (global) {
  "use strict";

  const ADMIN_EMAIL = "bhuvanakash36@gmail.com";

  // Embedded ManoDhriti Firebase Web App Config
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCNTthHjqpRU-CqsoACTMmroo8aPI8Xhzc",
    authDomain: "mindbridge-counselling-lab.firebaseapp.com",
    projectId: "mindbridge-counselling-lab",
    storageBucket: "mindbridge-counselling-lab.firebasestorage.app",
    messagingSenderId: "992583779873",
    appId: "1:992583779873:web:f536840850a0e01acb0560",
    measurementId: "G-8NNVN0P4QD"
  };

  const FB_SDK_VER = "10.13.2";
  const FB_BASE = `https://www.gstatic.com/firebasejs/${FB_SDK_VER}`;
  const PENDING_DEL_KEY = "mindbridge_cloud_pending_deletes_v3";
  const LAST_SYNC_KEY = "mindbridge_cloud_last_sync_v3";
  const SMARTBOARD_PREF_KEY = "mindbridge_shared_smartboard_mode_v3";
  const OFFLINE_PASS_KEY = "mindbridge_auth_offline_pass_v5";
  const SESSION_COUNTED_KEY = "mindbridge_login_counted_v5";

  let sdkLoaded = false;
  let sdkLoadingPromise = null;
  let fbApp = null;
  let fbAuth = null;
  let fbDb = null;
  let currentUser = null;
  let authResolved = false;
  let isSyncing = false;
  let authTab = "signin"; // "signin" | "signup"
  let pendingRedirectUrl = null;
  let pendingToolLabel = "";
  let cachedProfiles = [];

  // ---------------------------------------------------------------------------
  // 0. PAGE DETECTION & HELPERS
  // ---------------------------------------------------------------------------
  function getPageInfo() {
    const path = ((global.location && global.location.pathname) || "").replace(/\\/g, "/").toLowerCase();
    const isSubdir = path.includes("/worksheets/");
    const prefix = isSubdir ? "../" : "";
    let file = path.split("/").pop() || "index.html";
    if (!file || !file.includes(".")) file = "index.html";

    const isHomepage = file === "index.html";
    const labels = {
      "index.html": "Homepage",
      "dashboard.html": "Counsellor Workspace",
      "focus-lab.html": "FocusLab Pro (6 Games)",
      "safeguarding-guide.html": "Safeguarding & Crisis Guide",
      "observation-tools.html": "Observation & Printable Forms",
      "01_stress_lab.html": "Module 01: Stress Lab",
      "02_pocso_shield.html": "Module 02: POCSO Shield",
      "03_hostel_resilience.html": "Module 03: Hostel Adjustment",
      "04_focus_boundaries_trust.html": "Module 04: Focus & Boundaries",
      "05_peer_pressure_refusal.html": "Module 05: Peer Pressure Refusal",
      "06_digital_wellbeing.html": "Module 06: Digital Wellbeing",
      "07_exam_readiness_memory.html": "Module 07: Exam Readiness",
      "08_strengths_career_exploration.html": "Module 08: Strengths & Career",
      "09_antibullying_upstander.html": "Module 09: Anti-Bullying"
    };
    return {
      file,
      prefix,
      isHomepage,
      isProtected: !isHomepage,
      toolLabel: labels[file] || file
    };
  }

  function isAdmin(user) {
    const u = user || currentUser;
    return !!(u && u.email && String(u.email).trim().toLowerCase() === ADMIN_EMAIL);
  }

  function isConfigured() {
    return !!(
      FIREBASE_CONFIG &&
      FIREBASE_CONFIG.apiKey &&
      !String(FIREBASE_CONFIG.apiKey).startsWith("PASTE_") &&
      FIREBASE_CONFIG.projectId &&
      !String(FIREBASE_CONFIG.projectId).startsWith("PASTE_")
    );
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getOfflinePass() {
    try {
      const raw = localStorage.getItem(OFFLINE_PASS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function setOfflinePass(user) {
    try {
      if (!user) { localStorage.removeItem(OFFLINE_PASS_KEY); return; }
      localStorage.setItem(OFFLINE_PASS_KEY, JSON.stringify({
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || "",
        savedAt: new Date().toISOString()
      }));
    } catch (e) {}
  }

  function getPendingDeletes() {
    try {
      const raw = localStorage.getItem(PENDING_DEL_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function setPendingDeletes(arr) {
    try { localStorage.setItem(PENDING_DEL_KEY, JSON.stringify(arr || [])); } catch (e) {}
  }

  function addPendingDelete(id) {
    if (!id) return;
    const set = new Set(getPendingDeletes());
    set.add(id);
    setPendingDeletes(Array.from(set));
  }

  function clearPendingDelete(id) {
    setPendingDeletes(getPendingDeletes().filter(x => x !== id));
  }

  function getLastSyncLabel() {
    try {
      const iso = localStorage.getItem(LAST_SYNC_KEY);
      if (!iso) return "Not synced yet";
      const d = new Date(iso);
      return d.toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return "Not synced yet"; }
  }

  function markSyncedNow() {
    try { localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString()); } catch (e) {}
  }

  function formatIST(iso) {
    if (!iso) return "—";
    try {
      const d = typeof iso === "object" && iso.toDate ? iso.toDate() : new Date(iso);
      if (Number.isNaN(d.getTime())) return "—";
      return d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return "—"; }
  }

  // ---------------------------------------------------------------------------
  // 1. SELF-CONTAINED SCOPED STYLES (WORKS ON LIGHT MINDBRIDGE + DARK FOCUSLAB)
  // ---------------------------------------------------------------------------
  function injectStyles() {
    if (document.getElementById("mbAuthV54Style")) return;
    const st = document.createElement("style");
    st.id = "mbAuthV54Style";
    st.textContent = `
      .mb-gate-overlay {
        position: fixed; inset: 0; z-index: 9990;
        background: rgba(15, 29, 34, 0.86);
        backdrop-filter: blur(10px);
        display: none; align-items: center; justify-content: center;
        padding: 18px; overflow-y: auto;
        font-family: "Inter", "Noto Sans Telugu", "Noto Sans Devanagari", system-ui, -apple-system, sans-serif;
      }
      .mb-gate-overlay.open { display: flex; }
      .mb-gate-card {
        background: #ffffff; color: #203333;
        width: 100%; max-width: 520px; max-height: 92vh;
        border-radius: 22px; overflow: hidden;
        box-shadow: 0 28px 64px rgba(0, 0, 0, 0.42);
        display: flex; flex-direction: column;
        border: 1px solid #d3e0dc;
      }
      .mb-gate-head {
        background: linear-gradient(135deg, #174B50, #235f63);
        color: #ffffff; padding: 20px 24px;
        display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
      }
      .mb-gate-head h3 { margin: 0 0 4px; font-size: 1.15rem; font-weight: 800; color: #ffffff; }
      .mb-gate-head p { margin: 0; font-size: 0.82rem; color: #dcece9; line-height: 1.4; }
      .mb-gate-close {
        background: rgba(255,255,255,0.16); color: #ffffff;
        border: 1px solid rgba(255,255,255,0.35); border-radius: 9px;
        padding: 6px 12px; font-size: 0.82rem; font-weight: 700;
        cursor: pointer; font-family: inherit; white-space: nowrap;
      }
      .mb-gate-close:hover { background: rgba(255,255,255,0.28); }
      .mb-gate-body { padding: 20px 24px 22px; overflow-y: auto; }
      .mb-auth-tabs {
        display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
        background: #e9f2ef; padding: 4px; border-radius: 12px; margin-bottom: 14px;
      }
      .mb-auth-tab {
        border: none; background: transparent; color: #203333;
        padding: 9px 10px; border-radius: 9px; font-weight: 700; font-size: 0.86rem;
        cursor: pointer; font-family: inherit; transition: background 0.15s ease;
      }
      .mb-auth-tab.active { background: #174B50; color: #ffffff; }
      .mb-auth-form { display: flex; flex-direction: column; gap: 11px; }
      .mb-auth-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .mb-auth-field { display: flex; flex-direction: column; gap: 4px; text-align: left; }
      .mb-auth-field label { font-size: 0.78rem; font-weight: 700; color: #174B50; }
      .mb-auth-field input, .mb-auth-field select {
        width: 100%; min-height: 40px; padding: 8px 12px;
        border: 1.5px solid #b4c9c3; border-radius: 10px;
        font-size: 0.88rem; font-family: inherit; color: #203333; background: #ffffff;
      }
      .mb-auth-field input:focus, .mb-auth-field select:focus {
        outline: none; border-color: #174B50; box-shadow: 0 0 0 3px rgba(23,75,80,0.14);
      }
      .mb-auth-status {
        display: none; padding: 10px 12px; border-radius: 10px;
        font-size: 0.83rem; font-weight: 600; margin-bottom: 10px; line-height: 1.45;
      }
      .mb-auth-status.show { display: block; }
      .mb-auth-status.info  { background: #e9f2ef; color: #174B50; border: 1px solid #b4c9c3; }
      .mb-auth-status.ok    { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
      .mb-auth-status.warn  { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
      .mb-auth-status.error { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
      .mb-auth-chk {
        display: flex; align-items: flex-start; gap: 9px;
        background: #f5f4ed; border: 1px solid #d3e0dc; border-radius: 11px;
        padding: 10px 12px; font-size: 0.8rem; color: #203333; cursor: pointer;
      }
      .mb-auth-chk input { width: 17px; height: 17px; margin-top: 2px; accent-color: #174B50; flex-shrink: 0; }
      .mb-btn-main {
        background: #174B50; color: #ffffff; border: none; border-radius: 11px;
        padding: 11px 18px; min-height: 44px; font-size: 0.92rem; font-weight: 700;
        cursor: pointer; font-family: inherit; display: inline-flex; align-items: center; justify-content: center; gap: 7px;
      }
      .mb-btn-main:hover { background: #2F766F; }
      .mb-btn-soft {
        background: #e9f2ef; color: #174B50; border: 1px solid #b4c9c3; border-radius: 10px;
        padding: 8px 13px; min-height: 38px; font-size: 0.83rem; font-weight: 700;
        cursor: pointer; font-family: inherit; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;
      }
      .mb-btn-soft:hover { background: #d6e7e1; }
      .mb-btn-danger {
        background: #ffffff; color: #a61b1b; border: 1.5px solid #e5a0a0; border-radius: 10px;
        padding: 8px 13px; min-height: 38px; font-size: 0.83rem; font-weight: 700;
        cursor: pointer; font-family: inherit; display: inline-flex; align-items: center; gap: 6px;
      }
      .mb-btn-danger:hover { background: #a61b1b; color: #ffffff; border-color: #a61b1b; }
      .mb-btn-link {
        background: transparent; border: none; color: #174B50; font-size: 0.82rem;
        font-weight: 700; cursor: pointer; text-decoration: underline; font-family: inherit; padding: 4px;
      }
      .mb-admin-pill {
        background: linear-gradient(135deg, #E8BD65, #E58C70) !important;
        color: #1a2424 !important; border: 1.5px solid #b8892c !important;
        border-radius: 9px !important; padding: 6px 12px !important;
        font-size: 0.8rem !important; font-weight: 800 !important;
        cursor: pointer !important; min-height: 34px !important;
        display: inline-flex !important; align-items: center !important; gap: 5px !important;
        font-family: inherit !important;
      }
      .mb-admin-pill:hover { filter: brightness(1.04); }
      .mb-cloud-pill {
        background: #ffffff; color: #174B50; border: 1.5px solid #2F766F;
        border-radius: 9px; padding: 6px 12px; font-size: 0.8rem; font-weight: 700;
        cursor: pointer; min-height: 34px; display: inline-flex; align-items: center; gap: 5px;
        font-family: inherit;
      }
      .mb-cloud-pill.signed-in { background: #2F766F; color: #ffffff; border-color: #2F766F; }
      .mb-cloud-pill.syncing { background: #E8BD65; color: #203333; border-color: #c89b3c; }
      .mb-cloud-pill.queued { background: #FBF4E2; color: #92400e; border-color: #E8BD65; }

      /* Author Usage Dashboard Modal */
      .mb-admin-card { max-width: 1020px; }
      .mb-admin-kpis {
        display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; margin-bottom: 16px;
      }
      .mb-admin-kpi {
        background: #f5f4ed; border: 1px solid #d3e0dc; border-radius: 13px; padding: 13px 15px;
      }
      .mb-admin-kpi span { display: block; font-size: 0.74rem; font-weight: 700; color: #445959; }
      .mb-admin-kpi strong { display: block; font-size: 1.45rem; font-weight: 900; color: #174B50; margin-top: 2px; }
      .mb-admin-filters {
        display: flex; flex-wrap: wrap; gap: 9px; align-items: center; margin-bottom: 12px;
      }
      .mb-admin-filters input, .mb-admin-filters select {
        min-height: 38px; padding: 6px 11px; border-radius: 9px;
        border: 1.5px solid #b4c9c3; font-size: 0.84rem; font-family: inherit; color: #203333; background: #fff;
      }
      .mb-admin-table-wrap {
        width: 100%; overflow-x: auto; border: 1px solid #d3e0dc; border-radius: 12px;
      }
      table.mb-admin-table {
        width: 100%; border-collapse: collapse; font-size: 0.82rem; text-align: left;
      }
      table.mb-admin-table th {
        background: #e9f2ef; color: #174B50; font-weight: 800; padding: 10px 11px;
        border-bottom: 1.5px solid #b4c9c3; white-space: nowrap;
      }
      table.mb-admin-table td {
        padding: 10px 11px; border-bottom: 1px solid #e2ece8; color: #203333; vertical-align: middle;
      }
      table.mb-admin-table tbody tr:last-child td { border-bottom: none; }
      .mb-role-chip {
        display: inline-block; padding: 2px 8px; border-radius: 999px;
        background: #e9f2ef; color: #174B50; font-weight: 700; font-size: 0.72rem; white-space: nowrap;
      }
      .mb-role-chip.owner { background: #E8BD65; color: #1a2424; }
      @media (max-width: 720px) {
        .mb-auth-row2 { grid-template-columns: 1fr; }
        .mb-admin-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
    `;
    document.head.appendChild(st);
  }

  // ---------------------------------------------------------------------------
  // 2. LAZY FIREBASE SDK LOADER (OFFLINE-SAFE)
  // ---------------------------------------------------------------------------
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) { resolve(); return; }
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Could not load " + src));
      document.head.appendChild(s);
    });
  }

  function ensureFirebaseReady() {
    if (!isConfigured()) return Promise.resolve(false);
    if (sdkLoaded && fbAuth && fbDb) return Promise.resolve(true);
    if (!navigator.onLine) return Promise.resolve(false);
    if (sdkLoadingPromise) return sdkLoadingPromise;

    sdkLoadingPromise = (async () => {
      try {
        await loadScript(`${FB_BASE}/firebase-app-compat.js`);
        await loadScript(`${FB_BASE}/firebase-auth-compat.js`);
        await loadScript(`${FB_BASE}/firebase-firestore-compat.js`);

        if (!global.firebase) throw new Error("Firebase global missing.");
        fbApp = global.firebase.apps && global.firebase.apps.length
          ? global.firebase.app()
          : global.firebase.initializeApp(FIREBASE_CONFIG);
        fbAuth = global.firebase.auth();
        fbDb = global.firebase.firestore();
        sdkLoaded = true;

        fbAuth.onAuthStateChanged(async user => {
          authResolved = true;
          currentUser = user || null;
          if (currentUser) {
            setOfflinePass(currentUser);
            closeAuthGate();
            updateCloudPill();
            updateAdminButtons();
            renderModalBody();
            if (navigator.onLine) {
              recordUserActivity(currentUser, false);
              syncNow(true);
            }
            if (pendingRedirectUrl) {
              const target = pendingRedirectUrl;
              pendingRedirectUrl = null;
              pendingToolLabel = "";
              global.location.href = target;
            }
          } else {
            updateCloudPill();
            updateAdminButtons();
            renderModalBody();
            enforceProtectedPageGate();
          }
        });
        return true;
      } catch (e) {
        sdkLoadingPromise = null;
        return false;
      }
    })();

    return sdkLoadingPromise;
  }

  // ---------------------------------------------------------------------------
  // 3. USER PROFILE & USAGE TELEMETRY (profiles/{uid} — ZERO STUDENT PII)
  // ---------------------------------------------------------------------------
  async function recordUserActivity(user, isExplicitLogin, extraProfile) {
    if (!user || !navigator.onLine || !fbDb) return;
    try {
      const info = getPageInfo();
      const nowISO = new Date().toISOString();
      const docRef = fbDb.collection("profiles").doc(user.uid);
      const FieldValue = global.firebase && global.firebase.firestore && global.firebase.firestore.FieldValue;

      // Only increment loginCount once per browser session (or on explicit login)
      let shouldIncLogin = !!isExplicitLogin;
      if (!shouldIncLogin) {
        try {
          if (sessionStorage.getItem(SESSION_COUNTED_KEY) !== user.uid) {
            sessionStorage.setItem(SESSION_COUNTED_KEY, user.uid);
            shouldIncLogin = true;
          }
        } catch (e) {}
      }

      const payload = {
        uid: user.uid,
        email: String(user.email || "").trim().toLowerCase(),
        lastActiveAt: nowISO,
        lastTool: info.toolLabel,
        pageVisits: FieldValue ? FieldValue.increment(1) : 1
      };

      if (user.displayName) payload.displayName = user.displayName;
      if (shouldIncLogin) {
        payload.lastLoginAt = nowISO;
        payload.loginCount = FieldValue ? FieldValue.increment(1) : 1;
      }
      if (FieldValue && info.isProtected) {
        payload.toolsUsed = FieldValue.arrayUnion(info.toolLabel);
      }
      if (extraProfile) {
        if (extraProfile.displayName) payload.displayName = extraProfile.displayName;
        if (extraProfile.school) payload.school = extraProfile.school;
        if (extraProfile.role) payload.role = extraProfile.role;
        if (extraProfile.createdAt) payload.createdAt = extraProfile.createdAt;
      }

      await docRef.set(payload, { merge: true });
    } catch (e) {
      // Fail silently if rules haven't been updated yet so login/sync never breaks
    }
  }

  // ---------------------------------------------------------------------------
  // 4. TWO-WAY OFFLINE-FIRST SESSION SYNC (WITH DEVICE-ONLY NOTES PROTECTION)
  // ---------------------------------------------------------------------------
  function userSessionsRef(uid) {
    return fbDb.collection("users").doc(uid).collection("sessions");
  }

  function sanitizeForFirestore(obj) {
    const clean = JSON.parse(JSON.stringify(obj));
    // Strip optional device-only facilitator notes so private reflections never leave device
    if (clean && Object.prototype.hasOwnProperty.call(clean, "notes")) {
      delete clean.notes;
    }
    return clean;
  }

  function getTimestamp(rec) {
    const raw = (rec && (rec.updatedAt || rec.savedAt)) || 0;
    const ms = new Date(raw).getTime();
    return Number.isNaN(ms) ? 0 : ms;
  }

  async function pushSingleSession(record) {
    if (!record || !record.id) return;
    clearPendingDelete(record.id);
    if (!currentUser || !navigator.onLine) {
      updateCloudPill("queued");
      return;
    }
    const ok = await ensureFirebaseReady();
    if (!ok || !fbDb) return;
    try {
      const payload = sanitizeForFirestore(Object.assign({}, record, {
        updatedAt: record.updatedAt || new Date().toISOString()
      }));
      await userSessionsRef(currentUser.uid).doc(String(record.id)).set(payload, { merge: true });
      markSyncedNow();
      updateCloudPill("synced");
    } catch (e) {
      updateCloudPill("queued");
    }
  }

  async function deleteRemoteSession(sessionId) {
    if (!sessionId) return;
    addPendingDelete(sessionId);
    if (!currentUser || !navigator.onLine) {
      updateCloudPill("queued");
      return;
    }
    const ok = await ensureFirebaseReady();
    if (!ok || !fbDb) return;
    try {
      await userSessionsRef(currentUser.uid).doc(String(sessionId)).delete();
      clearPendingDelete(sessionId);
      markSyncedNow();
      updateCloudPill("synced");
    } catch (e) {
      updateCloudPill("queued");
    }
  }

  async function syncNow(silent = false) {
    if (isSyncing) return { ok: false, reason: "busy" };
    if (!isConfigured()) return { ok: false, reason: "unconfigured" };
    if (!navigator.onLine) {
      updateCloudPill("offline");
      if (!silent) showModalStatus("You are currently offline. Sessions stay safe on this device and auto-sync when online.", "warn");
      return { ok: false, reason: "offline" };
    }

    const ok = await ensureFirebaseReady();
    if (!ok || !currentUser || !fbDb) return { ok: false, reason: "signed_out" };

    isSyncing = true;
    updateCloudPill("syncing");
    if (!silent) showModalStatus("Syncing your sessions with Firebase Cloud...", "info");

    try {
      const uid = currentUser.uid;
      const colRef = userSessionsRef(uid);

      const pendingDel = getPendingDeletes();
      for (const delId of pendingDel) {
        try {
          await colRef.doc(String(delId)).delete();
          clearPendingDelete(delId);
        } catch (e) {}
      }

      const snap = await colRef.get();
      const cloudMap = new Map();
      snap.forEach(doc => {
        const d = doc.data();
        if (d && d.id) cloudMap.set(String(d.id), d);
      });

      const localList = global.MindBridgeEngine ? global.MindBridgeEngine.getSessions() : [];
      const localNotesMap = new Map();
      localList.forEach(l => { if (l && l.id && l.notes) localNotesMap.set(String(l.id), l.notes); });

      const mergedMap = new Map();
      const toUpload = [];

      cloudMap.forEach((cRec, id) => {
        const merged = Object.assign({}, cRec);
        if (localNotesMap.has(id)) merged.notes = localNotesMap.get(id);
        mergedMap.set(id, merged);
      });

      localList.forEach(lRec => {
        if (!lRec || !lRec.id) return;
        const id = String(lRec.id);
        const cRec = cloudMap.get(id);
        if (!cRec || getTimestamp(lRec) > getTimestamp(cRec)) {
          mergedMap.set(id, lRec);
          toUpload.push(lRec);
        }
      });

      for (const rec of toUpload) {
        const payload = sanitizeForFirestore(Object.assign({}, rec, {
          updatedAt: rec.updatedAt || rec.savedAt || new Date().toISOString()
        }));
        await colRef.doc(String(rec.id)).set(payload, { merge: true });
      }

      const mergedList = Array.from(mergedMap.values()).sort((a, b) => getTimestamp(b) - getTimestamp(a));
      if (global.MindBridgeEngine && typeof global.MindBridgeEngine.replaceSessionsFromCloud === "function") {
        global.MindBridgeEngine.replaceSessionsFromCloud(mergedList);
      } else {
        try { localStorage.setItem("mindbridge_session_vault_v2", JSON.stringify(mergedList)); } catch (e) {}
        if (typeof global.renderVaultTable === "function") global.renderVaultTable();
      }

      markSyncedNow();
      isSyncing = false;
      updateCloudPill("synced");
      renderModalBody();
      if (!silent) {
        showModalStatus(`Synced ${mergedList.length} session(s) cleanly (uploaded ${toUpload.length}, cloud total ${mergedList.length}).`, "ok");
      }
      return { ok: true, total: mergedList.length, uploaded: toUpload.length };
    } catch (e) {
      isSyncing = false;
      updateCloudPill("error");
      if (!silent) {
        const msg = e && e.code === "permission-denied"
          ? "Firestore permission denied — publish the updated Firestore Security Rules in Firebase Console."
          : ("Sync failed: " + (e.message || e));
        showModalStatus(msg, "error");
      }
      return { ok: false, error: e.message };
    }
  }

  // ---------------------------------------------------------------------------
  // 5. OPTION B: SMART HYBRID LOGIN GATE (OPEN HOMEPAGE + GATED TOOLS)
  // ---------------------------------------------------------------------------
  function isProtectedHref(href) {
    if (!href) return false;
    const h = String(href).trim();
    if (!h || h.startsWith("#") || h.startsWith("mailto:") || h.startsWith("tel:") || h.startsWith("http://") || h.startsWith("https://")) {
      return false;
    }
    return (
      h.includes("worksheets/") ||
      h.includes("focus-lab.html") ||
      h.includes("dashboard.html") ||
      h.includes("safeguarding-guide.html") ||
      h.includes("observation-tools.html")
    );
  }

  function hasValidOfflinePass() {
    return !navigator.onLine && !!getOfflinePass();
  }

  function enforceProtectedPageGate() {
    const info = getPageInfo();
    if (!info.isProtected) return;
    if (currentUser || hasValidOfflinePass()) {
      closeAuthGate();
      return;
    }
    openCloudModal({
      mandatory: true,
      toolLabel: info.toolLabel
    });
  }

  function attachHomepageGateInterceptor() {
    const info = getPageInfo();
    if (!info.isHomepage) return;

    document.addEventListener("click", function (e) {
      const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a) return;
      const href = a.getAttribute("href");
      if (!isProtectedHref(href)) return;
      if (currentUser || hasValidOfflinePass()) return;

      e.preventDefault();
      pendingRedirectUrl = href;
      pendingToolLabel = (a.textContent || "ManoDhriti Tool").replace(/[→←]/g, "").trim();
      openCloudModal({
        mandatory: false,
        toolLabel: pendingToolLabel
      });
    }, true);
  }

  // ---------------------------------------------------------------------------
  // 6. AUTH ACTIONS (SIGN IN, SIGN UP WITH SCHOOL/ROLE, RESET, SIGN OUT)
  // ---------------------------------------------------------------------------
  async function handleAuthSubmit(e) {
    e.preventDefault();
    if (!navigator.onLine) {
      showModalStatus("Internet connection is required to sign in for the first time on this device.", "warn");
      return;
    }
    const email = (document.getElementById("mbCloudEmail").value || "").trim().toLowerCase();
    const pass = document.getElementById("mbCloudPass").value || "";
    const sharedBoard = !!document.getElementById("mbSharedBoardChk").checked;
    try { localStorage.setItem(SMARTBOARD_PREF_KEY, sharedBoard ? "1" : "0"); } catch (err) {}

    if (!email || pass.length < 6) {
      showModalStatus("Enter a valid email address and a password of at least 6 characters.", "error");
      return;
    }

    let name = "", school = "", role = "";
    if (authTab === "signup") {
      name = (document.getElementById("mbCloudName").value || "").trim();
      school = (document.getElementById("mbCloudSchool").value || "").trim();
      role = (document.getElementById("mbCloudRole").value || "School Counsellor").trim();
      if (!name || !school) {
        showModalStatus("Please enter your Full Name and School / Organisation to create your free account.", "error");
        return;
      }
    }

    showModalStatus(authTab === "signup" ? "Creating your ManoDhriti account..." : "Signing in...", "info");
    const ready = await ensureFirebaseReady();
    if (!ready || !fbAuth) {
      showModalStatus("Could not connect to Firebase. Check your internet connection and try again.", "error");
      return;
    }

    try {
      const persistence = sharedBoard
        ? global.firebase.auth.Auth.Persistence.SESSION
        : global.firebase.auth.Auth.Persistence.LOCAL;
      await fbAuth.setPersistence(persistence);

      if (authTab === "signup") {
        const cred = await fbAuth.createUserWithEmailAndPassword(email, pass);
        if (name && cred.user && cred.user.updateProfile) {
          await cred.user.updateProfile({ displayName: name }).catch(() => {});
        }
        await recordUserActivity(cred.user, true, {
          displayName: name,
          school,
          role,
          createdAt: new Date().toISOString()
        });
        showModalStatus("Account created! Opening ManoDhriti...", "ok");
      } else {
        const cred = await fbAuth.signInWithEmailAndPassword(email, pass);
        await recordUserActivity(cred.user, true);
        showModalStatus("Signed in! Opening ManoDhriti...", "ok");
      }
    } catch (err) {
      let friendly = err.message || "Authentication failed.";
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password" || err.code === "auth/user-not-found") {
        friendly = "Incorrect email or password. Double-check or click 'Forgot Password?'.";
      } else if (err.code === "auth/email-already-in-use") {
        friendly = "This email is already registered — switch to the Sign In tab.";
      } else if (err.code === "auth/operation-not-allowed") {
        friendly = "Email/Password sign-up is currently disabled in Firebase Console -> Authentication -> Settings -> User actions.";
      } else if (err.code === "auth/too-many-requests") {
        friendly = "Too many attempts. Please wait a minute or use 'Forgot Password?'.";
      }
      showModalStatus(friendly, "error");
    }
  }

  async function handleForgotPassword() {
    const email = (document.getElementById("mbCloudEmail").value || "").trim();
    if (!email) {
      showModalStatus("Type your registered email address above first, then click Forgot Password.", "warn");
      return;
    }
    const ready = await ensureFirebaseReady();
    if (!ready || !fbAuth) {
      showModalStatus("Connect to the internet first to send a password reset email.", "error");
      return;
    }
    try {
      await fbAuth.sendPasswordResetEmail(email);
      showModalStatus(`Password reset link sent to ${email}. Check Inbox or Spam folder.`, "ok");
    } catch (err) {
      showModalStatus(err.message || "Could not send reset email.", "error");
    }
  }

  async function handleSignOut(wipeLocalSmartboard) {
    if (wipeLocalSmartboard) {
      if (navigator.onLine && currentUser) await syncNow(true);
      if (!confirm("Sign out AND clear local sessions & offline pass from this shared smartboard? (Your synced records stay safe in Firebase Cloud.)")) {
        return;
      }
      if (global.MindBridgeEngine && typeof global.MindBridgeEngine.replaceSessionsFromCloud === "function") {
        global.MindBridgeEngine.replaceSessionsFromCloud([]);
      } else {
        try { localStorage.removeItem("mindbridge_session_vault_v2"); } catch (e) {}
      }
      setPendingDeletes([]);
    }
    setOfflinePass(null);
    try { sessionStorage.removeItem(SESSION_COUNTED_KEY); } catch (e) {}
    if (fbAuth) {
      try { await fbAuth.signOut(); } catch (e) {}
    }
    currentUser = null;
    updateCloudPill();
    updateAdminButtons();
    const info = getPageInfo();
    if (info.isProtected) {
      global.location.href = info.prefix + "index.html";
      return;
    }
    renderModalBody();
    showModalStatus(wipeLocalSmartboard ? "Signed out and wiped shared smartboard cache safely." : "Signed out.", "ok");
  }

  // ---------------------------------------------------------------------------
  // 7. PRIVATE AUTHOR USAGE DASHBOARD (LOCKED TO bhuvanakash36@gmail.com)
  // ---------------------------------------------------------------------------
  async function loadAuthorUsageData() {
    const statusEl = document.getElementById("mbAdminStatus");
    const tbody = document.getElementById("mbAdminTableBody");
    if (!isAdmin()) {
      if (statusEl) { statusEl.className = "mb-auth-status show error"; statusEl.textContent = "Access restricted to main platform author."; }
      return;
    }
    if (!navigator.onLine) {
      if (statusEl) { statusEl.className = "mb-auth-status show warn"; statusEl.textContent = "Connect to the internet to fetch live user directory from Firebase."; }
      return;
    }

    if (statusEl) { statusEl.className = "mb-auth-status show info"; statusEl.textContent = "Loading live registered users & usage activity from Firestore..."; }
    const ok = await ensureFirebaseReady();
    if (!ok || !fbDb) return;

    try {
      const snap = await fbDb.collection("profiles").get();
      const rows = [];
      snap.forEach(doc => {
        const d = doc.data() || {};
        rows.push({
          uid: doc.id,
          displayName: d.displayName || "—",
          email: d.email || "—",
          school: d.school || "Not specified",
          role: d.role || "Counsellor / Visitor",
          loginCount: Number(d.loginCount || 1),
          pageVisits: Number(d.pageVisits || 1),
          lastTool: d.lastTool || "Homepage",
          toolsUsed: Array.isArray(d.toolsUsed) ? d.toolsUsed : [],
          lastActiveAt: d.lastActiveAt || d.lastLoginAt || d.createdAt || "",
          createdAt: d.createdAt || ""
        });
      });

      rows.sort((a, b) => new Date(b.lastActiveAt || 0).getTime() - new Date(a.lastActiveAt || 0).getTime());
      cachedProfiles = rows;

      if (statusEl) {
        statusEl.className = "mb-auth-status show ok";
        statusEl.textContent = `Live Firebase Directory loaded — ${rows.length} registered account(s).`;
      }
      renderAdminMetricsAndTable();
    } catch (err) {
      if (statusEl) {
        statusEl.className = "mb-auth-status show error";
        statusEl.textContent = err && err.code === "permission-denied"
          ? "Firestore permission denied for 'profiles' collection. Please publish the updated Firestore Security Rules (provided in instructions) in Firebase Console -> Firestore -> Rules."
          : ("Could not load usage directory: " + (err.message || err));
      }
      if (tbody) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:22px; color:#991b1b;">Publish the updated Firestore rules to view all registered profiles here.</td></tr>`;
    }
  }

  function renderAdminMetricsAndTable() {
    const now = Date.now();
    const dayMs = 24 * 3600 * 1000;
    const weekMs = 7 * dayMs;

    let activeToday = 0, activeWeek = 0, totalVisits = 0;
    cachedProfiles.forEach(u => {
      const ts = new Date(u.lastActiveAt || 0).getTime();
      if (ts && (now - ts) <= dayMs) activeToday++;
      if (ts && (now - ts) <= weekMs) activeWeek++;
      totalVisits += Number(u.pageVisits || 0);
    });

    const elTot = document.getElementById("mbAdminKpiTotal");
    const elDay = document.getElementById("mbAdminKpiToday");
    const elWk  = document.getElementById("mbAdminKpiWeek");
    const elVis = document.getElementById("mbAdminKpiVisits");
    if (elTot) elTot.textContent = String(cachedProfiles.length);
    if (elDay) elDay.textContent = String(activeToday);
    if (elWk)  elWk.textContent  = String(activeWeek);
    if (elVis) elVis.textContent = String(totalVisits);

    const roleF = (document.getElementById("mbAdminRoleFilter")?.value || "all");
    const q = (document.getElementById("mbAdminSearch")?.value || "").trim().toLowerCase();

    const filtered = cachedProfiles.filter(u => {
      if (roleF !== "all" && u.role !== roleF) return false;
      if (q) {
        const hay = `${u.displayName} ${u.email} ${u.school} ${u.role} ${u.lastTool}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const tbody = document.getElementById("mbAdminTableBody");
    if (!tbody) return;
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:24px; color:#445959;">No matching registered users found yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(u => {
      const ownerTag = String(u.email).toLowerCase() === ADMIN_EMAIL ? ' <span class="mb-role-chip owner">Main Author</span>' : "";
      return `<tr>
        <td><strong>${escHtml(u.displayName)}</strong>${ownerTag}<br><span style="font-size:0.75rem; color:#445959;">${escHtml(u.email)}</span></td>
        <td>${escHtml(u.school)}</td>
        <td><span class="mb-role-chip">${escHtml(u.role)}</span></td>
        <td><strong>${escHtml(u.lastTool)}</strong><br><span style="font-size:0.74rem; color:#445959;">${u.toolsUsed.length} unique tool(s)</span></td>
        <td style="white-space:nowrap;"><strong>${u.loginCount}</strong> logins<br><span style="font-size:0.74rem; color:#445959;">${u.pageVisits} opens</span></td>
        <td style="white-space:nowrap;">${escHtml(formatIST(u.lastActiveAt))}</td>
      </tr>`;
    }).join("");
  }

  function exportUsersCSV() {
    if (!cachedProfiles.length) {
      alert("No user profiles loaded yet. Click Refresh first.");
      return;
    }
    const headers = ["Name", "Email", "School_Organisation", "Role", "Login_Count", "Tool_Opens", "Last_Tool", "Unique_Tools_Used", "Last_Active_IST", "Registered_At"];
    const lines = [headers.join(",")];
    cachedProfiles.forEach(u => {
      const vals = [
        u.displayName, u.email, u.school, u.role, u.loginCount, u.pageVisits,
        u.lastTool, (u.toolsUsed || []).join(" | "), formatIST(u.lastActiveAt), formatIST(u.createdAt)
      ].map(v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"');
      lines.push(vals.join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ManoDhriti_User_Adoption_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openAuthorPanel() {
    if (!isAdmin()) {
      alert("This panel is restricted to the platform author (" + ADMIN_EMAIL + ").");
      return;
    }
    let ov = document.getElementById("mbAuthorPanelModal");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "mbAuthorPanelModal";
      ov.className = "mb-gate-overlay";
      ov.innerHTML = `
        <div class="mb-gate-card mb-admin-card" role="dialog" aria-modal="true" aria-label="Author Usage Dashboard">
          <div class="mb-gate-head">
            <div>
              <h3>👑 Author Usage &amp; Adoption Dashboard</h3>
              <p>Private Admin View (${ADMIN_EMAIL}) • Live Firebase User Directory • Zero Student PII</p>
            </div>
            <button type="button" class="mb-gate-close" id="mbAdminCloseBtn">✕ Close</button>
          </div>
          <div class="mb-gate-body">
            <div id="mbAdminStatus" class="mb-auth-status"></div>

            <div class="mb-admin-kpis">
              <div class="mb-admin-kpi"><span>Total Registered Users</span><strong id="mbAdminKpiTotal">—</strong></div>
              <div class="mb-admin-kpi"><span>Active Today (24h)</span><strong id="mbAdminKpiToday">—</strong></div>
              <div class="mb-admin-kpi"><span>Active This Week (7d)</span><strong id="mbAdminKpiWeek">—</strong></div>
              <div class="mb-admin-kpi"><span>Total Tool Opens</span><strong id="mbAdminKpiVisits">—</strong></div>
            </div>

            <div class="mb-admin-filters">
              <input type="search" id="mbAdminSearch" placeholder="Search name, school, email, tool..." style="flex:1; min-width:200px;" />
              <select id="mbAdminRoleFilter">
                <option value="all">All Roles</option>
                <option value="School Counsellor">School Counsellor</option>
                <option value="Principal / Head of School">Principal / Head of School</option>
                <option value="Teacher">Teacher</option>
                <option value="Hostel Warden">Hostel Warden</option>
                <option value="NCERT / Official / Reviewer">NCERT / Official / Reviewer</option>
                <option value="Psychology Trainee / Other">Psychology Trainee / Other</option>
              </select>
              <button type="button" class="mb-btn-soft" id="mbAdminRefreshBtn">↻ Refresh</button>
              <button type="button" class="mb-btn-main" id="mbAdminCsvBtn" style="min-height:38px; padding:7px 14px; font-size:0.83rem;">⬇️ Export Users CSV</button>
            </div>

            <div class="mb-admin-table-wrap">
              <table class="mb-admin-table">
                <thead>
                  <tr>
                    <th>User &amp; Email</th>
                    <th>School / Organisation</th>
                    <th>Role</th>
                    <th>Last Opened Tool</th>
                    <th>Activity</th>
                    <th>Last Active (IST)</th>
                  </tr>
                </thead>
                <tbody id="mbAdminTableBody">
                  <tr><td colspan="6" style="text-align:center; padding:24px; color:#445959;">Loading user directory...</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(ov);
      document.getElementById("mbAdminCloseBtn").addEventListener("click", () => ov.classList.remove("open"));
      ov.addEventListener("click", e => { if (e.target === ov) ov.classList.remove("open"); });
      document.getElementById("mbAdminRefreshBtn").addEventListener("click", loadAuthorUsageData);
      document.getElementById("mbAdminCsvBtn").addEventListener("click", exportUsersCSV);
      document.getElementById("mbAdminSearch").addEventListener("input", renderAdminMetricsAndTable);
      document.getElementById("mbAdminRoleFilter").addEventListener("change", renderAdminMetricsAndTable);
    }
    ov.classList.add("open");
    loadAuthorUsageData();
  }

  // ---------------------------------------------------------------------------
  // 8. TOPBAR BUTTONS & LOGIN / ACCOUNT MODAL UI
  // ---------------------------------------------------------------------------
  function getToolbarContainer() {
    return document.querySelector(".top-actions, .nav-actions, .header-right");
  }

  function updateCloudPill(stateOverride) {
    const btn = document.getElementById("mbCloudBtn");
    if (!btn) return;
    btn.classList.remove("signed-in", "syncing", "queued");

    if (!isConfigured()) {
      btn.textContent = "☁️ Cloud Setup";
      return;
    }
    if (!currentUser) {
      const offPass = hasValidOfflinePass() ? getOfflinePass() : null;
      if (offPass) {
        btn.classList.add("queued");
        btn.textContent = "☁️ " + (offPass.displayName || offPass.email || "Offline").split("@")[0].slice(0, 12) + " (Offline)";
        return;
      }
      btn.textContent = "🔐 Sign In";
      btn.title = "Sign in or create a free ManoDhriti facilitator account";
      return;
    }
    const shortName = (currentUser.displayName || currentUser.email || "Synced").split("@")[0].slice(0, 14);
    if (stateOverride === "syncing") {
      btn.classList.add("syncing");
      btn.textContent = "☁️ Syncing...";
    } else if (stateOverride === "queued" || !navigator.onLine) {
      btn.classList.add("queued");
      btn.textContent = `☁️ ${shortName} (Local)`;
    } else {
      btn.classList.add("signed-in");
      btn.textContent = `☁️ ${shortName}`;
    }
    btn.title = `Signed in as ${currentUser.email} • Click to manage account, sync, or sign out`;
  }

  function updateAdminButtons() {
    const adminVisible = isAdmin();
    const topBtn = document.getElementById("mbAdminTopBtn");
    if (topBtn) topBtn.style.display = adminVisible ? "inline-flex" : "none";
    const dashTab = document.getElementById("mbDashAuthorBtn");
    if (dashTab) dashTab.style.display = adminVisible ? "inline-flex" : "none";
  }

  function showModalStatus(msg, type) {
    const el = document.getElementById("mbCloudStatus");
    if (!el) return;
    el.className = "mb-auth-status show " + (type || "info");
    el.textContent = msg;
  }

  function closeAuthGate() {
    const ov = document.getElementById("mbCloudModal");
    if (ov) ov.classList.remove("open");
  }

  let modalMandatory = false;

  function renderModalBody() {
    const body = document.getElementById("mbCloudModalBody");
    const headTitle = document.getElementById("mbCloudHeadTitle");
    const headSub = document.getElementById("mbCloudHeadSub");
    const closeBtn = document.getElementById("mbCloudClose");
    if (!body) return;

    const info = getPageInfo();

    // Signed In -> Account, Sync & Author Panel Controls
    if (currentUser) {
      if (headTitle) headTitle.textContent = "☁️ ManoDhriti Account & Cloud Sync";
      if (headSub) headSub.textContent = isAdmin() ? "Signed in as Main Platform Author" : "Signed in • Cross-Device Zero-PII Sync Active";
      if (closeBtn) closeBtn.style.display = "inline-flex";

      const count = global.MindBridgeEngine ? global.MindBridgeEngine.getSessions().length : 0;
      const pendingDel = getPendingDeletes().length;
      body.innerHTML = `
        <div style="background:#e9f2ef; border:1px solid #b4c9c3; border-radius:14px; padding:14px 16px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px;">
          <div>
            <span style="font-size:0.72rem; font-weight:800; text-transform:uppercase; color:#174B50;">${isAdmin() ? "👑 Main Author Account" : "✓ Verified Facilitator Account"}</span>
            <div style="font-size:1.02rem; font-weight:800; color:#203333; margin:2px 0;">${escHtml(currentUser.displayName ? currentUser.displayName + " • " : "")}${escHtml(currentUser.email)}</div>
            <div style="font-size:0.8rem; color:#445959;">Sessions in Vault: <strong>${count}</strong> • Last Sync: <strong>${escHtml(getLastSyncLabel())}</strong>${pendingDel ? ` • Pending deletes: ${pendingDel}` : ""}</div>
          </div>
          <button type="button" class="mb-btn-main" id="mbSyncNowBtn" style="min-height:38px; padding:8px 14px; font-size:0.84rem;">↻ Sync Now</button>
        </div>

        <div id="mbCloudStatus" class="mb-auth-status"></div>

        ${isAdmin() ? `
          <div style="background:#fbf4e2; border:1.5px solid #E8BD65; border-radius:14px; padding:14px 16px; margin-bottom:14px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
            <div>
              <strong style="display:block; font-size:0.92rem; color:#203333;">👑 Author Usage &amp; Adoption Panel</strong>
              <span style="font-size:0.8rem; color:#445959;">See who registered, their school &amp; role, last active time, and export CSV.</span>
            </div>
            <button type="button" class="mb-admin-pill" id="mbOpenAdminInsideBtn">Open Usage Dashboard →</button>
          </div>
        ` : ""}

        <div style="background:#f5f4ed; border:1px solid #d3e0dc; border-radius:14px; padding:14px 16px;">
          <strong style="display:block; font-size:0.88rem; color:#174B50; margin-bottom:5px;">🏫 Leaving a Shared School Smartboard?</strong>
          <p style="margin:0 0 11px; font-size:0.82rem; color:#445959; line-height:1.45;">Use <b>Sign Out &amp; Clear This Smartboard</b> so the next teacher or student cannot open your local records. Your synced sessions stay safely backed up in Firebase.</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="mb-btn-danger" id="mbSignOutWipeBtn">🧹 Sign Out &amp; Clear Smartboard</button>
            <button type="button" class="mb-btn-soft" id="mbSignOutKeepBtn">🚪 Sign Out</button>
            <a href="${info.prefix}dashboard.html" class="mb-btn-soft">📊 Counsellor Workspace</a>
          </div>
        </div>
      `;

      document.getElementById("mbSyncNowBtn").addEventListener("click", () => syncNow(false));
      document.getElementById("mbSignOutWipeBtn").addEventListener("click", () => handleSignOut(true));
      document.getElementById("mbSignOutKeepBtn").addEventListener("click", () => handleSignOut(false));
      const admBtn = document.getElementById("mbOpenAdminInsideBtn");
      if (admBtn) admBtn.addEventListener("click", () => { closeAuthGate(); openAuthorPanel(); });
      return;
    }

    // Signed Out -> Option B Hybrid Gate Form
    const targetName = pendingToolLabel || (info.isProtected ? info.toolLabel : "ManoDhriti Tools");
    if (headTitle) headTitle.textContent = "🔐 Sign In to ManoDhriti";
    if (headSub) {
      headSub.textContent = modalMandatory
        ? `Free facilitator login required to access ${targetName}.`
        : `Sign in or create a free account to open ${targetName} and sync across devices.`;
    }
    if (closeBtn) {
      closeBtn.style.display = modalMandatory ? "none" : "inline-flex";
    }

    const sharedPref = (() => {
      try {
        const v = localStorage.getItem(SMARTBOARD_PREF_KEY);
        return v === null ? false : v === "1";
      } catch (e) { return false; }
    })();

    body.innerHTML = `
      <div class="mb-auth-tabs">
        <button type="button" class="mb-auth-tab ${authTab === 'signin' ? 'active' : ''}" data-atab="signin">Sign In</button>
        <button type="button" class="mb-auth-tab ${authTab === 'signup' ? 'active' : ''}" data-atab="signup">Create Free Account</button>
      </div>

      <div id="mbCloudStatus" class="mb-auth-status"></div>

      <form id="mbCloudForm" class="mb-auth-form">
        ${authTab === "signup" ? `
          <div class="mb-auth-row2">
            <div class="mb-auth-field">
              <label for="mbCloudName">Full Name *</label>
              <input type="text" id="mbCloudName" placeholder="e.g., B. Bhuvan" required autocomplete="name" />
            </div>
            <div class="mb-auth-field">
              <label for="mbCloudRole">Your Role *</label>
              <select id="mbCloudRole" required>
                <option value="School Counsellor">School Counsellor</option>
                <option value="Principal / Head of School">Principal / Head of School</option>
                <option value="Teacher">Teacher</option>
                <option value="Hostel Warden">Hostel Warden</option>
                <option value="NCERT / Official / Reviewer">NCERT / Official / Reviewer</option>
                <option value="Psychology Trainee / Other">Psychology Trainee / Other</option>
              </select>
            </div>
          </div>
          <div class="mb-auth-field">
            <label for="mbCloudSchool">School / Institution / Organisation *</label>
            <input type="text" id="mbCloudSchool" placeholder="e.g., EMRS G. Madugula / KVS / RIE NCERT" required autocomplete="organization" />
          </div>
        ` : ""}

        <div class="mb-auth-field">
          <label for="mbCloudEmail">Email Address *</label>
          <input type="email" id="mbCloudEmail" placeholder="name@school.edu.in" required autocomplete="email" />
        </div>
        <div class="mb-auth-field">
          <label for="mbCloudPass">Password (min 6 characters) *</label>
          <input type="password" id="mbCloudPass" placeholder="••••••••" required minlength="6" autocomplete="${authTab === 'signup' ? 'new-password' : 'current-password'}" />
        </div>

        <label class="mb-auth-chk">
          <input type="checkbox" id="mbSharedBoardChk" ${sharedPref ? "checked" : ""} />
          <span>
            <strong>🏫 Shared Classroom Smartboard Mode</strong><br />
            <span style="color:#445959;">Auto sign-out when browser closes. Keep unchecked on your personal laptop or phone to stay signed in (and work offline later).</span>
          </span>
        </label>

        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-top:4px;">
          <button type="submit" class="mb-btn-main" style="flex:1;">${authTab === "signup" ? "✨ Create Account & Continue →" : "🔐 Sign In & Continue →"}</button>
          ${authTab === "signin" ? `<button type="button" class="mb-btn-link" id="mbForgotBtn">Forgot Password?</button>` : ""}
        </div>
      </form>

      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-top:14px; padding-top:12px; border-top:1px solid #d3e0dc; font-size:0.78rem; color:#445959;">
        <span>🔒 Zero student PII is ever collected or stored online.</span>
        ${modalMandatory ? `<a href="${info.prefix}index.html" class="mb-btn-soft" style="min-height:32px; padding:5px 11px; font-size:0.78rem;">← Back to Homepage</a>` : ""}
      </div>
    `;

    body.querySelectorAll("[data-atab]").forEach(btn => {
      btn.addEventListener("click", () => {
        authTab = btn.getAttribute("data-atab");
        renderModalBody();
      });
    });
    document.getElementById("mbCloudForm").addEventListener("submit", handleAuthSubmit);
    const fBtn = document.getElementById("mbForgotBtn");
    if (fBtn) fBtn.addEventListener("click", handleForgotPassword);
  }

  function openCloudModal(opts) {
    injectStyles();
    const o = opts || {};
    modalMandatory = !!o.mandatory;
    if (o.toolLabel) pendingToolLabel = o.toolLabel;

    let ov = document.getElementById("mbCloudModal");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "mbCloudModal";
      ov.className = "mb-gate-overlay";
      ov.innerHTML = `
        <div class="mb-gate-card" role="dialog" aria-modal="true" aria-label="ManoDhriti Sign In">
          <div class="mb-gate-head">
            <div>
              <h3 id="mbCloudHeadTitle">🔐 Sign In to ManoDhriti</h3>
              <p id="mbCloudHeadSub">Facilitator Access &amp; Cross-Device Cloud Sync</p>
            </div>
            <button type="button" class="mb-gate-close" id="mbCloudClose">✕ Close</button>
          </div>
          <div class="mb-gate-body" id="mbCloudModalBody"></div>
        </div>
      `;
      document.body.appendChild(ov);
      document.getElementById("mbCloudClose").addEventListener("click", () => {
        if (!modalMandatory) {
          pendingRedirectUrl = null;
          pendingToolLabel = "";
          ov.classList.remove("open");
        }
      });
      ov.addEventListener("click", e => {
        if (e.target === ov && !modalMandatory) {
          pendingRedirectUrl = null;
          pendingToolLabel = "";
          ov.classList.remove("open");
        }
      });
    }
    renderModalBody();
    ov.classList.add("open");
    if (isConfigured() && navigator.onLine) ensureFirebaseReady();
  }

  function injectTopbarButtons() {
    injectStyles();
    const container = getToolbarContainer();
    if (!container) return;

    // 1. Admin Author Usage Panel pill (hidden unless signed in as bhuvanakash36@gmail.com)
    if (!document.getElementById("mbAdminTopBtn")) {
      const adm = document.createElement("button");
      adm.type = "button";
      adm.id = "mbAdminTopBtn";
      adm.className = "mb-admin-pill mb-no-print";
      adm.style.display = "none";
      adm.textContent = "👑 Author Panel";
      adm.title = "Open Private Author Usage & User Directory Dashboard";
      adm.addEventListener("click", openAuthorPanel);
      container.appendChild(adm);
    }

    // 2. Cloud Sign In / Account pill
    if (!document.getElementById("mbCloudBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "mbCloudBtn";
      btn.className = "mb-cloud-pill mb-no-print";
      btn.textContent = "🔐 Sign In";
      btn.addEventListener("click", () => openCloudModal({ mandatory: false }));

      const crisisBtn = document.getElementById("mbCrisisBtn");
      if (crisisBtn && crisisBtn.parentNode === container) {
        container.insertBefore(btn, crisisBtn);
      } else {
        container.appendChild(btn);
      }
    }

    // 3. On dashboard.html, also inject an Author Panel tab right in .ws-tabs (shown only for bhuvanakash36@gmail.com)
    const wsTabs = document.querySelector(".ws-tabs");
    if (wsTabs && !document.getElementById("mbDashAuthorBtn")) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.id = "mbDashAuthorBtn";
      tab.className = "ws-tab-btn";
      tab.style.display = "none";
      tab.style.borderColor = "#E8BD65";
      tab.style.background = "#FBF4E2";
      tab.innerHTML = "<span>👑 Author Usage Panel (Users &amp; Activity)</span>";
      tab.addEventListener("click", openAuthorPanel);
      wsTabs.appendChild(tab);
    }

    updateCloudPill();
    updateAdminButtons();
  }


  // Auto-rebrand legacy worksheets/01-09 visible brand strings to ManoDhriti at runtime
  function rebrandLegacyWorksheets() {
    const info = getPageInfo();
    if (!info.file || info.isHomepage) return;
    if (!((global.location && global.location.pathname) || "").toLowerCase().includes("/worksheets/")) return;
    try {
      if (document.title && /MindBridge/i.test(document.title)) {
        document.title = document.title.replace(/MindBridge\s*Counselling\s*Lab/gi, "ManoDhriti").replace(/MindBridge/gi, "ManoDhriti");
      }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      let n;
      while ((n = walker.nextNode())) {
        const p = n.parentElement;
        if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
        const v = n.nodeValue;
        if (v && (/MindBridge/i.test(v) || v.indexOf("మైండ్‌బ్రిడ్జ్") !== -1 || v.indexOf("माइंडब्रिज") !== -1)) {
          n.nodeValue = v
            .replace(/MindBridge\s*Counselling\s*Lab/gi, "ManoDhriti")
            .replace(/MindBridge/gi, "ManoDhriti")
            .replace(/మైండ్‌బ్రిడ్జ్\s*కౌన్సెలింగ్\s*ల్యాబ్/g, "మనోధృతి")
            .replace(/మైండ్‌బ్రిడ్జ్/g, "మనోధృతి")
            .replace(/माइंडब्रिज\s*काउंसलिंग\s*लैब/g, "मनोधृति")
            .replace(/माइंडब्रिज/g, "मनोधृति");
        }
      }
    } catch (e) {}
  }


  // Anti-buffering stabilizer for legacy worksheets/01-09 when Hindi is active:
  // Prevents 1-second breathing exercises & timers from spamming full-DOM Hindi re-walks.
  function stabilizeWorksheetHindi() {
    if (!((global.location && global.location.pathname) || "").toLowerCase().includes("/worksheets/")) return;

    const EXTRA_WS_HI = {
      "Breathe In": "साँस अंदर लें",
      "Hold": "धीरे से रोकें",
      "Hold Gently": "धीरे से रोकें",
      "Breathe Out": "साँस बाहर छोड़ें",
      "Ready": "तैयार",
      "Breathe in slowly through your nose (1... 2... 3... 4...)": "नाक से धीरे-धीरे साँस अंदर लें (1... 2... 3... 4...)",
      "Hold softly and relax your shoulders (1... 2... 3... 4...)": "धीरे से रोकें और अपने कंधे ढीले छोड़ें (1... 2... 3... 4...)",
      "Breathe out slowly like blowing a candle (1... 2... 3... 4... 5... 6...)": "मोमबत्ती बुझाने की तरह धीरे-धीरे साँस बाहर छोड़ें (1... 2... 3... 4... 5... 6...)",
      "60-Second Guided 4–4–6 Calm Breathing Reset": "60-सेकंड शांत 4–4–6 श्वास अभ्यास",
      "Tap Start to guide the entire class through 3 slow breathing cycles together.": "पूरी कक्षा के साथ 3 धीमे श्वास चक्र शुरू करने के लिए स्टार्ट दबाएँ।"
    };

    function patchEngine() {
      const eng = global.MindBridgeEngine;
      if (!eng) return;
      if (global.MINDBRIDGE_HI) {
        Object.keys(EXTRA_WS_HI).forEach(k => {
          if (!global.MINDBRIDGE_HI[k]) global.MINDBRIDGE_HI[k] = EXTRA_WS_HI[k];
        });
      }
      if (typeof eng.applyHindiTranslation === "function" && !eng._mdStabilized) {
        const origApply = eng.applyHindiTranslation.bind(eng);
        let locked = false;
        let lastRun = 0;
        let pendingTimer = null;
        eng._mdStabilized = true;
        eng.applyHindiTranslation = function () {
          if (locked) return;
          const now = Date.now();
          const gap = now - lastRun;
          if (gap < 240) {
            if (!pendingTimer) {
              pendingTimer = setTimeout(() => {
                pendingTimer = null;
                eng.applyHindiTranslation();
              }, 260);
            }
            return;
          }
          locked = true;
          lastRun = now;
          try { origApply(); } catch (e) {} finally {
            setTimeout(() => { locked = false; }, 120);
          }
        };
      }
    }
    patchEngine();
    setTimeout(patchEngine, 350);
    setTimeout(patchEngine, 1200);
  }

  function initCloudSync() {
    rebrandLegacyWorksheets();
    stabilizeWorksheetHindi();
    injectTopbarButtons();
    attachHomepageGateInterceptor();

    const info = getPageInfo();
    if (isConfigured()) {
      if (navigator.onLine) {
        ensureFirebaseReady();
        // If Firebase takes >1.6s or user is definitely signed out on a protected page, show gate cleanly
        if (info.isProtected && !hasValidOfflinePass()) {
          setTimeout(() => {
            if (!authResolved && !currentUser) enforceProtectedPageGate();
          }, 1400);
        }
      } else {
        // Offline launch: allow if user has previously authenticated on this device, else gate
        enforceProtectedPageGate();
      }
    }

    global.addEventListener("online", () => {
      if (isConfigured()) {
        ensureFirebaseReady().then(ok => {
          if (ok && currentUser) syncNow(true);
        });
      }
    });
    global.addEventListener("offline", () => {
      updateCloudPill("offline");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initCloudSync, 50));
  } else {
    setTimeout(initCloudSync, 50);
  }

  // Public API hooked automatically by mindbridge-engine.js
  global.MindBridgeCloud = {
    version: "5.7",
    isConfigured,
    isAdmin,
    openModal: openCloudModal,
    openAuthorPanel,
    syncNow,
    getUser: () => currentUser,
    onLocalSave: record => pushSingleSession(record),
    onLocalDelete: id => deleteRemoteSession(id),
    onLocalBulkImport: () => { if (currentUser && navigator.onLine) syncNow(true); }
  };
})(window);
