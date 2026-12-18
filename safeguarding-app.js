/** ManoDhriti v5.8 — Modular Application Logic (safeguarding-guide.html) */
(function () {
      "use strict";

      const PATHWAYS = {
        pocso: {
          severityText: "Statutory Mandatory Protocol • POCSO Act 2012",
          severityClass: "sev-critical",
          title: "Sexual Abuse or Exploitation Disclosure (POCSO Act, 2012)",
          lead: "Zero-blame child protection workflow reinforcing statutory reporting to SJPU / Local Police under Section 19 without internal staff investigation.",
          steps: [
            "Pause any group activity calmly (press 'B' for Privacy Curtain if on a smartboard) and move the student to a safe, visible-door private space.",
            "Listen calmly without interrupting, cross-examining, or asking leading questions. Believe the child and affirm zero blame.",
            "Ensure the child's immediate physical safety and ensure they are not left alone with or returned to an alleged perpetrator.",
            "Notify the Principal / Head of Institution and School POCSO / Child Protection Lead immediately (unless either person is the alleged perpetrator—in which case report directly to SJPU / Local Police & Childline 1098).",
            "Report the offence or apprehension to the Special Juvenile Police Unit (SJPU) or local police under Section 19 of the POCSO Act, 2012.",
            "Coordinate with Childline 1098 / District Child Welfare Committee (CWC) for child-friendly shelter, medical, and support guidance (especially critical in residential hostels before contacting home if abuse occurred at home).",
            "Record only brief, objective, factual details (date, time, child's exact words if volunteered, actions taken) in the locked physical Safeguarding Register—never in ordinary counselling notes or browser storage."
          ],
          script: "\"Thank you for trusting me and telling me. You are safe here, and what happened is NEVER your fault—no child is responsible for stopping an adult or older person. I need to share this carefully with the right protective adults whose job is to keep you safe, and I will stay with you while we get help.\"",
          donts: [
            "NEVER conduct an internal school investigation, interrogate the child repeatedly, or hold an informal 'compromise meeting' with the accused.",
            "NEVER promise absolute secrecy—be gently honest that safety requires involving protective authorities.",
            "NEVER disclose the child's name, class, photo, or details to classmates, staff WhatsApp groups, or unauthorised staff (POCSO Section 23).",
            "NEVER imply the child failed by not saying 'No', freezing, or not reporting sooner."
          ],
          inform: [
            "<strong>Mandatory Statutory Recipient:</strong> Special Juvenile Police Unit (SJPU) or Local Police (POCSO Section 19).",
            "<strong>Institutional Escalation:</strong> Principal / Head of Institution & School Child Protection / POCSO Committee.",
            "<strong>Child Support Linkage:</strong> Childline 1098 & Child Welfare Committee (CWC) / District Child Protection Unit (DCPU)."
          ],
          framework: "Protection of Children from Sexual Offences (POCSO) Act, 2012 — Section 19 (Mandatory Reporting to SJPU/Local Police), Section 21 (Penalty for failure to report), Section 23 (Strict media/identity confidentiality), Section 24 (Child-friendly police recording); NCPCR School Safety Guidelines.",
          docRule: "Store strictly in the locked physical Safeguarding Register under restricted access. Keep completely separate from general academic files, browser storage, and routine counselling logs.",
          followUp: "School Safeguarding Lead & Counsellor coordinate non-intrusive wellbeing check-ins, protect classroom dignity, and follow CWC / specialist mental-health care plans."
        },

        selfharm: {
          severityText: "Immediate Safety Critical • Continuous Supervision",
          severityClass: "sev-critical",
          title: "Self-Harm or Suicide-Related Concern",
          lead: "Immediate containment, calm non-judgemental supervision, medical safety check, and warm handover to emergency/clinical care.",
          steps: [
            "Stay calm and ensure continuous one-to-one adult supervision—NEVER leave the student alone in a room, corridor, or hostel dormitory.",
            "Check for any immediate physical injury or ingestion; if present, summon the campus nurse/medical officer and call Ambulance 108 / Emergency 112 immediately.",
            "Listen warmly without lecturing, scolding, or dismissing distress as 'attention-seeking'. Remove access to any sharp objects or immediate means quietly.",
            "Inform the Principal / Head of Institution and Hostel Warden (for residential students) immediately so emergency supervision and transport are ready.",
            "Contact Tele-MANAS (14416) for immediate clinical crisis guidance and arrange urgent evaluation by a qualified medical doctor / psychiatrist.",
            "Notify Parents / Guardians calmly and arrange safe, supervised handover (unless home abuse is disclosed—in which case coordinate with Principal & Childline 1098 / CWC first).",
            "Document factual risk actions and handover details in the locked physical Safeguarding Register; plan a structured re-entry check-in after medical clearance."
          ],
          script: "\"I am really glad you told me how heavy things feel right now. You do not have to carry this alone. My first priority is keeping you safe, so I am going to stay right here with you while we bring in medical and family support to help you through this.\"",
          donts: [
            "NEVER leave a distressed or suicidal student alone—not even for two minutes to make a phone call.",
            "NEVER shame, lecture about 'exams/parents' sacrifices', or ask them to 'just promise not to do it'.",
            "NEVER attempt solo clinical suicide therapy inside school when acute risk requires medical/psychiatric evaluation.",
            "NEVER share the incident with peers or discuss it in front of the class."
          ],
          inform: [
            "<strong>Immediate Medical / Crisis Support:</strong> Campus Nurse / Medical Officer, Ambulance 108 (if injured), Tele-MANAS 14416.",
            "<strong>School Leadership:</strong> Principal / Head of Institution & Hostel Warden (residential safety).",
            "<strong>Family Handover:</strong> Parent / Legal Guardian (with safety check for home abuse)."
          ],
          framework: "National Suicide Prevention Strategy (MoHFW); NIMHANS SAMVAD Child & Adolescent Crisis Protocols; Tele-MANAS (14416) escalation standards.",
          docRule: "Log factual observations, time of supervision handover, persons notified, and external clinical referral in the locked physical Safeguarding Register only.",
          followUp: "Coordinate post-discharge return-to-school check-ins with parents, medical officer, and Principal; monitor gently without isolating or stigmatising the student."
        },

        immediate: {
          severityText: "Immediate Safety Critical • Act Within Seconds",
          severityClass: "sev-critical",
          title: "Immediate Physical Safety or Medical Emergency",
          lead: "Rapid physical protection, first-aid/ambulance activation, and calm crowd containment for acute campus or hostel emergencies.",
          steps: [
            "Prioritise immediate physical safety: move the student and nearby classmates away from the hazard or unsafe area immediately.",
            "Call Emergency Services (112) or Ambulance (108) without waiting for administrative paperwork if life, limb, or breathing is at risk.",
            "Alert the Campus Nurse / Medical Officer, Principal, and Hostel Warden immediately using a runner or phone so you do not leave an injured student unattended.",
            "Assign a calm teacher to lead unaffected students away and keep them grounded so crowds do not gather or record videos on phones.",
            "Hand over clearly to medical/emergency personnel with observed facts (time, visible symptoms, known allergies/medical history if on school record).",
            "Notify Parents / Guardians via the Principal's office once immediate medical care is underway.",
            "Offer optional calm group debriefing later if classmates witnessed a frightening event."
          ],
          script: "\"Everyone step back calmly so we have clear space. [Teacher name], please guide the class to the next room. Help is on the way right now—stay still and breathe slowly with me.\"",
          donts: [
            "NEVER delay calling 108 / 112 while waiting for written approval.",
            "NEVER allow bystanders to crowd around or film an injured or distressed student.",
            "NEVER administer unprescribed medication outside qualified medical staff protocols."
          ],
          inform: [
            "<strong>Emergency Services:</strong> 112 (Emergency / Police) and/or 108 (Ambulance).",
            "<strong>Campus Response:</strong> Medical Officer / Nurse, Principal, and Hostel Warden.",
            "<strong>Family:</strong> Parent / Legal Guardian via school administration."
          ],
          framework: "NDMA National School Safety Policy Guidelines; EMRS / CBSE Campus Emergency Medical Response SOPs.",
          docRule: "Record incident time, emergency calls placed, medical handover, and guardian notification in the official School Incident / Medical Log.",
          followUp: "Check on the student's recovery and provide quiet psychological first aid to any student witnesses who appear shaken."
        },

        violence: {
          severityText: "Safety-Critical • De-Escalate & Protect",
          severityClass: "sev-critical",
          title: "Violence, Weapons or Serious Threats",
          lead: "Protect physical safety of all students first, de-escalate non-punitively where safe, and escalate credible threats formally.",
          steps: [
            "Protect physical safety immediately: separate involved students into calm, supervised spaces with two adults present—never step between armed individuals alone.",
            "If a weapon is present or severe physical harm is imminent, evacuate nearby students immediately and call Police 112 + Principal.",
            "Keep voice low, slow, and non-threatening; avoid shouting, physical restraint (unless strictly necessary to prevent imminent severe injury), or public humiliation.",
            "Arrange immediate medical check for any student who sustained physical injury.",
            "Notify the Principal, Hostel Warden (if residential), and School Discipline / Safety Committee for formal factual inquiry.",
            "Ensure any targeted student has a clear campus & hostel safety plan (safe dormitory supervision, mess/corridor transitions).",
            "Coordinate restorative/counselling support and guardian communication after immediate safety is secured."
          ],
          script: "\"Stop right here and step back. Nobody is getting hurt in this room. Both of you will get a fair chance to speak separately—first, take a step back and walk with us to calm down.\"",
          donts: [
            "NEVER use corporal punishment, slapping, or public shaming (strictly prohibited under RTE Act Section 17).",
            "NEVER force the aggressor and victim into the same room immediately to 'shake hands'.",
            "NEVER ignore credible threats of future violence or hostel retaliation."
          ],
          inform: [
            "<strong>Immediate Danger / Weapons:</strong> Police 112 & Principal.",
            "<strong>Campus Safety:</strong> Principal, Hostel Warden, and Campus Medical Officer (if any injury).",
            "<strong>Follow-Up:</strong> Parents / Guardians of involved students through school leadership."
          ],
          framework: "Right of Children to Free and Compulsory Education (RTE) Act, 2009 — Section 17 (Prohibition of physical punishment & mental harassment); NCPCR Safety Guidelines; Bharatiya Nyaya Sanhita (where criminal assault occurs).",
          docRule: "Keep objective behavioural facts in the School Safety / Incident Register; separate individual emotional support notes into the locked physical register.",
          followUp: "Monitor hostel and classroom safety for at least 2–4 weeks to prevent retaliation and provide anger/impulse support where appropriate."
        },

        bullying: {
          severityText: "School Statutory Protocol • CBSE Acad.-17/2015",
          severityClass: "sev-statutory",
          title: "Severe Bullying, Ragging or Peer Victimisation",
          lead: "Structured anti-bullying and hostel anti-ragging response protecting the targeted student while upholding the Zero-Branding principle.",
          steps: [
            "Meet the targeted student privately first; validate their courage in speaking up and assess immediate hostel/classroom safety.",
            "Check whether the incident involves sexualised harassment (if yes, switch immediately to the POCSO Section 19 pathway) or physical assault/ragging.",
            "Inform the Principal and the School Anti-Bullying Committee (constituted under CBSE Circular No. Acad.-17/2015) promptly.",
            "Interview witnesses and involved peers separately and calmly—focus on specific behaviours and harm caused rather than permanent labels.",
            "Put immediate protective supervision in place in hotspot areas (hostel corridors, mess queue, washrooms, evening prep).",
            "Notify Parents / Guardians of both targeted and perpetrating students with factual, constructive communication.",
            "Provide supportive counselling for the targeted student AND structured empathy/behavioural accountability counselling for the student who bullied (Zero-Branding principle)."
          ],
          script: "\"Thank you for telling me—reporting repeated hurt is protecting yourself, never 'snitching'. You deserve to feel safe in class and the hostel. Let's map out where this happens and put adult supervision in place right away.\"",
          donts: [
            "NEVER tell a targeted student to 'just ignore it', 'toughen up', or 'fight back'.",
            "NEVER conduct public confrontation between target and bully in front of classmates.",
            "NEVER permanently brand any student as 'a hopeless bully'—address the behaviour firmly while giving guided pathways to change."
          ],
          inform: [
            "<strong>Institutional Committee:</strong> Principal & School Anti-Bullying Committee (CBSE Acad.-17/2015).",
            "<strong>Campus Supervision:</strong> Hostel Warden / Class Teachers covering identified hotspots.",
            "<strong>Family:</strong> Parents / Guardians of involved students."
          ],
          framework: "CBSE Circular No. Acad.-17/2015 (Guidelines for Prevention of Bullying & Ragging in Schools); RTE Act Section 17; KiVa & Restorative School Safety principles.",
          docRule: "Document incident category, protective steps, and follow-up review date in the Anti-Bullying Committee Register; avoid storing names in ManoDhriti browser storage.",
          followUp: "Schedule a 7-day and 21-day private check-in with the targeted student to confirm the bullying has fully stopped and no retaliation occurred."
        },

        cyber: {
          severityText: "Digital Safeguarding • Correct Route Distinction",
          severityClass: "sev-urgent",
          title: "Cyberbullying, Online Grooming or Financial Cyber Fraud",
          lead: "Evidence preservation and legally accurate routing distinguishing cyberbullying/CSAM from financial cyber fraud (1930).",
          steps: [
            "Reassure the student calmly—never scold them for using a phone or social media, or they may hide crucial evidence.",
            "Preserve digital evidence BEFORE blocking: take clear screenshots showing usernames, URLs, phone numbers, dates, and messages—do NOT delete chats or reply in anger.",
            "Check immediately for Online Sexual Exploitation, sextortion, or morphed intimate images (CSAM): if present, treat as a POCSO Section 19 matter and report to SJPU / Local Police immediately.",
            "Help the student block the account, tighten privacy settings, and stop all contact with the harasser.",
            "Route accurately: report cyberbullying, harassment, impersonation, or CSAM via the National Cyber Crime Reporting Portal (cybercrime.gov.in) and inform Parents & Principal.",
            "If financial cyber fraud occurred (UPI scam, OTP theft, gaming recharge extortion), call 1930 immediately and log a complaint on cybercrime.gov.in to freeze transactions.",
            "Provide emotional check-in support and monitor offline school/hostel spillover (peer teasing or rumours)."
          ],
          script: "\"You did the right thing by showing an adult instead of handling this alone. Do not reply to them and do not delete the messages yet—first we will preserve clean screenshots safely, block them, and report this through the official portal.\"",
          donts: [
            "NEVER tell students that 1930 is a general cyberbullying helpline—1930 is specifically for financial cyber fraud.",
            "NEVER forward or store intimate/morphed images of a minor on personal phones or staff WhatsApp groups (this itself is a serious offence under POCSO & IT Act).",
            "NEVER delete abusive threads before official evidence preservation unless instructed by police."
          ],
          inform: [
            "<strong>Harassment / Impersonation / CSAM:</strong> National Cyber Crime Portal (<code>cybercrime.gov.in</code>), Principal, Parents, and SJPU/Police (mandatory if sexual exploitation of a minor).",
            "<strong>Financial Cyber Fraud Only:</strong> Helpline <strong>1930</strong> + <code>cybercrime.gov.in</code>."
          ],
          framework: "NCERT Cyber Safety & Security Guidelines; Information Technology Act (Sec. 66E, 67B); POCSO Act 2012 (for online child sexual abuse); MHA Citizen Financial Cyber Fraud Reporting System (1930).",
          docRule: "Note only factual reporting reference numbers and support actions in the locked Safeguarding Register; never save student screenshots on shared smartboards.",
          followUp: "Check in after 1 week to ensure digital harassment has not moved offline into school or hostel peer circles."
        },

        distress: {
          severityText: "Tier-3 Clinical Escalation • Scope Boundary",
          severityClass: "sev-statutory",
          title: "Severe Emotional Distress or External Specialist Referral",
          lead: "Recognising when student needs exceed Tier-1/Tier-2 school counselling and executing a warm, stigma-free specialist handover.",
          steps: [
            "Provide calm, private psychological first aid: grounding, water, quiet room, and unhurried listening without pushing for rapid disclosure.",
            "Check first for any acute self-harm risk or abuse disclosure (if present, switch immediately to Self-Harm or POCSO protocol).",
            "Identify indicators requiring qualified clinical referral: persistent severe low mood or panic interfering with sleep/eating/class for >2 weeks, suspected trauma, psychosis/disorientation, substance dependence, or suspected neurodevelopmental needs.",
            "Explain the referral to the student and Parents / Guardians in warm, normalising language—framing a doctor or clinical psychologist as a specialist helper, never a punishment or label.",
            "Share verified, affordable Indian referral routes: District Mental Health Programme (DMHP / Government Hospital Psychiatry), Tele-MANAS (14416), NMBA (14446 for substance use), or NCERT Manodarpan (8448440632).",
            "Obtain informed Parent / Guardian consent and coordinate with the Principal / Campus Medical Officer for safe travel and appointment continuity.",
            "Log only a coded 'External Referral' status in your Zero-PII Tracker (dashboard.html) while keeping confidential referral letters in the locked physical file."
          ],
          script: "\"What you are going through deserves deeper specialist support than a 30-minute school check-in can give. Just like we see a specialist doctor for a persistent fever, connecting with a trained mental health professional gives you the right care—and I will help you and your family take that step.\"",
          donts: [
            "NEVER diagnose a student with depression, anxiety disorder, ADHD, autism, or trauma from classroom checklists or informal talks.",
            "NEVER recommend or alter psychiatric medications.",
            "NEVER discuss a student's external mental-health referral in staff rooms or among peers."
          ],
          inform: [
            "<strong>Family & Consent:</strong> Parents / Legal Guardians (essential for clinical appointments for minors).",
            "<strong>Institutional Coordination:</strong> Principal & Campus Medical Officer (on a strict need-to-know basis).",
            "<strong>External Services:</strong> DMHP District Hospital, Tele-MANAS (14416), NMBA (14446), or licensed Clinical Psychologist / Psychiatrist."
          ],
          framework: "NEP 2020 Multi-Tiered Student Wellbeing Framework; CBSE SASHAKT Counsellors' Manual (2024); Mental Healthcare Act, 2017 (Rights of Minors); NIMHANS SAMVAD Guidelines.",
          docRule: "Keep referral copies and guardian consent forms strictly in the locked physical school file. Use only anonymised coded status in browser tracking.",
          followUp: "Check in gently with the guardian (with consent) after 2 weeks to confirm the family reached specialist care and adjust classroom/exam accommodations if recommended."
        }
      };

      let activePathway = "pocso";
      let localLang = "en";

      function renderPathway(key) {
        const p = PATHWAYS[key] || PATHWAYS.pocso;
        activePathway = key;

        const sev = document.getElementById("pwSeverity");
        sev.textContent = p.severityText;
        sev.className = "severity-badge " + p.severityClass;

        document.getElementById("pwTitle").textContent = p.title;
        document.getElementById("pwLead").textContent = p.lead;
        document.getElementById("pwScript").textContent = p.script;
        document.getElementById("pwFramework").textContent = p.framework;
        document.getElementById("pwDocRule").textContent = p.docRule;
        document.getElementById("pwFollowUp").textContent = p.followUp;

        document.getElementById("pwDontList").innerHTML = p.donts.map(function (d) { return "<li>" + d + "</li>"; }).join("");
        document.getElementById("pwInformList").innerHTML = p.inform.map(function (i) { return "<li>" + i + "</li>"; }).join("");

        const ul = document.getElementById("pwChecklist");
        ul.innerHTML = p.steps.map(function (st, idx) {
          return '<li class="step-item" data-step="' + idx + '">' +
            '<input type="checkbox" id="sgChk_' + idx + '" aria-label="Mark step ' + (idx + 1) + ' complete" />' +
            '<span><strong>Step ' + (idx + 1) + ':</strong> ' + st + '</span>' +
          '</li>';
        }).join("");

        ul.querySelectorAll(".step-item").forEach(function (li) {
          const chk = li.querySelector('input[type="checkbox"]');
          li.addEventListener("click", function (e) {
            if (e.target !== chk) chk.checked = !chk.checked;
            li.classList.toggle("checked", chk.checked);
            updateProgress();
          });
        });

        updateProgress();
      }

      function updateProgress() {
        const all = document.querySelectorAll("#pwChecklist input[type='checkbox']");
        const done = Array.from(all).filter(function (c) { return c.checked; }).length;
        document.getElementById("checkProgress").textContent = done + " / " + all.length + " completed";
      }

      document.querySelectorAll(".pathway-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          document.querySelectorAll(".pathway-btn").forEach(function (b) {
            const act = b === btn;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", act ? "true" : "false");
          });
          renderPathway(btn.dataset.pathway);
        });
      });

      document.getElementById("resetChecksBtn").addEventListener("click", function () {
        document.querySelectorAll("#pwChecklist .step-item").forEach(function (li) {
          li.classList.remove("checked");
          const chk = li.querySelector('input[type="checkbox"]');
          if (chk) chk.checked = false;
        });
        updateProgress();
      });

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

      renderPathway("pocso");
    })();
