/** ManoDhriti v5.8 — Modular Application Logic (observation-tools.html) */
(function () {
      "use strict";

      // Generate 4 identical crisp cut-out anonymous slips for Form 06
      (function buildPaperSlips() {
        const grid = document.getElementById("paperSlipsGrid");
        if (!grid) return;
        let bubbles = "";
        for (let i = 0; i <= 10; i++) bubbles += '<span class="scale-bubble">' + i + '</span>';
        let html = "";
        for (let k = 1; k <= 4; k++) {
          html += '<div class="anon-slip">' +
            '<strong>ManoDhriti Private Check-In Slip (DO NOT WRITE YOUR NAME)</strong>' +
            '<div style="display:flex; justify-content:space-between; margin-bottom:6px;">' +
              '<span>Secret 4-Char Code: <b>[ __ __ __ __ ]</b></span>' +
              '<span>Class: ______</span>' +
            '</div>' +
            '<div><b>Stage 2 — BEFORE Session (Circle 0–10):</b></div>' +
            '<div class="scale-row">' + bubbles + '</div>' +
            '<div><b>Stage 5 — AFTER Session (Circle 0–10):</b></div>' +
            '<div class="scale-row">' + bubbles + '</div>' +
            '<div style="margin-top:6px; display:flex; gap:10px; flex-wrap:wrap; font-size:0.74rem;">' +
              '<span>&#9744; Felt Safe</span>' +
              '<span>&#9744; Learned Useful Skill</span>' +
              '<span>&#9744; Want Private Check-In (write code on separate card)</span>' +
            '</div>' +
          '</div>';
        }
        grid.innerHTML = html;
      })();

      // Tab Switching
      document.querySelectorAll(".form-tab").forEach(function (tab) {
        tab.addEventListener("click", function () {
          const target = tab.dataset.form;
          document.querySelectorAll(".form-tab").forEach(function (t) {
            const act = t.dataset.form === target;
            t.classList.toggle("active", act);
            t.setAttribute("aria-selected", act ? "true" : "false");
          });
          document.querySelectorAll(".sheet-panel").forEach(function (p) {
            p.classList.toggle("active", p.id === "form-" + target);
          });
        });
      });

      // Live Ephemeral School Header Updater (Not Stored)
      function syncHeaders() {
        const s = document.getElementById("inpSchool").value.trim() || "School Name";
        const y = document.getElementById("inpYear").value.trim() || "2026–27";
        const c = document.getElementById("inpCounsellor").value.trim() || "School Counselling & Guidance Cell";
        document.querySelectorAll(".dyn-school").forEach(function (el) { el.textContent = s; });
        document.querySelectorAll(".dyn-year").forEach(function (el) { el.textContent = y; });
        document.querySelectorAll(".dyn-counsellor").forEach(function (el) { el.textContent = c; });
      }
      ["inpSchool", "inpYear", "inpCounsellor"].forEach(function (id) {
        document.getElementById(id).addEventListener("input", syncHeaders);
      });

      // Language & Fullscreen
      let localLang = "en";
      window.toggleLanguage = function () {
        localLang = localLang === "en" ? "te" : "en";
        document.querySelectorAll("[data-en][data-te]").forEach(function (el) {
          el.textContent = el.getAttribute("data-" + localLang);
        });
        const btn = document.getElementById("langBtn");
        if (btn) btn.textContent = localLang === "en" ? "EN / తెలుగు" : "తెలుగు / EN";
      };

      document.getElementById("fullscreenBtn").addEventListener("click", function () {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(function () {});
        } else {
          document.exitFullscreen && document.exitFullscreen().catch(function () {});
        }
      });
    })();
