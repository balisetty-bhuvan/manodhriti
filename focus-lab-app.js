/** ManoDhriti FocusLab Pro v5.8 — 6 Interactive Classroom Cognitive Games */
"use strict";

    /* =========================================================================
       1. TRILINGUAL I18N ENGINE (EN | తెలుగు | हिन्दी) — 100% OFFLINE
       ========================================================================= */
    const LANG_KEY = "mindbridge_lang_v3";
    let currentLang = "en";
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "te" || saved === "hi") currentLang = saved;
    } catch (e) {}

    const UI = {
      en: {
        mindbridge: "ManoDhriti", hub: "Hub", debrief: "Debrief",
        soundOn: "Sound On", soundOff: "Sound Off", fullscreen: "Fullscreen", exitFull: "Exit Full",
        close: "✕ Close", subtitleHub: "Classroom Cognitive Activities (6 Games)",
        chooseTitle: "Choose a Classroom Cognitive Activity",
        chooseSub: "Built for large classroom smartboards & group executive-function exercises — 100% offline-ready.",
        tipHtml: "💡 Tip: Tap <strong>Fullscreen</strong> for maximum back-bench visibility, or press <strong>B</strong> anytime for Privacy Curtain.",
        scopeHtml: "<strong>Non-Diagnostic Classroom Skill Lab:</strong> These six interactive games spark discussion on attention, working memory, impulse control, and study habits. Performance here is <strong>NOT</strong> a clinical test for ADHD or learning disabilities, and zero individual student scores are stored.",
        launch: "Launch Activity", getReady: "Get Ready", settings: "⚙ Settings", back: "← Back",
        playAgain: "↻ Play Again", pause: "⏸ Pause", resume: "▶ Resume", nextWord: "Next Word →",
        facLabel: "Facilitator Instructions", openDebrief: "📘 Open Classroom Debrief",
        curtainMsg: "Screen paused. Take one slow breath together before resuming.",
        curtainHint: "Tap anywhere or press B / Esc to resume",
        colors: { RED: "RED", BLUE: "BLUE", GREEN: "GREEN", YELLOW: "YELLOW", ORANGE: "ORANGE", PURPLE: "PURPLE", WHITE: "WHITE", BLACK: "BLACK", TEAL: "TEAL", AMBER: "AMBER", PLUM: "PLUM" },
        shapes: { Circle: "Circle", Square: "Square", Triangle: "Triangle", Star: "Star", Diamond: "Diamond", Hexagon: "Hexagon" },
        cards: {
          stroop: { title: "Stroop Color Challenge", skill: "Selective Attention & Impulse Control", desc: "Say or tap the INK COLOR, not the written word. Supports Class Callout or Smartboard Tap mode, auto-pace timer, Dark/Light card, and Answer Key." },
          shapeFlash: { title: "Shape & Color Flash", skill: "Working Memory & Span", desc: "Colored geometric shapes flash one by one. Students observe silently, then write the Forward or Reverse sequence during the live Recall Timer." },
          targetSpotter: { title: "Target Spotter (Go / No-Go)", skill: "Sustained Attention & Vigilance", desc: "Track a target shape/letter or 1-Back matches across a timed stream. Reveal exact match count and highlighted hit timeline at the end." },
          memoryMatrix: { title: "Memory Matrix Grid", skill: "Visual-Spatial Memory", desc: "Memorize glowing tiles on a coordinate grid (A1, B2…). Recall by tapping the smartboard or calling coordinates from seats, with +1 Tile level-up." },
          schulte: { title: "Schulte Table", skill: "Concentration & Visual Scanning", desc: "Locate 1–16 or 1–25 in order as fast as possible. Includes Red Center Focus Dot, Color Distractor, manual + tap stopwatch, and Class Best time." },
          ruleSwitch: { title: "Rule-Switch Card Sorter", skill: "Cognitive Flexibility & Set-Shifting", desc: "Sort cards by Shape, Colour, or Count—then adapt instantly when the yellow Active Rule switches mid-round! Tracks Same-Rule vs. Switch accuracy." }
        }
      },
      te: {
        mindbridge: "మనోధృతి", hub: "హబ్", debrief: "చర్చా గైడ్",
        soundOn: "శబ్దం ON", soundOff: "శబ్దం OFF", fullscreen: "ఫుల్ స్క్రీన్", exitFull: "బయటకు",
        close: "✕ మూసివేయి", subtitleHub: "తరగతి ఏకాగ్రత & మేధో అభ్యాసాలు (6 గేమ్స్)",
        chooseTitle: "తరగతి అభ్యాసాన్ని ఎంచుకోండి",
        chooseSub: "స్మార్ట్‌బోర్డ్ మరియు గ్రూప్ ఏకాగ్రత సెషన్ల కోసం — 100% ఆఫ్‌లైన్ సిద్ధంగా.",
        tipHtml: "💡 సూచన: వెనుక బెంచీ విద్యార్థులకు స్పష్టంగా కనిపించడానికి <strong>ఫుల్ స్క్రీన్</strong> నొక్కండి (స్క్రీన్ దాచడానికి <strong>B</strong>).",
        scopeHtml: "<strong>క్లినికల్ పరీక్ష కాదు — నైపుణ్య ల్యాబ్:</strong> ఈ ఆరు గేమ్స్ ఏకాగ్రత, జ్ఞాపకశక్తి మరియు చదువు అలవాట్లపై చర్చ కోసం మాత్రమే. ఇవి ADHD లేదా అభ్యాస లోపాల నిర్ధారణ పరీక్షలు కావు; విద్యార్థుల వ్యక్తిగత స్కోర్లు సేవ్ చేయబడవు.",
        launch: "గేమ్ ప్రారంభించు", getReady: "సిద్ధంగా ఉండండి", settings: "⚙ సెట్టింగ్స్", back: "← వెనుకకు",
        playAgain: "↻ మళ్ళీ ఆడు", pause: "⏸ ఆపు", resume: "▶ కొనసాగించు", nextWord: "తదుపరి పదం →",
        facLabel: "ఫెసిలిటేటర్ సూచనలు", openDebrief: "📘 తరగతి చర్చా ప్రశ్నలు",
        curtainMsg: "స్క్రీన్ తాత్కాలికంగా ఆపబడింది. కొనసాగించే ముందు ఒక ప్రశాంత శ్వాస తీసుకోండి.",
        curtainHint: "కొనసాగించడానికి ఎక్కడైనా నొక్కండి లేదా B / Esc నొక్కండి",
        colors: { RED: "ఎరుపు", BLUE: "నీలం", GREEN: "ఆకుపచ్చ", YELLOW: "పసుపు", ORANGE: "నారింజ", PURPLE: "ఊదా", WHITE: "తెలుపు", BLACK: "నలుపు", TEAL: "నీలపు-పచ్చ", AMBER: "పసుపు-గోధుమ", PLUM: "ఊదా" },
        shapes: { Circle: "వృత్తం", Square: "చతురస్రం", Triangle: "త్రిభుజం", Star: "నక్షత్రం", Diamond: "వజ్రం", Hexagon: "షడ్భుజి" },
        cards: {
          stroop: { title: "స్ట్రూప్ రంగు-పదం సవాలు", skill: "ఎంపిక ఏకాగ్రత & ఆవేగ నియంత్రణ", desc: "రాసిన పదాన్ని కాకుండా ఇంక్ రంగును చెప్పండి లేదా నొక్కండి. క్లాస్ కాల్-అవుట్ & ట్యాప్ మోడ్, ఆటో టైమర్, డార్క్/లైట్ కార్డ్ & ఆన్సర్ కీ." },
          shapeFlash: { title: "ఆకారం & రంగు ఫ్లాష్", skill: "వర్కింగ్ మెమరీ & స్మరణ", desc: "రంగుల ఆకారాలు ఒక్కొక్కటిగా మెరుస్తాయి. నిశ్శబ్దంగా గమనించి, లైవ్ రీకాల్ టైమర్‌లో క్రమంగా (లేదా తిరగవేసి) నోట్‌బుక్‌లో రాయండి." },
          targetSpotter: { title: "టార్గెట్ స్పాటర్ (గో / నో-గో)", skill: "నిరంతర ఏకాగ్రత & అప్రమత్తత", desc: "వేగంగా వచ్చే ఆకారాలు/అక్షరాలలో లక్ష్యాన్ని లేదా 1-బ్యాక్ పునరావృతాన్ని గుర్తించండి. చివర ఖచ్చితమైన సంఖ్య & టైమ్‌లైన్ చూడండి." },
          memoryMatrix: { title: "మెమరీ మ్యాట్రిక్స్ గ్రిడ్", skill: "దృశ్య-స్థాన జ్ఞాపకశక్తి", desc: "A1, B2 కోఆర్డినేట్ గ్రిడ్‌లో వెలిగిన గడులను గుర్తుంచుకుని స్మార్ట్‌బోర్డ్‌పై నొక్కండి లేదా స్థానాల నుండి చెప్పండి." },
          schulte: { title: "షుల్టే టేబుల్", skill: "ఏకాగ్రత & దృశ్య వేగం", desc: "1–16 లేదా 1–25 అంకెలను క్రమంగా వేగంగా గుర్తించండి. ఎరుపు కేంద్ర బిందువు, రంగుల జోక్యం, స్టాప్‌వాచ్ & క్లాస్ బెస్ట్ సమయం." },
          ruleSwitch: { title: "నియమ మార్పిడి కార్డ్ సార్టర్", skill: "ఆలోచనా సౌలభ్యం & మార్పిడి", desc: "ఆకారం, రంగు లేదా సంఖ్య ప్రకారం ఎంచుకోండి — మధ్యలో నియమం మారినప్పుడు వెంటనే ఆలోచనను మార్చుకోండి!" }
        }
      },
      hi: {
        mindbridge: "मनोधृति", hub: "हब", debrief: "चर्चा गाइड",
        soundOn: "ध्वनि ON", soundOff: "ध्वनि OFF", fullscreen: "फुल स्क्रीन", exitFull: "बाहर निकलें",
        close: "✕ बंद करें", subtitleHub: "कक्षा एकाग्रता एवं संज्ञानात्मक खेल (6 खेल)",
        chooseTitle: "कक्षा गतिविधि चुनें",
        chooseSub: "बड़े स्मार्टबोर्ड और सामूहिक एकाग्रता अभ्यास के लिए — 100% ऑफ़लाइन सक्षम।",
        tipHtml: "💡 सुझाव: पीछे बैठे छात्रों को स्पष्ट दिखने के लिए <strong>फुल स्क्रीन</strong> दबाएँ (स्क्रीन छिपाने हेतु <strong>B</strong> दबाएँ)।",
        scopeHtml: "<strong>गैर-नैदानिक कक्षा कौशल लैब:</strong> ये छह इंटरैक्टिव खेल ध्यान, वर्किंग मेमोरी, आवेग नियंत्रण और पढ़ाई की आदतों पर चर्चा के लिए हैं। यहाँ का प्रदर्शन ADHD या सीखने की कठिनाइयों की चिकित्सीय जाँच नहीं है और कोई व्यक्तिगत स्कोर सेव नहीं होता।",
        launch: "गतिविधि शुरू करें", getReady: "तैयार हो जाएँ", settings: "⚙ सेटिंग्स", back: "← पीछे",
        playAgain: "↻ फिर खेलें", pause: "⏸ रोकें", resume: "▶ जारी रखें", nextWord: "अगला शब्द →",
        facLabel: "मार्गदर्शक निर्देश", openDebrief: "📘 कक्षा चर्चा प्रश्न खोलें",
        curtainMsg: "स्क्रीन अस्थायी रूप से रोकी गई है। फिर से शुरू करने से पहले एक गहरी शांत साँस लें।",
        curtainHint: "जारी रखने के लिए कहीं भी टैप करें या B / Esc दबाएँ",
        colors: { RED: "लाल", BLUE: "नीला", GREEN: "हरा", YELLOW: "पीला", ORANGE: "नारंगी", PURPLE: "बैंगनी", WHITE: "सफ़ेद", BLACK: "काला", TEAL: "हरा-नीला", AMBER: "अंबर", PLUM: "बैंगनी" },
        shapes: { Circle: "वृत्त", Square: "वर्ग", Triangle: "त्रिभुज", Star: "तारा", Diamond: "हीरा", Hexagon: "षट्भुज" },
        cards: {
          stroop: { title: "स्ट्रूप रंग-शब्द चुनौती", skill: "चयनित ध्यान व आवेग नियंत्रण", desc: "लिखे शब्द को छोड़कर स्याही का रंग बोलें या टैप करें। क्लास कॉल-आउट व टैप मोड, ऑटो टाइमर, डार्क/लाइट कार्ड और उत्तर कुंजी।" },
          shapeFlash: { title: "आकृति व रंग फ़्लैश", skill: "वर्किंग मेमोरी व स्मरण", desc: "रंगीन आकृतियाँ एक-एक करके चमकती हैं। चुपचाप देखें और लाइव रिकॉल टाइमर के दौरान सीधा या उल्टा क्रम कॉपी में लिखें।" },
          targetSpotter: { title: "टारगेट स्पॉटर (गो / नो-गो)", skill: "निरंतर ध्यान व सतर्कता", desc: "तेज़ क्रम में तय आकृति/अक्षर या 1-बैक मिलान पहचानें। अंत में सटीक गिनती और हाइलाइट की गई टाइमलाइन देखें।" },
          memoryMatrix: { title: "मेमोरी मैट्रिक्स ग्रिड", skill: "दृश्य-स्थानिक स्मृति", desc: "A1, B2 कोऑर्डिनेट ग्रिड में चमकने वाले बॉक्स याद रखें और स्मार्टबोर्ड पर टैप करें या सीट से बोलें।" },
          schulte: { title: "शुल्टे टेबल (Schulte Table)", skill: "एकाग्रता व तेज़ दृश्य खोज", desc: "1–16 या 1–25 क्रम में तेज़ी से खोजें। लाल केंद्र बिंदु, रंग भटकाव मोड, लाइव स्टॉपवॉच और कक्षा का सर्वश्रेष्ठ समय।" },
          ruleSwitch: { title: "नियम-परिवर्तन कार्ड सॉर्टर", skill: "मानसिक लचीलापन व अनुकूलन", desc: "आकृति, रंग या संख्या के अनुसार चुनें—और बीच राउंड में नियम बदलते ही तुरंत अपनी रणनीति बदलें!" }
        }
      }
    };

    function T() { return UI[currentLang] || UI.en; }
    function tColor(name) { return (T().colors && T().colors[name.toUpperCase()]) || name; }
    function tShape(name) { return (T().shapes && T().shapes[name]) || name; }

    function setLang(lang) {
      if (lang !== "en" && lang !== "te" && lang !== "hi") lang = "en";
      currentLang = lang;
      document.documentElement.lang = lang;
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      document.querySelectorAll(".lang-opt").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
      syncHeaderLabels();
      // Re-render current screen cleanly
      if (currentView === "home") renderHomeHub();
      else openActivity(currentView, true);
    }

    function syncHeaderLabels() {
      const t = T();
      document.getElementById("lbl-mindbridge").textContent = t.mindbridge;
      document.getElementById("lbl-hub").textContent = t.hub;
      document.getElementById("lbl-debrief").textContent = t.debrief;
      document.getElementById("sound-label").textContent = SoundFX.enabled ? t.soundOn : t.soundOff;
      document.getElementById("fs-label").textContent = document.fullscreenElement ? t.exitFull : t.fullscreen;
      document.getElementById("lbl-close-modal").textContent = t.close;
      document.getElementById("curtain-msg").textContent = t.curtainMsg;
      document.getElementById("curtain-hint").textContent = t.curtainHint;
      if (currentView === "home") {
        document.getElementById("header-subtitle").textContent = t.subtitleHub;
      } else if (t.cards[currentView]) {
        document.getElementById("header-subtitle").textContent = t.cards[currentView].title + " • " + t.cards[currentView].skill;
      }
    }

    /* =========================================================================
       2. WEB AUDIO SOUND ENGINE (ZERO EXTERNAL FILES)
       ========================================================================= */
    const SoundFX = {
      enabled: true,
      ctx: null,
      init() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      },
      playTone(freq, duration = 0.12, type = "sine", volume = 0.18) {
        if (!this.enabled) return;
        try {
          this.init();
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
          gain.gain.setValueAtTime(volume, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start();
          osc.stop(this.ctx.currentTime + duration);
        } catch (e) {}
      },
      countdown() { this.playTone(520, 0.14, "sine", 0.2); },
      go()        { this.playTone(880, 0.25, "triangle", 0.22); },
      tick()      { this.playTone(660, 0.08, "sine", 0.14); },
      tap()       { this.playTone(740, 0.07, "sine", 0.16); },
      switchCue() { this.playTone(620, 0.11, "triangle", 0.22); setTimeout(() => this.playTone(930, 0.18, "triangle", 0.22), 110); },
      error()     { this.playTone(220, 0.18, "sawtooth", 0.12); },
      finish() {
        if (!this.enabled) return;
        this.playTone(523.25, 0.15, "triangle", 0.2);
        setTimeout(() => this.playTone(659.25, 0.15, "triangle", 0.2), 140);
        setTimeout(() => this.playTone(783.99, 0.32, "triangle", 0.22), 280);
      }
    };

    function toggleSound() {
      SoundFX.enabled = !SoundFX.enabled;
      document.getElementById("sound-icon").textContent = SoundFX.enabled ? "🔊" : "🔇";
      syncHeaderLabels();
      if (SoundFX.enabled) SoundFX.tap();
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)?.call(document.documentElement)?.catch?.(() => {});
      } else {
        (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
      }
    }
    document.addEventListener("fullscreenchange", syncHeaderLabels);

    function toggleCurtain() {
      const c = document.getElementById("privacy-curtain");
      c.classList.toggle("open");
    }

    /* =========================================================================
       3. CLASSROOM DEBRIEF CONTENT (ALL 6 GAMES, TRILINGUAL)
       ========================================================================= */
    const DEBRIEFS = {
      stroop: {
        en: {
          concept: "Selective Attention & Automatic Interference (Stroop Effect): Reading a word is an automatic over-practised habit, whereas naming ink colour demands deliberate prefrontal filtering.",
          qs: [
            "Why did your brain slow down or almost slip on mismatched ink words?",
            "During hostel evening prep or class, what acts like the 'automatic word' pulling your eyes off the textbook?",
            "How much did accuracy improve when we slowed down by just half a second?"
          ],
          transfer: "Selective attention is limited—removing distractions from sight (phone in bag, quiet corner) beats trying to fight them with willpower alone."
        },
        te: {
          concept: "ఎంపిక ఏకాగ్రత & ఆటోమేటిక్ జోక్యం (స్ట్రూప్ ప్రభావం): పదాలు చదవడం మనకు అలవాటైన ఆటోమేటిక్ చర్య, కానీ ఇంక్ రంగును గుర్తించడానికి మెదడు ప్రత్యేకంగా దృష్టిని వడపోయాలి.",
          qs: [
            "విరుద్ధ రంగు పదాల వద్ద మీ మెదడు ఎందుకు నెమ్మదించింది లేదా పొరబడింది?",
            "హాస్టల్ సాయంత్రం చదువులో పుస్తకం నుండి మీ దృష్టిని లాగే 'ఆటోమేటిక్ పదం' ఏమిటి?",
            "సమాధానం చెప్పే ముందు అర సెకను ఆగితే ఖచ్చితత్వం ఎలా పెరిగింది?"
          ],
          transfer: "మన ఏకాగ్రత పరిమితమైనది — దృష్టి మళ్లించే వాటిని కంటి ఎదుట నుండి తీసేయడం (ఫోన్ దూరంగా ఉంచడం, ప్రశాంత బల్ల) ఉత్తమ అలవాటు."
        },
        hi: {
          concept: "चयनित ध्यान व स्वचालित हस्तक्षेप (स्ट्रूप प्रभाव): शब्द पढ़ना एक गहरी स्वचालित आदत है, जबकि स्याही का रंग बताना जानबूझकर ध्यान नियंत्रित करने की माँग करता है।",
          qs: [
            "अलग रंग वाले शब्दों पर आपका दिमाग क्यों धीमा पड़ा या फिसल गया?",
            "हॉस्टल की शाम की पढ़ाई या कक्षा में कौन सी चीज़ किताब से आपकी नज़र खींच लेती है?",
            "बस आधा सेकंड रुककर बोलने से सटीकता में कितना सुधार हुआ?"
          ],
          transfer: "चयनित ध्यान सीमित है—ध्यान भटकाने वाली चीज़ों को नज़र से दूर रखना (फ़ोन बैग में, शांत डेस्क) केवल इच्छाशक्ति से लड़ने से बेहतर है।"
        }
      },
      shapeFlash: {
        en: {
          concept: "Working Memory Scratchpad: Our mental workspace holds ~4 active chunks at once and fades quickly if distracted—especially during Reverse Recall.",
          qs: [
            "What mental trick helped you hold 8 or 10 items (grouping pairs, saying names silently, visual story)?",
            "Why did Reverse Recall feel much heavier than Forward Recall?",
            "When a teacher gives 4 verbal homework instructions, what happens if we don't jot them down immediately?"
          ],
          transfer: "Protect working memory with two habits: Chunking (group long formulas/dates into 2–3 clusters) and Offloading (write rough steps on paper instead of juggling everything in your head)."
        },
        te: {
          concept: "వర్కింగ్ మెమరీ నోట్‌ప్యాడ్: మన మెదడు ఒకేసారి ~4 చిన్న విభాగాలను మాత్రమే చురుకుగా నిలుపుకోగలదు — దృష్టి మళ్లితే లేదా తిరగవేసి చెప్పాల్సి వస్తే త్వరగా మసకబారుతుంది.",
          qs: [
            "8 లేదా 10 అంశాలను గుర్తుంచుకోవడానికి ఏ ఉపాయం సహాయపడింది (జతలుగా విడగొట్టడం, కథలా ఊహించుకోవడం)?",
            "వరుసగా చెప్పడం కంటే తిరగవేసి చెప్పడం ఎందుకు కష్టంగా అనిపించింది?",
            "టీచర్ 4 హోంవర్క్ సూచనలు నోటితో చెప్పినప్పుడు వెంటనే రాసుకోకపోతే ఏం జరుగుతుంది?"
          ],
          transfer: "చంకింగ్ (పొడవైన ఫార్ములాలను చిన్న భాగాలుగా విడగొట్టడం) & ఆఫ్‌లోడింగ్ (కఠిన లెక్కలను రఫ్ పేపర్‌పై రాయడం) జ్ఞాపకశక్తిని కాపాడతాయి."
        },
        hi: {
          concept: "वर्किंग मेमोरी स्क्रैचपैड: हमारा दिमाग एक समय में लगभग 4 छोटे समूह ही सक्रिय रख पाता है और ध्यान भटकने या उल्टा दोहराने पर वे जल्दी मिट जाते हैं।",
          qs: [
            "8 या 10 चीज़ें याद रखने में किस ट्रिक ने मदद की (जोड़ों में बाँटना, मन में नाम दोहराना या कहानी बनाना)?",
            "सीधे क्रम की तुलना में उल्टा क्रम याद रखना अधिक कठिन क्यों लगा?",
            "जब शिक्षक 4 होमवर्क निर्देश बोलकर देते हैं और हम तुरंत नहीं लिखते, तो क्या होता है?"
          ],
          transfer: "दो आदतें वर्किंग मेमोरी बचाती हैं: चंकिंग (बड़े फ़ॉर्मूले या तारीखें 2–3 समूहों में बाँटना) और ऑफ़लोडिंग (रफ़ कॉपी पर चरण लिखना)।"
        }
      },
      targetSpotter: {
        en: {
          concept: "Sustained Vigilance & Response Inhibition (Go/No-Go & 1-Back): Holding steady alert attention over 20–30 trials requires braking false impulses while catching real targets.",
          qs: [
            "When did your mind start drifting—at the beginning, middle, or end of the stream?",
            "Why is it so tempting to clap early right after a long wait without a target?",
            "How does a 2-second pause before circling MCQ answers prevent careless exam mistakes (like missing 'NOT' or 'EXCEPT')?"
          ],
          transfer: "In board and competitive exams, impulse reading causes avoidable errors. Train a 2-second visual check on key words before marking OMR bubbles."
        },
        te: {
          concept: "నిరంతర అప్రమత్తత & ఆవేగ నియంత్రణ: 20–30 అంశాల వరకు దృష్టి చెదరకుండా చూసి, సరైన లక్ష్యం వచ్చినప్పుడే స్పందించడానికి చురుకైన బ్రేక్ అవసరం.",
          qs: [
            "మీ దృష్టి ఎప్పుడు పక్కకు మళ్లడం మొదలైంది — ప్రారంభంలోనా, మధ్యలోనా, చివరలోనా?",
            "చాలాసేపు లక్ష్యం రానప్పుడు పొరపాటున ముందుగా ఎందుకు చప్పట్లు కొట్టాలనిపించింది?",
            "పరీక్షల్లో 'కాదు (NOT)' లేదా 'తప్ప (EXCEPT)' వంటి పదాలను మిస్ కాకుండా 2 సెకన్ల విరామం ఎలా కాపాడుతుంది?"
          ],
          transfer: "పరీక్షల్లో తొందరపాటు వల్ల వచ్చే తప్పులను ఆపడానికి ప్రశ్న చివరి వరకు చదివి 2 సెకన్లు ఆగి సమాధానం గుర్తించండి."
        },
        hi: {
          concept: "निरंतर सतर्कता व आवेग नियंत्रण (Go/No-Go व 1-Back): लगातार 20–30 संकेतों तक ध्यान टिकाए रखना और गलत आवेग रोककर सही लक्ष्य पकड़ना सक्रिय मानसिक नियंत्रण सिखाता है।",
          qs: [
            "आपका ध्यान कब भटकने लगा—शुरुआत में, बीच में या आख़िर में?",
            "लंबे अंतराल के बाद अचानक गलत समय पर ताली बजाने का मन क्यों करता है?",
            "MCQ परीक्षा में 'नहीं (NOT)' या 'अलावा (EXCEPT)' शब्द न छूटें, इसके लिए 2 सेकंड रुकना कैसे मदद करता है?"
          ],
          transfer: "बोर्ड और प्रतियोगी परीक्षाओं में जल्दबाज़ी से बचने के लिए गोला भरने से पहले 2 सेकंड का ब्रेक लेने की आदत डालें।"
        }
      },
      memoryMatrix: {
        en: {
          concept: "Visual-Spatial Sketchpad: Our brains remember visual shapes, clusters, and map patterns far more reliably than isolated disconnected spots.",
          qs: [
            "Did you remember individual squares (A2, B3) or see a whole shape (like an 'L', triangle, or constellation)?",
            "How can drawing simple mind-maps, diagrams, or labelled sketches make Science and Social Studies easier to recall?",
            "What happened when we increased from 5 tiles to 7 or 8 tiles?"
          ],
          transfer: "Turn dense textbook paragraphs into a quick 1-page visual diagram or flowchart—spatial patterns stick much longer during exams."
        },
        te: {
          concept: "దృశ్య-స్థాన జ్ఞాపకశక్తి: విడివిడి చుక్కల కంటే ఒక ఆకారం లేదా మ్యాప్‌లా చూస్తే మన మెదడు చాలా సులభంగా గుర్తుంచుకుంటుంది.",
          qs: [
            "మీరు ఒక్కో గడిని (A2, B3) విడిగా గుర్తుంచుకున్నారా, లేక ఒక ఆకారంలా (L లేదా త్రిభుజం) చూశారా?",
            "సైన్స్ & సోషల్ పాఠాలకు చిన్న మైండ్-మ్యాప్‌లు లేదా బొమ్మలు వేయడం ఎందుకు బాగా గుర్తుంటుంది?",
            "5 గడుల నుండి 7 లేదా 8 గడులకు పెంచినప్పుడు ఏ మార్పు గమనించారు?"
          ],
          transfer: "పెద్ద పేరాలను చిన్న డయాగ్రామ్ లేదా ఫ్లోచార్ట్‌గా మార్చి చదివితే పరీక్షలో వేగంగా గుర్తుకొస్తాయి."
        },
        hi: {
          concept: "दृश्य-स्थानिक स्मृति: हमारा मस्तिष्क अलग-अलग बिंदुओं के बजाय पूरे आकार, पैटर्न या नक्शे को कहीं बेहतर याद रखता है।",
          qs: [
            "क्या आपने एक-एक बॉक्स (A2, B3) याद रखा या पूरे पैटर्न को किसी आकार (जैसे 'L' या त्रिभुज) की तरह देखा?",
            "विज्ञान और सामाजिक विज्ञान में छोटे डायग्राम या माइंड-मैप बनाना याद रखने में कैसे मदद करता है?",
            "5 से 7 या 8 टाइल्स बढ़ाने पर आपने क्या अंतर महसूस किया?"
          ],
          transfer: "लंबे पाठों को एक छोटे चित्र या फ़्लोचार्ट में बदलकर पढ़ें—दृश्य पैटर्न परीक्षा में लंबे समय तक याद रहते हैं।"
        }
      },
      schulte: {
        en: {
          concept: "Sustained Visual Scanning & Peripheral Attention: Systematic eye movement and calm central fixation reduce wasted frantic jumps across a page.",
          qs: [
            "Did frantic eye jumping or calm steady scanning from the centre get a faster time?",
            "How did turning on Color Distractor change your concentration?",
            "Where do we use calm visual scanning in exams (checking OMR roll numbers, proofreading Maths signs + / −)?"
          ],
          transfer: "Save the last 5 minutes of every exam for one calm top-to-bottom scan of question numbers, units, and calculation signs."
        },
        te: {
          concept: "నిరంతర దృశ్య పరిశీలన & ఏకాగ్రత: కంగారుగా కళ్ళు తిప్పడం కంటే కేంద్రంపై ప్రశాంతంగా దృష్టి ఉంచి క్రమంగా వెతికితే వేగం & ఖచ్చితత్వం పెరుగుతాయి.",
          qs: [
            "అటూ ఇటూ తొందరగా చూడటం కంటే ప్రశాంతంగా మధ్య నుండి గమనించడం వేగంగా పనిచేసిందా?",
            "రంగుల జోక్యం (Color Distractor) ఆన్ చేసినప్పుడు ఏకాగ్రత ఎలా మారింది?",
            "OMR షీట్ లేదా గణిత గుర్తులు (+ / −) సరిచూసుకునేటప్పుడు ఈ నైపుణ్యం ఎలా ఉపయోగపడుతుంది?"
          ],
          transfer: "ప్రతి పరీక్షలో చివరి 5 నిమిషాలు ప్రశ్న నంబర్లు, యూనిట్లు & గుర్తులను ప్రశాంతంగా పై నుండి కిందకు సరిచూసుకోండి."
        },
        hi: {
          concept: "निरंतर दृश्य खोज व परिधीय ध्यान: हड़बड़ाहट में इधर-उधर देखने के बजाय केंद्र पर शांत नज़र टिकाकर व्यवस्थित खोज करने से गति और सटीकता दोनों बढ़ती हैं।",
          qs: [
            "क्या जल्दबाज़ी में आँखें घुमाने से अधिक तेज़ परिणाम शांत और व्यवस्थित देखने से मिला?",
            "रंग भटकाव (Color Distractor) चालू करने पर आपकी एकाग्रता पर क्या असर पड़ा?",
            "परीक्षा में OMR शीट या गणित के चिह्न (+ / −) जाँचने में यह कौशल कैसे काम आता है?"
          ],
          transfer: "हर परीक्षा के अंतिम 5 मिनट शांत होकर ऊपर-से-नीचे प्रश्न संख्या, इकाइयाँ और चिह्न जाँचने के लिए रखें।"
        }
      },
      ruleSwitch: {
        en: {
          concept: "Cognitive Flexibility & Set-Shifting: Clinging to an old rule after the task changes creates a brief 'switch cost'. Flexibility means spotting the new cue and updating cleanly.",
          qs: [
            "Which card tripped the class up most—the middle of a rule or the very first card right after a RULE SWITCH?",
            "In real school life, where must we shift mental gears quickly (playground energy → quiet study hour, Maths → Language)?",
            "What can you do when one study method isn't working for a tough chapter?"
          ],
          transfer: "Use a 15-second transition ritual between classes or after lunch: close the old book, take one breath, and say the next subject aloud to drop mental switch cost."
        },
        te: {
          concept: "ఆలోచనా సౌలభ్యం & నియమ మార్పిడి: పని మారిన తర్వాత కూడా పాత నియమాన్నే పట్టుకోవడం వల్ల పొరపాటు జరుగుతుంది. కొత్త సంకేతాన్ని గమనించి వ్యూహాన్ని మార్చుకోవడమే సౌలభ్యం.",
          qs: [
            "ఎక్కడ ఎక్కువ తడబాటు వచ్చింది — నియమం మధ్యలోనా లేదా నియమం మారిన వెంటనే వచ్చిన మొదటి కార్డు దగ్గరా?",
            "పాఠశాల జీవితంలో మనం ఎక్కడ త్వరగా 'నియమాలు' మార్చుకోవాలి (ఆట మైదానం → నిశ్శబ్ద స్టడీ అవర్)?",
            "కష్టమైన పాఠానికి పాత చదువు పద్ధతి పనిచేయనప్పుడు ఎలా మార్చుకోవచ్చు?"
          ],
          transfer: "ఒక పని నుండి మరొక పనికి మారేటప్పుడు 15 సెకన్ల మార్పిడి అలవాటు (పాత పుస్తకం మూసి, ఒక శ్వాస తీసుకుని కొత్త విషయం పేరు చెప్పుకోవడం) ఏకాగ్రతను వేగంగా తెస్తుంది."
        },
        hi: {
          concept: "संज्ञानात्मक लचीलापन व नियम परिवर्तन: काम बदल जाने पर भी पुराने नियम पर अड़े रहने से क्षणिक गलती होती है। नया संकेत पहचानकर तुरंत तरीका बदलना ही मानसिक लचीलापन है।",
          qs: [
            "कक्षा सबसे ज़्यादा कहाँ अटकी—नियम के बीच में या नियम बदलने के ठीक बाद वाले पहले कार्ड पर?",
            "स्कूल जीवन में हमें कब तेज़ी से मानसिक गियर बदलना पड़ता है (खेल के मैदान → शांत स्टडी ऑवर, गणित → भाषा)?",
            "जब किसी कठिन अध्याय के लिए पुराना पढ़ाई तरीका काम न करे, तो आप क्या बदल सकते हैं?"
          ],
          transfer: "एक विषय या गतिविधि से दूसरी में जाते समय 15 सेकंड का संकेत अपनाएँ—पुरानी कॉपी बंद करें, एक साँस लें और नए विषय का नाम बोलें।"
        }
      }
    };

    function openDebriefModal(gameId) {
      const id = gameId || (currentView === "home" ? "stroop" : currentView);
      const pack = (DEBRIEFS[id] && (DEBRIEFS[id][currentLang] || DEBRIEFS[id].en)) || DEBRIEFS.stroop.en;
      const cardMeta = T().cards[id] || T().cards.stroop;
      const labels = currentLang === "te"
        ? { c: "మనోవిజ్ఞాన భావన", q: "తరగతి కోసం 3 చర్చా ప్రశ్నలు", t: "చదువు & పరీక్షా అన్వయం" }
        : (currentLang === "hi"
          ? { c: "मनोवैज्ञानिक सिद्धांत", q: "कक्षा के लिए 3 चर्चा प्रश्न", t: "पढ़ाई व परीक्षा में उपयोग" }
          : { c: "Psychological Concept", q: "3 Discussion Questions for the Class", t: "Study Habit & Exam Transfer" });

      document.getElementById("debrief-title").textContent = "📘 " + cardMeta.title + " — " + T().debrief;
      document.getElementById("debrief-body").innerHTML = `
        <div class="debrief-sec"><h4>${labels.c}</h4><div>${pack.concept}</div></div>
        <div class="debrief-sec" style="border-left-color:var(--amber);">
          <h4 style="color:var(--amber);">${labels.q}</h4>
          <ul>${pack.qs.map(q => `<li>${q}</li>`).join("")}</ul>
        </div>
        <div class="debrief-sec" style="border-left-color:var(--emerald);">
          <h4 style="color:var(--emerald);">${labels.t}</h4>
          <div>${pack.transfer}</div>
        </div>
      `;
      document.getElementById("debrief-modal").classList.add("open");
    }

    function closeDebriefModal() {
      document.getElementById("debrief-modal").classList.remove("open");
    }

    document.getElementById("debrief-modal").addEventListener("click", (e) => {
      if (e.target.id === "debrief-modal") closeDebriefModal();
    });

    /* =========================================================================
       4. GLOBAL TIMER & NAVIGATION MANAGER
       ========================================================================= */
    const ActiveTimers = {
      timeouts: new Set(),
      intervals: new Set(),
      setTimeout(fn, ms) {
        const id = window.setTimeout(() => { this.timeouts.delete(id); fn(); }, ms);
        this.timeouts.add(id);
        return id;
      },
      setInterval(fn, ms) {
        const id = window.setInterval(fn, ms);
        this.intervals.add(id);
        return id;
      },
      clearAll() {
        this.timeouts.forEach(id => window.clearTimeout(id));
        this.intervals.forEach(id => window.clearInterval(id));
        this.timeouts.clear();
        this.intervals.clear();
      }
    };

    let currentView = "home";

    function navigateHome() {
      ActiveTimers.clearAll();
      currentView = "home";
      document.getElementById("btn-home").classList.add("hidden");
      syncHeaderLabels();
      renderHomeHub();
    }

    function openActivity(activityId, silent) {
      ActiveTimers.clearAll();
      currentView = activityId;
      document.getElementById("btn-home").classList.remove("hidden");
      syncHeaderLabels();
      if (!silent) SoundFX.tap();

      switch (activityId) {
        case "stroop":        StroopGame.renderSetup(); break;
        case "shapeFlash":    ShapeFlashGame.renderSetup(); break;
        case "targetSpotter": TargetSpotterGame.renderSetup(); break;
        case "memoryMatrix":  MemoryMatrixGame.renderSetup(); break;
        case "schulte":       SchulteGame.renderSetup(); break;
        case "ruleSwitch":    RuleSwitchGame.renderSetup(); break;
      }
    }

    // Global Smartboard Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "b" || e.key === "B") {
        toggleCurtain();
        return;
      }
      if (e.key === "Escape") {
        document.getElementById("privacy-curtain").classList.remove("open");
        closeDebriefModal();
        return;
      }
      if (e.code === "Space" && currentView === "stroop" && StroopGame.phase === "running") {
        e.preventDefault();
        if (StroopGame.settings.pace === 0) StroopGame.nextItem();
        else StroopGame.togglePause();
      }
      if (currentView === "stroop" && StroopGame.phase === "running" && StroopGame.settings.inputMode === "tap") {
        const idx = parseInt(e.key, 10) - 1;
        if (idx >= 0 && idx < StroopGame.tapChoices.length) {
          StroopGame.handleTapChoice(StroopGame.tapChoices[idx].name);
        }
      }
    });

    /* =========================================================================
       5. SHARED HELPERS: SHAPES, COLORS, COUNTDOWN & INSTRUCTIONS
       ========================================================================= */
    const SHAPE_COLORS = [
      { name: "Red",    hex: "#ef4444" },
      { name: "Blue",   hex: "#3b82f6" },
      { name: "Green",  hex: "#22c55e" },
      { name: "Yellow", hex: "#facc15" },
      { name: "Purple", hex: "#a855f7" },
      { name: "Orange", hex: "#f97316" }
    ];
    const SHAPE_TYPES = ["Circle", "Square", "Triangle", "Star", "Diamond", "Hexagon"];

    function randItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    function renderShapeSVG(shape, colorHex, size = 180) {
      const stroke = "rgba(255,255,255,0.24)";
      let inner = "";
      switch (shape) {
        case "Circle":   inner = `<circle cx="50" cy="50" r="40" fill="${colorHex}" stroke="${stroke}" stroke-width="3"/>`; break;
        case "Square":   inner = `<rect x="14" y="14" width="72" height="72" rx="10" fill="${colorHex}" stroke="${stroke}" stroke-width="3"/>`; break;
        case "Triangle": inner = `<polygon points="50,10 90,84 10,84" stroke-linejoin="round" fill="${colorHex}" stroke-width="3" stroke="${stroke}"/>`; break;
        case "Star":     inner = `<polygon points="50,8 62,36 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,36" stroke-linejoin="round" fill="${colorHex}" stroke="${stroke}" stroke-width="3"/>`; break;
        case "Diamond":  inner = `<polygon points="50,8 90,50 50,92 10,50" stroke-linejoin="round" fill="${colorHex}" stroke="${stroke}" stroke-width="3"/>`; break;
        case "Hexagon":  inner = `<polygon points="50,8 86,29 86,71 50,92 14,71 14,29" stroke-linejoin="round" fill="${colorHex}" stroke="${stroke}" stroke-width="3"/>`; break;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" style="filter:drop-shadow(0 10px 18px rgba(0,0,0,0.4));">${inner}</svg>`;
    }

    function runCountdown(containerId, onComplete) {
      const container = document.getElementById(containerId);
      if (!container) return;
      let count = 3;
      const showNum = () => {
        if (count > 0) {
          SoundFX.countdown();
          container.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; padding:64px 0; text-align:center;">
              <p style="margin:0 0 14px; font-size:1.5rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.14em;">${T().getReady}</p>
              <div class="countdown-num">${count}</div>
            </div>`;
          count--;
          ActiveTimers.setTimeout(showNum, 800);
        } else {
          SoundFX.go();
          onComplete();
        }
      };
      showNum();
    }

    function facilitatorBox(title, bullets) {
      return `
        <details class="fac-box">
          <summary>
            <span>📋 ${T().facLabel}: ${title}</span>
            <span style="color:#94a3b8; font-size:0.84rem;">▼</span>
          </summary>
          <ul>${bullets.map(b => `<li>${b}</li>`).join("")}</ul>
        </details>`;
    }

    /* =========================================================================
       6. HOME HUB VIEW (6 SMARTBOARD GAMES)
       ========================================================================= */
    function renderHomeHub() {
      const t = T();
      const cards = [
        {
          id: "stroop", badgeClass: "badge-rose",
          icon: `<span style="font-size:1.45rem; font-weight:900; color:#38bdf8;">${tColor("RED")}</span>`
        },
        {
          id: "shapeFlash", badgeClass: "badge-sky",
          icon: renderShapeSVG("Star", "#facc15", 42)
        },
        {
          id: "targetSpotter", badgeClass: "badge-emerald",
          icon: `<svg width="42" height="42" fill="none" stroke="#34d399" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg>`
        },
        {
          id: "memoryMatrix", badgeClass: "badge-purple",
          icon: `<div style="display:grid; grid-template-columns:1fr 1fr; gap:5px; width:36px; height:36px;"><div style="background:#c084fc; border-radius:4px;"></div><div style="background:#475569; border-radius:4px;"></div><div style="background:#475569; border-radius:4px;"></div><div style="background:#c084fc; border-radius:4px;"></div></div>`
        },
        {
          id: "schulte", badgeClass: "badge-amber",
          icon: `<div style="display:grid; grid-template-columns:1fr 1fr; gap:4px; font-size:0.85rem; font-weight:900; color:#fcd34d; background:#0f172a; padding:6px 8px; border-radius:9px; border:1px solid rgba(251,191,36,0.35);"><span>4</span><span>1</span><span>2</span><span>3</span></div>`
        },
        {
          id: "ruleSwitch", badgeClass: "badge-cyan",
          icon: `<svg width="40" height="40" fill="none" stroke="#22d3ee" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"/></svg>`
        }
      ];

      document.getElementById("app-main").innerHTML = `
        <div class="hub-top">
          <div>
            <h2>${t.chooseTitle}</h2>
            <p>${t.chooseSub}</p>
          </div>
          <div class="tip-badge">${t.tipHtml}</div>
        </div>

        <div class="scope-strip">${t.scopeHtml}</div>

        <div class="hub-grid">
          ${cards.map(c => {
            const meta = t.cards[c.id];
            return `
              <button type="button" class="game-card" onclick="openActivity('${c.id}')">
                <div>
                  <div class="gc-head">
                    <div class="gc-icon">${c.icon}</div>
                    <span class="gc-badge ${c.badgeClass}">${meta.skill}</span>
                  </div>
                  <h3>${meta.title}</h3>
                  <p>${meta.desc}</p>
                </div>
                <div class="gc-foot">
                  <span>${t.launch}</span>
                  <span>→</span>
                </div>
              </button>`;
          }).join("")}
        </div>
      `;
    }

    /* =========================================================================
       7. GAME 1: STROOP COLOR CHALLENGE (CALLOUT + SMARTBOARD TAP + TRILINGUAL)
       ========================================================================= */
    const StroopGame = {
      COLORS: [
        { name: "RED",    hex: "#ef4444" },
        { name: "BLUE",   hex: "#3b82f6" },
        { name: "GREEN",  hex: "#22c55e" },
        { name: "YELLOW", hex: "#facc15" },
        { name: "ORANGE", hex: "#f97316" },
        { name: "PURPLE", hex: "#a855f7" },
        { name: "WHITE",  hex: "#ffffff" },
        { name: "BLACK",  hex: "#09090b" }
      ],
      TAP_COLORS: [
        { name: "RED",    hex: "#ef4444" },
        { name: "BLUE",   hex: "#3b82f6" },
        { name: "GREEN",  hex: "#22c55e" },
        { name: "YELLOW", hex: "#facc15" }
      ],
      settings: {
        inputMode: "callout", // 'callout' (whole class speaks) | 'tap' (student taps smartboard)
        mode: "incongruent",  // 'incongruent' | 'congruent' | 'mixed'
        count: 10,
        pace: 2500,           // 0 = manual, 1500, 2500, 3500
        stageTheme: "dark"    // 'dark' | 'light'
      },
      phase: "setup",
      items: [],
      tapChoices: [],
      index: 0,
      paused: false,
      itemStartTime: 0,
      tapCorrect: 0,
      tapRTs: [],

      renderSetup() {
        ActiveTimers.clearAll();
        this.phase = "setup";
        const meta = T().cards.stroop;
        document.getElementById("app-main").innerHTML = `
          ${facilitatorBox(meta.title, [
            "Ask students to say (or tap) the <strong>INK COLOR</strong> of each word — NOT what the letters spell.",
            "<strong>Class Callout Mode:</strong> Huge single word across the whole smartboard with auto-pace timer or Spacebar advance + Answer Key.",
            "<strong>Smartboard Tap Mode:</strong> Invite a student up to tap the matching colour button (Keys 1–4 also work) and measure live reaction speed (ms).",
            "Words automatically switch with <strong>EN | తెలుగు | हिन्दी</strong> in the top bar!"
          ])}

          <div class="setup-card">
            <h2>${meta.title}</h2>

            <div class="cfg-group">
              <label class="cfg-label">Classroom Interaction Style</label>
              <div class="grid-2">
                <button type="button" onclick="StroopGame.setSetting('inputMode','callout')" class="sb-btn ${this.settings.inputMode === 'callout' ? 'pill-active' : ''}">🗣️ Class Callout (8 Colors + Answer Key)</button>
                <button type="button" onclick="StroopGame.setSetting('inputMode','tap')" class="sb-btn ${this.settings.inputMode === 'tap' ? 'pill-active' : ''}">👆 Smartboard Tap (4 Buttons + Reaction Speed)</button>
              </div>
            </div>

            <div class="cfg-group">
              <label class="cfg-label">Challenge Mode</label>
              <div class="grid-3">
                ${[
                  { v: "incongruent", l: "Incongruent (Classic)" },
                  { v: "congruent",   l: "Congruent (Warmup)" },
                  { v: "mixed",       l: "Mixed" }
                ].map(o => `<button type="button" onclick="StroopGame.setSetting('mode','${o.v}')" class="sb-btn ${this.settings.mode === o.v ? 'pill-active' : ''}">${o.l}</button>`).join("")}
              </div>
            </div>

            <div class="cfg-group">
              <label class="cfg-label">Number of Items</label>
              <div class="grid-3">
                ${[10, 15, 20].map(n => `<button type="button" onclick="StroopGame.setSetting('count',${n})" class="sb-btn ${this.settings.count === n ? 'pill-active' : ''}">${n} Items</button>`).join("")}
              </div>
            </div>

            <div class="cfg-group">
              <label class="cfg-label">Advance Pace</label>
              <div class="grid-4">
                ${[
                  { v: 0,    l: "Manual Tap" },
                  { v: 1500, l: "1.5 sec" },
                  { v: 2500, l: "2.5 sec" },
                  { v: 3500, l: "3.5 sec" }
                ].map(o => `<button type="button" onclick="StroopGame.setSetting('pace',${o.v})" class="sb-btn ${this.settings.pace === o.v ? 'pill-active' : ''}">${o.l}</button>`).join("")}
              </div>
            </div>

            <div class="cfg-group">
              <label class="cfg-label">Display Card Background</label>
              <div class="grid-2">
                <button type="button" onclick="StroopGame.setSetting('stageTheme','dark')" class="sb-btn ${this.settings.stageTheme === 'dark' ? 'pill-active' : ''}">🌙 Dark Card (High Contrast)</button>
                <button type="button" onclick="StroopGame.setSetting('stageTheme','light')" class="sb-btn ${this.settings.stageTheme === 'light' ? 'pill-active' : ''}">☀️ Light Card</button>
              </div>
            </div>

            <button type="button" onclick="StroopGame.start()" class="sb-btn sb-btn-xl btn-sky">
              Start Stroop Challenge →
            </button>
          </div>
        `;
      },

      setSetting(k, v) { this.settings[k] = v; SoundFX.tap(); this.renderSetup(); },

      generateItems() {
        const palette = this.settings.inputMode === "tap" ? this.TAP_COLORS : this.COLORS;
        this.tapChoices = palette;
        const list = [];
        for (let i = 0; i < this.settings.count; i++) {
          const wordObj = randItem(palette);
          const useCong = this.settings.mode === "congruent" || (this.settings.mode === "mixed" && Math.random() < 0.35);
          const inkObj = useCong ? wordObj : randItem(palette.filter(c => c.name !== wordObj.name));
          list.push({ word: wordObj.name, ink: inkObj, userCorrect: null, rt: null });
        }
        return list;
      },

      start() {
        ActiveTimers.clearAll();
        this.items = this.generateItems();
        this.index = 0;
        this.paused = false;
        this.tapCorrect = 0;
        this.tapRTs = [];
        this.phase = "countdown";
        document.getElementById("app-main").innerHTML = `<div id="stroop-stage" class="arena-wrap"></div>`;
        runCountdown("stroop-stage", () => {
          this.phase = "running";
          this.renderActiveStage();
          this.showCurrentItem();
        });
      },

      toggleStageThemeInGame() {
        this.settings.stageTheme = this.settings.stageTheme === "dark" ? "light" : "dark";
        SoundFX.tap();
        this.renderWordDisplay();
      },

      renderActiveStage() {
        const isTap = this.settings.inputMode === "tap";
        document.getElementById("stroop-stage").innerHTML = `
          <div class="arena-hud">
            <div class="hud-pill">Item <span id="stroop-counter">1</span> / ${this.items.length}</div>
            <div class="hud-cue" id="stroop-cue">Say the <span style="color:var(--amber); text-decoration:underline;">INK COLOR</span>!</div>
            <button type="button" onclick="StroopGame.toggleStageThemeInGame()" class="sb-btn sb-btn-sm">🌓 Switch Card</button>
          </div>

          <div class="prog-track"><div id="stroop-progress" class="prog-fill" style="width:100%;"></div></div>

          <div id="stroop-card" class="stage-card"></div>

          ${isTap ? `
            <div class="stroop-tap-grid">
              ${this.TAP_COLORS.map((c, i) => `
                <button type="button" onclick="StroopGame.handleTapChoice('${c.name}')" class="sb-btn sb-btn-lg">
                  <span class="ink-dot" style="background:${c.hex};"></span>
                  <span>${i + 1}. ${tColor(c.name)}</span>
                </button>`).join("")}
            </div>
          ` : `
            <div class="controls-row">
              ${this.settings.pace > 0 ? `<button type="button" id="stroop-pause-btn" onclick="StroopGame.togglePause()" class="sb-btn sb-btn-lg">${T().pause}</button>` : ""}
              <button type="button" onclick="StroopGame.nextItem()" class="sb-btn sb-btn-lg btn-sky">${T().nextWord}</button>
              <button type="button" onclick="StroopGame.renderSetup()" class="sb-btn sb-btn-lg">${T().settings}</button>
            </div>
          `}
        `;
      },

      renderWordDisplay() {
        const item = this.items[this.index];
        const card = document.getElementById("stroop-card");
        const counter = document.getElementById("stroop-counter");
        if (!card || !item) return;
        counter.textContent = this.index + 1;
        const isDark = this.settings.stageTheme === "dark";
        card.className = "stage-card" + (isDark ? "" : " light-card");

        let pillCls = "";
        if (isDark && item.ink.name === "BLACK") pillCls = "contrast-light-pill";
        else if (!isDark && (item.ink.name === "WHITE" || item.ink.name === "YELLOW")) pillCls = "contrast-dark-pill";

        card.innerHTML = `
          <div class="animate-pop ${pillCls}">
            <span class="stroop-word-text" style="color:${item.ink.hex};">${tColor(item.word)}</span>
          </div>`;
      },

      showCurrentItem() {
        ActiveTimers.clearAll();
        if (this.index >= this.items.length) { this.renderAnswerKey(); return; }
        SoundFX.tick();
        this.itemStartTime = performance.now();
        this.renderWordDisplay();
        const bar = document.getElementById("stroop-progress");
        if (this.settings.pace === 0) {
          if (bar) bar.style.width = `${((this.index + 1) / this.items.length) * 100}%`;
        } else {
          this.startPaceTimer();
        }
      },

      handleTapChoice(colorName) {
        if (this.phase !== "running") return;
        const item = this.items[this.index];
        const rt = Math.round(performance.now() - this.itemStartTime);
        const ok = colorName === item.ink.name;
        item.userCorrect = ok;
        item.rt = rt;
        if (ok) { this.tapCorrect++; this.tapRTs.push(rt); SoundFX.tap(); }
        else { SoundFX.error(); }
        const cue = document.getElementById("stroop-cue");
        if (cue) {
          cue.innerHTML = ok
            ? `<span style="color:var(--emerald);">✓ ${tColor(item.ink.name)} (${rt} ms)</span>`
            : `<span style="color:var(--rose);">✕ Ink was ${tColor(item.ink.name)}</span>`;
        }
        this.nextItem();
      },

      startPaceTimer() {
        const dur = this.settings.pace;
        const start = Date.now();
        const bar = document.getElementById("stroop-progress");
        if (bar) bar.style.width = "100%";
        ActiveTimers.setInterval(() => {
          if (this.paused) return;
          const elapsed = Date.now() - start;
          if (bar) bar.style.width = `${Math.max(0, 100 - (elapsed / dur) * 100)}%`;
          if (elapsed >= dur) this.nextItem();
        }, 45);
      },

      togglePause() {
        this.paused = !this.paused;
        SoundFX.tap();
        const btn = document.getElementById("stroop-pause-btn");
        if (btn) btn.textContent = this.paused ? T().resume : T().pause;
        if (!this.paused && this.settings.pace > 0) { ActiveTimers.clearAll(); this.startPaceTimer(); }
      },

      nextItem() {
        ActiveTimers.clearAll();
        this.paused = false;
        const btn = document.getElementById("stroop-pause-btn");
        if (btn) btn.textContent = T().pause;
        this.index++;
        this.showCurrentItem();
      },

      renderAnswerKey() {
        ActiveTimers.clearAll();
        this.phase = "results";
        SoundFX.finish();
        const avgRT = this.tapRTs.length ? Math.round(this.tapRTs.reduce((a, b) => a + b, 0) / this.tapRTs.length) : null;
        const summary = this.settings.inputMode === "tap"
          ? `Accuracy: <strong style="color:var(--emerald);">${Math.round((this.tapCorrect / this.items.length) * 100)}% (${this.tapCorrect}/${this.items.length})</strong>${avgRT ? ` • Avg Speed: <strong style="color:var(--amber);">${avgRT} ms</strong>` : ""}`
          : `Correct spoken <strong style="color:var(--sky);">Ink Color</strong> for each item in order:`;

        document.getElementById("app-main").innerHTML = `
          <div class="results-card">
            <div class="results-head">
              <div>
                <h2>Stroop Answer Key</h2>
                <p>${summary}</p>
              </div>
              <div class="controls-row">
                <button type="button" onclick="openDebriefModal('stroop')" class="sb-btn">${T().openDebrief}</button>
                <button type="button" onclick="StroopGame.start()" class="sb-btn btn-sky">${T().playAgain}</button>
                <button type="button" onclick="StroopGame.renderSetup()" class="sb-btn">${T().settings}</button>
              </div>
            </div>
            <div class="key-grid-5">
              ${this.items.map((it, idx) => `
                <div class="key-cell ${it.userCorrect === true ? 'hit-cell' : ''}">
                  <span style="font-size:0.78rem; font-weight:800; color:#94a3b8;">#${idx + 1}${it.rt ? ' • ' + it.rt + 'ms' : ''}</span>
                  <span style="font-size:1.3rem; font-weight:900; padding:3px 10px; border-radius:9px; color:${it.ink.hex}; ${it.ink.name === 'BLACK' ? 'background:#f1f5f9;' : ''}">${tColor(it.word)}</span>
                  <div style="width:100%; border-top:1px solid #1e293b; padding-top:6px; margin-top:4px;">
                    <span style="font-size:0.72rem; color:#94a3b8; display:block;">Ink Color:</span>
                    <span style="font-size:0.95rem; font-weight:800; color:#fff;">${tColor(it.ink.name)}</span>
                  </div>
                </div>`).join("")}
            </div>
          </div>`;
      }
    };

    /* =========================================================================
       8. GAME 2: SHAPE & COLOR FLASH (WORKING MEMORY + FORWARD/REVERSE)
       ========================================================================= */
    const ShapeFlashGame = {
      settings: {
        length: 8,
        speed: 2500,
        mode: "both",      // 'both' | 'color' | 'shape'
        order: "forward",  // 'forward' | 'reverse'
        recallSeconds: 60
      },
      sequence: [],
      recallRemaining: 60,
      recallPaused: false,

      renderSetup() {
        ActiveTimers.clearAll();
        const meta = T().cards.shapeFlash;
        document.getElementById("app-main").innerHTML = `
          ${facilitatorBox(meta.title, [
            "Ask students to keep pens down and watch silently as shapes flash one by one.",
            "Choose <strong>Forward Order</strong> for standard practice or <strong>Reverse Order</strong> (write backwards from last to first!) to boost Working Memory challenge for Classes 9–12.",
            "When flashing finishes, the huge <strong>Notebook Recall Timer</strong> begins automatically — tap <strong>Reveal Answer Key</strong> when time is up."
          ])}

          <div class="setup-card">
            <h2>${meta.title}</h2>

            <div class="cfg-group">
              <label class="cfg-label">Sequence Length</label>
              <div class="grid-4">
                ${[6, 8, 10, 12].map(n => `<button type="button" onclick="ShapeFlashGame.setSetting('length',${n})" class="sb-btn ${this.settings.length === n ? 'pill-active' : ''}">${n} Items</button>`).join("")}
              </div>
            </div>

            <div class="cfg-group">
              <label class="cfg-label">Display Speed (Per Item)</label>
              <div class="grid-3">
                ${[
                  { v: 1500, l: "1.5 sec (Fast)" },
                  { v: 2500, l: "2.5 sec (Medium)" },
                  { v: 3500, l: "3.5 sec (Relaxed)" }
                ].map(o => `<button type="button" onclick="ShapeFlashGame.setSetting('speed',${o.v})" class="sb-btn ${this.settings.speed === o.v ? 'pill-active' : ''}">${o.l}</button>`).join("")}
              </div>
            </div>

            <div class="cfg-group">
              <label class="cfg-label">Stimulus Mode &amp; Recall Order</label>
              <div class="grid-3" style="margin-bottom:10px;">
                ${[
                  { v: "both",  l: "Shapes + Colors" },
                  { v: "color", l: "Colors Only" },
                  { v: "shape", l: "Shapes Only" }
                ].map(o => `<button type="button" onclick="ShapeFlashGame.setSetting('mode','${o.v}')" class="sb-btn ${this.settings.mode === o.v ? 'pill-active' : ''}">${o.l}</button>`).join("")}
              </div>
              <div class="grid-2">
                <button type="button" onclick="ShapeFlashGame.setSetting('order','forward')" class="sb-btn ${this.settings.order === 'forward' ? 'pill-active' : ''}">➡️ Forward Order (1 → ${this.settings.length})</button>
                <button type="button" onclick="ShapeFlashGame.setSetting('order','reverse')" class="sb-btn ${this.settings.order === 'reverse' ? 'pill-active' : ''}">⬅️ Reverse Challenge (${this.settings.length} → 1)</button>
              </div>
            </div>

            <div class="cfg-group">
              <label class="cfg-label">Notebook Recall Timer</label>
              <div class="grid-3">
                ${[30, 60, 90].map(s => `<button type="button" onclick="ShapeFlashGame.setSetting('recallSeconds',${s})" class="sb-btn ${this.settings.recallSeconds === s ? 'pill-active' : ''}">${s} Seconds</button>`).join("")}
              </div>
            </div>

            <button type="button" onclick="ShapeFlashGame.start()" class="sb-btn sb-btn-xl btn-sky">
              Start Sequence Flash →
            </button>
          </div>
        `;
      },

      setSetting(k, v) { this.settings[k] = v; SoundFX.tap(); this.renderSetup(); },

      generateSequence() {
        const seq = [];
        for (let i = 0; i < this.settings.length; i++) {
          let shape = this.settings.mode === "color" ? "Circle" : randItem(SHAPE_TYPES);
          let color = this.settings.mode === "shape" ? { name: "White", hex: "#f8fafc" } : randItem(SHAPE_COLORS);
          if (i > 0 && seq[i - 1].shape === shape && seq[i - 1].color.name === color.name) {
            if (this.settings.mode !== "color") shape = randItem(SHAPE_TYPES.filter(s => s !== shape));
            else color = randItem(SHAPE_COLORS.filter(c => c.name !== color.name));
          }
          seq.push({ shape, color });
        }
        return seq;
      },

      start() {
        ActiveTimers.clearAll();
        this.sequence = this.generateSequence();
        document.getElementById("app-main").innerHTML = `<div id="flash-stage" class="arena-wrap"></div>`;
        runCountdown("flash-stage", () => this.playSequence(0));
      },

      playSequence(idx) {
        if (idx >= this.sequence.length) { this.startRecallPhase(); return; }
        const item = this.sequence[idx];
        const stage = document.getElementById("flash-stage");
        SoundFX.tick();

        stage.innerHTML = `
          <div class="arena-hud">
            <div class="hud-pill">Item ${idx + 1} / ${this.sequence.length}</div>
            <div class="hud-cue">👀 Watch Carefully — Pens Down!</div>
          </div>
          <div class="prog-track"><div class="prog-fill" style="width:${((idx + 1) / this.sequence.length) * 100}%;"></div></div>
          <div class="stage-card">
            <div class="animate-pop">${renderShapeSVG(item.shape, item.color.hex, 235)}</div>
          </div>
        `;

        ActiveTimers.setTimeout(() => {
          const card = document.querySelector("#flash-stage .stage-card");
          if (card) card.innerHTML = "";
          ActiveTimers.setTimeout(() => this.playSequence(idx + 1), 460);
        }, this.settings.speed);
      },

      startRecallPhase() {
        ActiveTimers.clearAll();
        SoundFX.finish();
        this.recallRemaining = this.settings.recallSeconds;
        this.recallPaused = false;
        const isRev = this.settings.order === "reverse";

        document.getElementById("flash-stage").innerHTML = `
          <div class="hero-prompt-card">
            <div style="display:inline-block; background:rgba(251,191,36,0.18); color:#fde68a; border:1px solid rgba(251,191,36,0.45); padding:7px 18px; border-radius:999px; font-weight:900; font-size:0.96rem; margin-bottom:14px;">
              ✍️ NOTEBOOK RECALL ${isRev ? "• REVERSE ORDER!" : ""}
            </div>
            <h2 style="margin:0 0 8px; font-size:clamp(1.8rem,4vw,2.6rem); font-weight:900; color:#fff;">
              ${isRev ? "Write Them BACKWARDS!" : "Recall Time: Write It Down!"}
            </h2>
            <p style="margin:0; font-size:1.12rem; color:#cbd5e1;">
              ${isRev
                ? `Write all <strong>${this.sequence.length} items</strong> starting from the <strong>LAST</strong> item back to the first.`
                : `Write all <strong>${this.sequence.length} items</strong> in the exact order they appeared.`}
            </p>
            <div id="recall-timer-display" class="big-timer-digits">${this.formatTime(this.recallRemaining)}</div>
            <div class="controls-row">
              <button type="button" id="recall-pause-btn" onclick="ShapeFlashGame.toggleRecallPause()" class="sb-btn sb-btn-lg">${T().pause}</button>
              <button type="button" onclick="ShapeFlashGame.addTime(15)" class="sb-btn sb-btn-lg">+15s</button>
              <button type="button" onclick="ShapeFlashGame.renderAnswerKey()" class="sb-btn sb-btn-lg btn-emerald">👁 Reveal Answer Key</button>
            </div>
          </div>
        `;

        ActiveTimers.setInterval(() => {
          if (this.recallPaused) return;
          this.recallRemaining--;
          const disp = document.getElementById("recall-timer-display");
          if (disp) disp.textContent = this.formatTime(Math.max(0, this.recallRemaining));
          if (this.recallRemaining <= 3 && this.recallRemaining > 0) SoundFX.countdown();
          if (this.recallRemaining <= 0) {
            ActiveTimers.clearAll();
            SoundFX.finish();
            if (disp) disp.classList.add("danger");
          }
        }, 1000);
      },

      addTime(sec) {
        this.recallRemaining = Math.max(0, this.recallRemaining) + sec;
        const disp = document.getElementById("recall-timer-display");
        if (disp) { disp.classList.remove("danger"); disp.textContent = this.formatTime(this.recallRemaining); }
        SoundFX.tap();
      },

      toggleRecallPause() {
        this.recallPaused = !this.recallPaused;
        SoundFX.tap();
        const btn = document.getElementById("recall-pause-btn");
        if (btn) btn.textContent = this.recallPaused ? T().resume : T().pause;
      },

      formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${m}:${s < 10 ? "0" : ""}${s}`;
      },

      getLabel(item) {
        if (this.settings.mode === "color") return tColor(item.color.name);
        if (this.settings.mode === "shape") return tShape(item.shape);
        return `${tColor(item.color.name)} ${tShape(item.shape)}`;
      },

      renderAnswerKey() {
        ActiveTimers.clearAll();
        SoundFX.tap();
        const isRev = this.settings.order === "reverse";
        const displaySeq = isRev ? this.sequence.slice().reverse() : this.sequence;

        document.getElementById("app-main").innerHTML = `
          <div class="results-card">
            <div class="results-head">
              <div>
                <h2>Sequence Answer Key ${isRev ? "(Reversed Order)" : ""}</h2>
                <p>Have students check their notebooks and count their score out of ${this.sequence.length}.</p>
              </div>
              <div class="controls-row">
                <button type="button" onclick="openDebriefModal('shapeFlash')" class="sb-btn">${T().openDebrief}</button>
                <button type="button" onclick="ShapeFlashGame.start()" class="sb-btn btn-sky">↻ New Sequence</button>
                <button type="button" onclick="ShapeFlashGame.renderSetup()" class="sb-btn">${T().settings}</button>
              </div>
            </div>
            <div class="key-grid-6">
              ${displaySeq.map((it, idx) => `
                <div class="key-cell">
                  <span style="font-size:0.85rem; font-weight:900; color:var(--sky);">#${idx + 1}</span>
                  ${renderShapeSVG(it.shape, it.color.hex, 76)}
                  <span style="margin-top:6px; font-size:0.92rem; font-weight:800; color:#fff;">${this.getLabel(it)}</span>
                </div>`).join("")}
            </div>
          </div>`;
      }
    };

    /* =========================================================================
       9. GAME 3: TARGET SPOTTER (GO/NO-GO & 1-BACK SUSTAINED ATTENTION)
       ========================================================================= */
    const TargetSpotterGame = {
      LETTERS: ["A", "B", "C", "E", "H", "K", "M", "P", "R", "S", "T", "X", "Z"],
      settings: { mode: "target", stimulus: "shapes", total: 20, pace: 1500 },
      stream: [],
      targetItem: null,
      hitIndices: [],
      paused: false,
      curIdx: 0,

      renderSetup() {
        ActiveTimers.clearAll();
        const meta = T().cards.targetSpotter;
        document.getElementById("app-main").innerHTML = `
          ${facilitatorBox(meta.title, [
            "<strong>Target Catch Mode:</strong> Show the Target Rule screen first (e.g., clap or tally every time you see a GREEN STAR or the letter X).",
            "<strong>1-Back Match Mode:</strong> Students clap or tally whenever the item on screen is <em>identical</em> to the one immediately before it.",
            "At the end, ask 'How many did you count?' before tapping <strong>Reveal Exact Count</strong> and inspecting the highlighted timeline."
          ])}

          <div class="setup-card">
            <h2>${meta.title}</h2>
            <div class="cfg-group">
              <label class="cfg-label">Attention Mode</label>
              <div class="grid-2">
                <button type="button" onclick="TargetSpotterGame.setSetting('mode','target')" class="sb-btn ${this.settings.mode === 'target' ? 'pill-active' : ''}">🎯 Target Catch (Go / No-Go)</button>
                <button type="button" onclick="TargetSpotterGame.setSetting('mode','oneback')" class="sb-btn ${this.settings.mode === 'oneback' ? 'pill-active' : ''}">🔁 1-Back Match</button>
              </div>
            </div>
            <div class="cfg-group">
              <label class="cfg-label">Stimulus Type</label>
              <div class="grid-2">
                <button type="button" onclick="TargetSpotterGame.setSetting('stimulus','shapes')" class="sb-btn ${this.settings.stimulus === 'shapes' ? 'pill-active' : ''}">🔷 Colored Shapes</button>
                <button type="button" onclick="TargetSpotterGame.setSetting('stimulus','letters')" class="sb-btn ${this.settings.stimulus === 'letters' ? 'pill-active' : ''}">🔤 Letters</button>
              </div>
            </div>
            <div class="cfg-group">
              <label class="cfg-label">Stream Length</label>
              <div class="grid-3">
                ${[15, 20, 30].map(n => `<button type="button" onclick="TargetSpotterGame.setSetting('total',${n})" class="sb-btn ${this.settings.total === n ? 'pill-active' : ''}">${n} Items</button>`).join("")}
              </div>
            </div>
            <div class="cfg-group">
              <label class="cfg-label">Stream Pace</label>
              <div class="grid-3">
                ${[
                  { v: 1000, l: "1.0 sec (Fast)" },
                  { v: 1500, l: "1.5 sec (Steady)" },
                  { v: 2000, l: "2.0 sec (Calm)" }
                ].map(o => `<button type="button" onclick="TargetSpotterGame.setSetting('pace',${o.v})" class="sb-btn ${this.settings.pace === o.v ? 'pill-active' : ''}">${o.l}</button>`).join("")}
              </div>
            </div>
            <button type="button" onclick="TargetSpotterGame.prepareRuleScreen()" class="sb-btn sb-btn-xl btn-emerald">
              Show Target Rule →
            </button>
          </div>
        `;
      },

      setSetting(k, v) { this.settings[k] = v; SoundFX.tap(); this.renderSetup(); },

      makeRandomItem() {
        if (this.settings.stimulus === "letters") {
          const letter = randItem(this.LETTERS);
          return { key: letter, letter, label: "Letter " + letter };
        }
        const shape = randItem(SHAPE_TYPES);
        const color = randItem(SHAPE_COLORS);
        return { key: `${color.name}-${shape}`, shape, color, label: `${tColor(color.name)} ${tShape(shape)}` };
      },

      generateStream() {
        this.stream = [];
        this.hitIndices = [];
        if (this.settings.mode === "target") {
          this.targetItem = this.makeRandomItem();
          const targetCount = Math.max(3, Math.round(this.settings.total * (0.25 + Math.random() * 0.12)));
          const pos = new Set();
          while (pos.size < targetCount) pos.add(Math.floor(Math.random() * this.settings.total));
          for (let i = 0; i < this.settings.total; i++) {
            if (pos.has(i)) { this.stream.push({ ...this.targetItem }); this.hitIndices.push(i); }
            else {
              let d = this.makeRandomItem();
              while (d.key === this.targetItem.key) d = this.makeRandomItem();
              this.stream.push(d);
            }
          }
        } else {
          const pool = [];
          while (pool.length < 5) {
            const it = this.makeRandomItem();
            if (!pool.some(p => p.key === it.key)) pool.push(it);
          }
          for (let i = 0; i < this.settings.total; i++) {
            if (i > 0 && Math.random() < 0.28) {
              this.stream.push({ ...this.stream[i - 1] });
              this.hitIndices.push(i);
            } else {
              let cand = randItem(pool);
              if (i > 0 && cand.key === this.stream[i - 1].key) cand = randItem(pool.filter(p => p.key !== this.stream[i - 1].key));
              this.stream.push({ ...cand });
            }
          }
          if (this.hitIndices.length < 2) {
            const idx = Math.floor(this.settings.total / 2);
            this.stream[idx] = { ...this.stream[idx - 1] };
            this.hitIndices = [];
            for (let i = 1; i < this.stream.length; i++) if (this.stream[i].key === this.stream[i - 1].key) this.hitIndices.push(i);
          }
        }
      },

      renderStimulus(item, size = 215) {
        if (this.settings.stimulus === "letters") {
          return `<div style="font-weight:900; color:#fff; font-size:${Math.round(size * 0.72)}px; line-height:1;">${item.letter}</div>`;
        }
        return renderShapeSVG(item.shape, item.color.hex, size);
      },

      prepareRuleScreen() {
        ActiveTimers.clearAll();
        SoundFX.tap();
        this.generateStream();
        const ruleHtml = this.settings.mode === "target"
          ? `
            <p style="margin:0 0 10px; color:#6ee7b7; font-weight:900; font-size:1.05rem; letter-spacing:0.08em; text-transform:uppercase;">🎯 Target Catch Rule</p>
            <h2 style="margin:0 0 20px; font-size:clamp(1.6rem,3.5vw,2.3rem); font-weight:900; color:#fff;">
              Clap or tally every time you see: <span style="color:var(--amber);">${this.targetItem.label.toUpperCase()}</span>
            </h2>
            <div style="background:#0d1526; border:2px solid rgba(52,211,153,0.45); border-radius:24px; padding:26px; display:inline-flex; align-items:center; justify-content:center; min-width:220px; min-height:200px; margin-bottom:24px;">
              ${this.renderStimulus(this.targetItem, 155)}
            </div>`
          : `
            <p style="margin:0 0 10px; color:#6ee7b7; font-weight:900; font-size:1.05rem; letter-spacing:0.08em; text-transform:uppercase;">🔁 1-Back Match Rule</p>
            <h2 style="margin:0 0 14px; font-size:clamp(1.6rem,3.5vw,2.3rem); font-weight:900; color:#fff;">
              Clap or tally whenever an item is <span style="color:var(--amber);">IDENTICAL</span> to the one right before it!
            </h2>
            <p style="margin:0 0 26px; font-size:1.1rem; color:#cbd5e1;">Stay alert — ${this.settings.total} items will flash one after another.</p>`;

        document.getElementById("app-main").innerHTML = `
          <div id="spotter-stage" class="arena-wrap">
            <div class="hero-prompt-card" style="border-color:rgba(52,211,153,0.45);">
              ${ruleHtml}
              <div class="controls-row">
                <button type="button" onclick="TargetSpotterGame.renderSetup()" class="sb-btn sb-btn-lg">${T().back}</button>
                <button type="button" onclick="TargetSpotterGame.startStream()" class="sb-btn sb-btn-lg btn-emerald">Start Stream →</button>
              </div>
            </div>
          </div>`;
      },

      startStream() {
        ActiveTimers.clearAll();
        this.paused = false;
        this.curIdx = 0;
        runCountdown("spotter-stage", () => this.showStreamItem(0));
      },

      togglePause() {
        this.paused = !this.paused;
        SoundFX.tap();
        const btn = document.getElementById("spotter-pause-btn");
        if (btn) btn.textContent = this.paused ? T().resume : T().pause;
        if (!this.paused) this.showStreamItem(this.curIdx);
        else ActiveTimers.clearAll();
      },

      showStreamItem(idx) {
        if (idx >= this.stream.length) { this.renderCountPrompt(); return; }
        this.curIdx = idx;
        const item = this.stream[idx];
        SoundFX.tick();

        document.getElementById("spotter-stage").innerHTML = `
          <div class="arena-hud">
            <div class="hud-pill" style="color:var(--emerald);">${idx + 1} / ${this.stream.length}</div>
            <div class="hud-cue">${this.settings.mode === "target" ? `Target: <span style="color:var(--amber);">${this.targetItem.label}</span>` : "Rule: 1-Back Match"}</div>
            <button type="button" id="spotter-pause-btn" onclick="TargetSpotterGame.togglePause()" class="sb-btn sb-btn-sm">${T().pause}</button>
          </div>
          <div class="prog-track"><div class="prog-fill prog-fill-emerald" style="width:${((idx + 1) / this.stream.length) * 100}%;"></div></div>
          <div class="stage-card">
            <div class="animate-pop">${this.renderStimulus(item, 225)}</div>
          </div>
        `;

        const gap = 240;
        const showTime = Math.max(420, this.settings.pace - gap);
        ActiveTimers.setTimeout(() => {
          if (this.paused) return;
          const card = document.querySelector("#spotter-stage .stage-card");
          if (card) card.innerHTML = "";
          ActiveTimers.setTimeout(() => { if (!this.paused) this.showStreamItem(idx + 1); }, gap);
        }, showTime);
      },

      renderCountPrompt() {
        ActiveTimers.clearAll();
        SoundFX.finish();
        document.getElementById("spotter-stage").innerHTML = `
          <div class="hero-prompt-card" style="border-color:rgba(52,211,153,0.5);">
            <div style="font-size:3.6rem; margin-bottom:10px;">✋</div>
            <h2 style="margin:0 0 10px; font-size:clamp(1.9rem,4vw,2.8rem); font-weight:900; color:#fff;">How many did you count?</h2>
            <p style="margin:0 0 26px; font-size:1.12rem; color:#cbd5e1;">Ask students to call out or show their tally before revealing the exact answer.</p>
            <button type="button" onclick="TargetSpotterGame.revealResults()" class="sb-btn sb-btn-lg btn-emerald">👁 Reveal Exact Count</button>
          </div>`;
      },

      revealResults() {
        SoundFX.go();
        const hitSet = new Set(this.hitIndices);
        document.getElementById("app-main").innerHTML = `
          <div class="results-card">
            <div class="results-head">
              <div>
                <p style="margin:0 0 4px; color:var(--emerald); font-weight:800; font-size:0.85rem; text-transform:uppercase;">Exact Result</p>
                <h2>Total Matches: <span style="color:var(--amber);">${this.hitIndices.length}</span></h2>
                <p>Green highlighted cards below show the exact positions where matches occurred.</p>
              </div>
              <div class="controls-row">
                <button type="button" onclick="openDebriefModal('targetSpotter')" class="sb-btn">${T().openDebrief}</button>
                <button type="button" onclick="TargetSpotterGame.prepareRuleScreen()" class="sb-btn btn-emerald">${T().playAgain}</button>
                <button type="button" onclick="TargetSpotterGame.renderSetup()" class="sb-btn">${T().settings}</button>
              </div>
            </div>
            <div class="key-grid-10">
              ${this.stream.map((it, idx) => {
                const isHit = hitSet.has(idx);
                return `
                  <div class="key-cell ${isHit ? 'hit-cell' : 'dim-cell'}">
                    <span style="font-size:0.75rem; font-weight:900; color:${isHit ? '#6ee7b7' : '#64748b'};">#${idx + 1}</span>
                    ${this.renderStimulus(it, 46)}
                  </div>`;
              }).join("")}
            </div>
          </div>`;
      }
    };

    /* =========================================================================
       10. GAME 4: MEMORY MATRIX GRID (COORDINATES + LEVEL-UP)
       ========================================================================= */
    const MemoryMatrixGame = {
      COLS: ["A", "B", "C", "D", "E"],
      settings: { size: 4, tiles: 5, duration: 5 },
      targetTiles: new Set(),
      selectedTiles: new Set(),
      phase: "setup",

      renderSetup() {
        ActiveTimers.clearAll();
        this.phase = "setup";
        const maxTiles = this.settings.size === 3 ? 6 : 9;
        if (this.settings.tiles > maxTiles) this.settings.tiles = maxTiles;
        const meta = T().cards.memoryMatrix;

        document.getElementById("app-main").innerHTML = `
          ${facilitatorBox(meta.title, [
            "During <strong>Memorize Phase</strong>, glowing purple tiles appear on the coordinate grid (A–E, 1–5) with a live countdown bar.",
            "In <strong>Recall Phase</strong>, students can tap tiles on the smartboard OR call out coordinates (e.g., 'B2, C4') from their seats.",
            "Tap <strong>Check Pattern</strong> to highlight Hits (Green ✓), Misses (Amber !), and False Taps (Red ✕)."
          ])}

          <div class="setup-card">
            <h2>${meta.title}</h2>
            <div class="cfg-group">
              <label class="cfg-label">Grid Size</label>
              <div class="grid-3">
                ${[3, 4, 5].map(s => `<button type="button" onclick="MemoryMatrixGame.setSetting('size',${s})" class="sb-btn ${this.settings.size === s ? 'pill-active' : ''}">${s} × ${s}</button>`).join("")}
              </div>
            </div>
            <div class="cfg-group">
              <label class="cfg-label">Highlighted Tiles</label>
              <div class="grid-6">
                ${[4, 5, 6, 7, 8, 9].filter(n => n <= maxTiles).map(n => `<button type="button" onclick="MemoryMatrixGame.setSetting('tiles',${n})" class="sb-btn ${this.settings.tiles === n ? 'pill-active' : ''}">${n} Tiles</button>`).join("")}
              </div>
            </div>
            <div class="cfg-group">
              <label class="cfg-label">Memorize Duration</label>
              <div class="grid-3">
                ${[3, 5, 7].map(d => `<button type="button" onclick="MemoryMatrixGame.setSetting('duration',${d})" class="sb-btn ${this.settings.duration === d ? 'pill-active' : ''}">${d} Seconds</button>`).join("")}
              </div>
            </div>
            <button type="button" onclick="MemoryMatrixGame.startRound()" class="sb-btn sb-btn-xl btn-purple">
              Start Memory Matrix →
            </button>
          </div>
        `;
      },

      setSetting(k, v) { this.settings[k] = v; SoundFX.tap(); this.renderSetup(); },

      levelUpAndStart() {
        const maxTiles = this.settings.size === 3 ? 6 : 9;
        if (this.settings.tiles < maxTiles) this.settings.tiles++;
        else if (this.settings.size < 5) { this.settings.size++; this.settings.tiles = 6; }
        this.startRound();
      },

      startRound() {
        ActiveTimers.clearAll();
        SoundFX.go();
        this.targetTiles = new Set();
        this.selectedTiles = new Set();
        const total = this.settings.size * this.settings.size;
        while (this.targetTiles.size < this.settings.tiles) this.targetTiles.add(Math.floor(Math.random() * total));
        this.phase = "memorize";
        this.renderBoard();

        const durMs = this.settings.duration * 1000;
        const start = Date.now();
        ActiveTimers.setInterval(() => {
          const elapsed = Date.now() - start;
          const bar = document.getElementById("matrix-bar");
          if (bar) bar.style.width = `${Math.max(0, 100 - (elapsed / durMs) * 100)}%`;
          if (elapsed >= durMs) {
            ActiveTimers.clearAll();
            SoundFX.tick();
            this.phase = "recall";
            this.renderBoard();
          }
        }, 40);
      },

      toggleTile(idx) {
        if (this.phase !== "recall") return;
        SoundFX.tap();
        if (this.selectedTiles.has(idx)) this.selectedTiles.delete(idx);
        else this.selectedTiles.add(idx);
        this.renderBoard();
      },

      checkPattern() {
        this.phase = "checked";
        SoundFX.finish();
        this.renderBoard();
      },

      renderBoard() {
        const size = this.settings.size;
        let banner = "", controls = "";

        if (this.phase === "memorize") {
          banner = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="color:#d8b4fe; font-weight:900; font-size:1.35rem;">👀 Memorize the Pattern!</span>
              <span style="color:#cbd5e1; font-weight:800;">${this.settings.tiles} Tiles • ${this.settings.duration}s</span>
            </div>
            <div class="prog-track" style="margin-bottom:18px;"><div id="matrix-bar" class="prog-fill prog-fill-purple" style="width:100%;"></div></div>`;
        } else if (this.phase === "recall") {
          banner = `
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:18px;">
              <span style="color:var(--sky); font-weight:900; font-size:1.3rem;">✋ Tap Tiles or Call Coordinates</span>
              <span class="hud-pill" style="font-size:0.98rem; padding:6px 14px;">Selected: ${this.selectedTiles.size} / ${this.settings.tiles}</span>
            </div>`;
          controls = `
            <div class="controls-row" style="margin-top:20px;">
              <button type="button" onclick="MemoryMatrixGame.checkPattern()" class="sb-btn sb-btn-lg btn-emerald">✓ Check Pattern</button>
              <button type="button" onclick="MemoryMatrixGame.renderSetup()" class="sb-btn sb-btn-lg">${T().settings}</button>
            </div>`;
        } else {
          let hits = 0, falseTaps = 0;
          this.selectedTiles.forEach(i => { if (this.targetTiles.has(i)) hits++; else falseTaps++; });
          const misses = this.targetTiles.size - hits;
          const acc = Math.max(0, Math.round((hits / Math.max(this.targetTiles.size, this.selectedTiles.size)) * 100));
          banner = `
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; background:#0d1526; border:1px solid var(--border); border-radius:16px; padding:14px 16px; margin-bottom:18px;">
              <div style="display:flex; flex-wrap:wrap; gap:14px; font-weight:800; font-size:1rem;">
                <span style="color:var(--emerald);">✓ Hits: ${hits}</span>
                <span style="color:var(--amber);">● Missed: ${misses}</span>
                <span style="color:var(--rose);">✕ False: ${falseTaps}</span>
              </div>
              <div style="font-size:1.35rem; font-weight:900; color:#fff;">Accuracy: <span style="color:var(--sky);">${acc}%</span></div>
            </div>`;
          controls = `
            <div class="controls-row" style="margin-top:20px;">
              <button type="button" onclick="MemoryMatrixGame.startRound()" class="sb-btn sb-btn-lg btn-purple">↻ New Pattern</button>
              ${acc === 100 ? `<button type="button" onclick="MemoryMatrixGame.levelUpAndStart()" class="sb-btn sb-btn-lg btn-emerald">⬆ Level Up (+1 Tile)</button>` : ""}
              <button type="button" onclick="openDebriefModal('memoryMatrix')" class="sb-btn">${T().openDebrief}</button>
              <button type="button" onclick="MemoryMatrixGame.renderSetup()" class="sb-btn">${T().settings}</button>
            </div>`;
        }

        let cells = `<div></div>`;
        for (let c = 0; c < size; c++) cells += `<div class="matrix-coord">${this.COLS[c]}</div>`;
        for (let r = 0; r < size; r++) {
          cells += `<div class="matrix-coord">${r + 1}</div>`;
          for (let c = 0; c < size; c++) {
            const idx = r * size + c;
            const coord = this.COLS[c] + (r + 1);
            let cls = "", label = coord;
            if (this.phase === "memorize" && this.targetTiles.has(idx)) cls = "m-lit";
            else if (this.phase === "recall" && this.selectedTiles.has(idx)) cls = "m-sel";
            else if (this.phase === "checked") {
              const isT = this.targetTiles.has(idx), isS = this.selectedTiles.has(idx);
              if (isT && isS) { cls = "m-hit"; label = coord + " ✓"; }
              else if (isT && !isS) { cls = "m-miss"; label = coord + " !"; }
              else if (!isT && isS) { cls = "m-false"; label = coord + " ✕"; }
            }
            cells += `<button type="button" onclick="MemoryMatrixGame.toggleTile(${idx})" class="matrix-tile ${cls}" ${this.phase !== "recall" ? "disabled" : ""}>${label}</button>`;
          }
        }

        document.getElementById("app-main").innerHTML = `
          <div class="matrix-shell">
            ${banner}
            <div class="matrix-grid" style="grid-template-columns:34px repeat(${size}, minmax(0, 1fr));">${cells}</div>
            ${controls}
          </div>`;
      }
    };

    /* =========================================================================
       11. GAME 5: SCHULTE TABLE (TAP + MANUAL SEATED STOPWATCH + CLASS BEST)
       ========================================================================= */
    const SchulteGame = {
      DISTRACT: ["s-c1", "s-c2", "s-c3", "s-c4", "s-c5"],
      settings: { size: 5, colorMode: false, centerDot: true, showHint: true },
      numbers: [],
      cellStyles: [],
      nextTarget: 1,
      startTime: null,
      elapsedMs: 0,
      running: false,
      finished: false,
      bestTimes: { 4: null, 5: null },

      renderSetup() { this.shuffleAndStart(); },

      shuffleAndStart() {
        ActiveTimers.clearAll();
        const total = this.settings.size * this.settings.size;
        this.numbers = Array.from({ length: total }, (_, i) => i + 1);
        for (let i = this.numbers.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [this.numbers[i], this.numbers[j]] = [this.numbers[j], this.numbers[i]];
        }
        this.cellStyles = this.numbers.map(() => randItem(this.DISTRACT));
        this.nextTarget = 1;
        this.startTime = null;
        this.elapsedMs = 0;
        this.running = false;
        this.finished = false;
        this.renderBoard();
      },

      toggleSetting(key, val) {
        this.settings[key] = val !== undefined ? val : !this.settings[key];
        SoundFX.tap();
        if (key === "size") this.shuffleAndStart();
        else this.renderBoard();
      },

      toggleManualTimer() {
        if (this.finished) return;
        SoundFX.tap();
        if (this.running) {
          this.elapsedMs += Date.now() - this.startTime;
          this.running = false;
          ActiveTimers.clearAll();
          this.renderBoard();
        } else {
          this.startStopwatch();
          this.renderBoard();
        }
      },

      startStopwatch() {
        this.startTime = Date.now();
        this.running = true;
        ActiveTimers.clearAll();
        ActiveTimers.setInterval(() => {
          if (!this.running || this.finished) return;
          const sec = ((this.elapsedMs + (Date.now() - this.startTime)) / 1000).toFixed(1);
          const el = document.getElementById("schulte-timer");
          if (el) el.textContent = sec.padStart(4, "0") + "s";
        }, 80);
      },

      tapCell(num, btnEl) {
        if (this.finished) return;
        if (!this.running) this.startStopwatch();
        if (num === this.nextTarget) {
          SoundFX.tap();
          this.nextTarget++;
          const total = this.settings.size * this.settings.size;
          if (this.nextTarget > total) {
            this.finished = true;
            this.running = false;
            this.elapsedMs += Date.now() - this.startTime;
            ActiveTimers.clearAll();
            const sec = this.elapsedMs / 1000;
            const prevBest = this.bestTimes[this.settings.size];
            if (prevBest === null || sec < prevBest) this.bestTimes[this.settings.size] = sec;
            SoundFX.finish();
          }
          this.renderBoard();
        } else {
          SoundFX.error();
          btnEl.classList.add("s-err");
          setTimeout(() => btnEl.classList.remove("s-err"), 260);
        }
      },

      renderBoard() {
        const size = this.settings.size;
        const total = size * size;
        const secVal = this.running ? ((this.elapsedMs + (Date.now() - this.startTime)) / 1000) : (this.elapsedMs / 1000);
        const timerTxt = this.finished ? secVal.toFixed(2) + "s" : secVal.toFixed(1).padStart(4, "0") + "s";
        const best = this.bestTimes[size];
        const meta = T().cards.schulte;

        document.getElementById("app-main").innerHTML = `
          ${facilitatorBox(meta.title, [
            `<strong>Seated Peripheral Focus Mode:</strong> Ask the whole class to fix their eyes on the <strong>Red Center Dot</strong> and silently spot 1 to ${total} while you run the manual stopwatch.`,
            "<strong>Smartboard Relay Mode:</strong> Invite a student up to tap 1, 2, 3… in order as fast as possible — the stopwatch starts automatically on tap 1 and tracks the Session Best time!",
            "Turn on <strong>Color Distractor</strong> to raise visual interference."
          ])}

          <div class="schulte-layout">
            <div class="schulte-panel">
              <div class="stopwatch-box">
                <span style="font-size:0.75rem; font-weight:800; text-transform:uppercase; letter-spacing:0.12em; color:#94a3b8;">Stopwatch</span>
                <div id="schulte-timer" class="stopwatch-digits">${timerTxt}</div>
                ${this.settings.showHint && !this.finished ? `<div style="font-size:0.92rem; font-weight:700; color:#cbd5e1; margin-top:4px;">Next: <span style="color:var(--sky); font-size:1.3rem; font-weight:900;">${this.nextTarget}</span></div>` : ""}
                ${this.finished ? `<div style="font-size:0.98rem; font-weight:800; color:var(--emerald); margin-top:4px;">🎉 Complete! All ${total} found!</div>` : ""}
                ${best !== null ? `<div style="font-size:0.82rem; font-weight:800; color:#fde68a; margin-top:6px;">🏆 Class Best (${size}×${size}): ${best.toFixed(2)}s</div>` : ""}
                ${!this.finished ? `
                  <button type="button" onclick="SchulteGame.toggleManualTimer()" class="sb-btn sb-btn-sm" style="width:100%; margin-top:10px;">
                    ${this.running ? "⏸ Pause Stopwatch" : "▶ Start Seated Stopwatch"}
                  </button>` : ""}
              </div>

              <div class="grid-2">
                <button type="button" onclick="SchulteGame.toggleSetting('size',4)" class="sb-btn sb-btn-sm ${size === 4 ? 'pill-active' : ''}">4×4 (1–16)</button>
                <button type="button" onclick="SchulteGame.toggleSetting('size',5)" class="sb-btn sb-btn-sm ${size === 5 ? 'pill-active' : ''}">5×5 (1–25)</button>
              </div>

              <button type="button" onclick="SchulteGame.toggleSetting('colorMode')" class="sb-btn sb-btn-sm" style="justify-content:space-between; ${this.settings.colorMode ? 'border-color:var(--amber); color:#fde68a;' : ''}">
                <span>🎨 Color Distractor</span><span>${this.settings.colorMode ? "ON" : "OFF"}</span>
              </button>
              <button type="button" onclick="SchulteGame.toggleSetting('centerDot')" class="sb-btn sb-btn-sm" style="justify-content:space-between; ${this.settings.centerDot ? 'border-color:var(--rose); color:#fda4af;' : ''}">
                <span>🔴 Center Focus Dot</span><span>${this.settings.centerDot ? "ON" : "OFF"}</span>
              </button>
              <button type="button" onclick="SchulteGame.toggleSetting('showHint')" class="sb-btn sb-btn-sm" style="justify-content:space-between; ${this.settings.showHint ? 'border-color:var(--sky); color:#7dd3fc;' : ''}">
                <span>💡 Next Number Hint</span><span>${this.settings.showHint ? "ON" : "OFF"}</span>
              </button>

              <button type="button" onclick="SchulteGame.shuffleAndStart()" class="sb-btn btn-amber" style="width:100%;">🔀 Shuffle &amp; Reset</button>
              <button type="button" onclick="openDebriefModal('schulte')" class="sb-btn sb-btn-sm" style="width:100%;">${T().openDebrief}</button>
            </div>

            <div class="schulte-board-card">
              <div class="schulte-grid-wrap">
                ${this.settings.centerDot ? `<div class="schulte-center-dot"><span></span></div>` : ""}
                <div class="schulte-grid" style="grid-template-columns:repeat(${size}, minmax(0, 1fr));">
                  ${this.numbers.map((num, idx) => {
                    const found = num < this.nextTarget;
                    const cls = found ? "s-found" : (this.settings.colorMode ? this.cellStyles[idx] : "");
                    return `<button type="button" onclick="SchulteGame.tapCell(${num}, this)" class="schulte-cell ${cls}">${num}</button>`;
                  }).join("")}
                </div>
              </div>
            </div>
          </div>`;
      }
    };

    /* =========================================================================
       12. GAME 6: RULE-SWITCH CARD SORTER (COGNITIVE FLEXIBILITY)
       ========================================================================= */
    const RuleSwitchGame = {
      SHAPES: ["Circle", "Square", "Triangle"],
      COLOURS: [
        { name: "TEAL",  hex: "#2dd4bf" },
        { name: "AMBER", hex: "#fbbf24" },
        { name: "PLUM",  hex: "#c084fc" }
      ],
      COUNTS: ["1", "2", "3"],
      RULES: ["SHAPE", "COLOUR", "COUNT"],
      settings: { total: 12, switchEvery: 4, pace: 0 }, // pace 0 = untimed, 3500 = 3.5s, 5000 = 5s
      trial: 0,
      rule: "SHAPE",
      prevRule: null,
      isSwitch: false,
      curCard: null,
      totalCorrect: 0,
      stayTotal: 0, stayCorrect: 0,
      switchTotal: 0, switchCorrect: 0,
      history: [],

      renderSetup() {
        ActiveTimers.clearAll();
        const meta = T().cards.ruleSwitch;
        document.getElementById("app-main").innerHTML = `
          ${facilitatorBox(meta.title, [
            "Watch the yellow <strong>Active Rule</strong> banner above the card — sort by <strong>SHAPE</strong>, <strong>COLOUR</strong>, or <strong>COUNT</strong>.",
            "Every few cards, a chime sounds and the rule switches mid-round! Students must drop the old rule immediately.",
            "At the end, compare <strong>Same-Rule Accuracy</strong> vs. <strong>Rule-Switch Accuracy</strong> to discuss cognitive switch cost."
          ])}

          <div class="setup-card">
            <h2>${meta.title}</h2>
            <div class="cfg-group">
              <label class="cfg-label">Round Length</label>
              <div class="grid-2">
                <button type="button" onclick="RuleSwitchGame.setSetting('total',12)" class="sb-btn ${this.settings.total === 12 ? 'pill-active' : ''}">12 Cards (3 Rule Blocks)</button>
                <button type="button" onclick="RuleSwitchGame.setSetting('total',18)" class="sb-btn ${this.settings.total === 18 ? 'pill-active' : ''}">18 Cards (Extended)</button>
              </div>
            </div>
            <div class="cfg-group">
              <label class="cfg-label">Rule Switch Frequency</label>
              <div class="grid-2">
                <button type="button" onclick="RuleSwitchGame.setSetting('switchEvery',4)" class="sb-btn ${this.settings.switchEvery === 4 ? 'pill-active' : ''}">Every 4 Cards (Standard)</button>
                <button type="button" onclick="RuleSwitchGame.setSetting('switchEvery',3)" class="sb-btn ${this.settings.switchEvery === 3 ? 'pill-active' : ''}">Every 3 Cards (High Challenge)</button>
              </div>
            </div>
            <div class="cfg-group">
              <label class="cfg-label">Per-Card Timer</label>
              <div class="grid-3">
                <button type="button" onclick="RuleSwitchGame.setSetting('pace',0)" class="sb-btn ${this.settings.pace === 0 ? 'pill-active' : ''}">Untimed (Class Pace)</button>
                <button type="button" onclick="RuleSwitchGame.setSetting('pace',4500)" class="sb-btn ${this.settings.pace === 4500 ? 'pill-active' : ''}">4.5 sec Limit</button>
                <button type="button" onclick="RuleSwitchGame.setSetting('pace',3000)" class="sb-btn ${this.settings.pace === 3000 ? 'pill-active' : ''}">3.0 sec Reflex</button>
              </div>
            </div>
            <button type="button" onclick="RuleSwitchGame.start()" class="sb-btn sb-btn-xl btn-cyan">
              Start Rule-Switch Challenge →
            </button>
          </div>
        `;
      },

      setSetting(k, v) { this.settings[k] = v; SoundFX.tap(); this.renderSetup(); },

      start() {
        ActiveTimers.clearAll();
        this.trial = 0;
        this.prevRule = null;
        this.totalCorrect = 0;
        this.stayTotal = 0; this.stayCorrect = 0;
        this.switchTotal = 0; this.switchCorrect = 0;
        this.history = [];
        document.getElementById("app-main").innerHTML = `<div id="flex-stage" class="arena-wrap"></div>`;
        runCountdown("flex-stage", () => this.nextCard());
      },

      ruleLabel(rule) {
        if (currentLang === "te") return rule === "SHAPE" ? "ఆకారం (SHAPE)" : (rule === "COLOUR" ? "రంగు (COLOUR)" : "సంఖ్య (COUNT)");
        if (currentLang === "hi") return rule === "SHAPE" ? "आकृति (SHAPE)" : (rule === "COLOUR" ? "रंग (COLOUR)" : "संख्या (COUNT)");
        return rule;
      },

      nextCard() {
        ActiveTimers.clearAll();
        if (this.trial >= this.settings.total) { this.renderSummary(); return; }
        const blockIdx = Math.floor(this.trial / this.settings.switchEvery);
        const newRule = this.RULES[blockIdx % 3];
        this.isSwitch = this.prevRule !== null && newRule !== this.prevRule;
        this.prevRule = newRule;
        this.rule = newRule;
        this.trial++;

        if (this.isSwitch) SoundFX.switchCue();
        else SoundFX.tick();

        const shape = randItem(this.SHAPES);
        const col = randItem(this.COLOURS);
        const cnt = 1 + Math.floor(Math.random() * 3);
        this.curCard = { SHAPE: shape, COLOUR: col.name, COUNT: String(cnt), hex: col.hex };

        let svgs = "";
        for (let i = 0; i < cnt; i++) svgs += renderShapeSVG(shape, col.hex, 76);

        let choices = [];
        if (newRule === "SHAPE") choices = this.SHAPES.map(s => ({ val: s, label: tShape(s) }));
        else if (newRule === "COLOUR") choices = this.COLOURS.map(c => ({ val: c.name, label: tColor(c.name), dot: c.hex }));
        else choices = this.COUNTS.map(n => ({ val: n, label: n + (n === "1" ? " Symbol" : " Symbols") }));

        document.getElementById("flex-stage").innerHTML = `
          <div class="arena-hud">
            <div class="hud-pill" style="color:var(--cyan);">Card ${this.trial} / ${this.settings.total}</div>
            <div class="hud-cue" id="flex-feedback">${this.isSwitch ? "⚡ Rule Switched — Adapt Fast!" : "Follow the active rule banner"}</div>
            <button type="button" onclick="RuleSwitchGame.renderSetup()" class="sb-btn sb-btn-sm">${T().settings}</button>
          </div>
          <div class="prog-track"><div id="flex-bar" class="prog-fill prog-fill-cyan" style="width:${this.settings.pace > 0 ? 100 : Math.round(((this.trial - 1) / this.settings.total) * 100)}%;"></div></div>
          <div class="stage-card">
            <div class="rule-banner-pill ${this.isSwitch ? 'switched' : ''}">
              ${this.isSwitch ? "⚡ RULE SWITCH! " : "Active Rule: "} ${this.ruleLabel(newRule)}
            </div>
            <div class="flex-stim-box animate-pop">${svgs}</div>
          </div>
          <div class="grid-3">
            ${choices.map(ch => `
              <button type="button" onclick="RuleSwitchGame.handleAnswer('${ch.val}')" class="sb-btn sb-btn-lg">
                ${ch.dot ? `<span class="ink-dot" style="background:${ch.dot};"></span>` : ""}
                <span>${ch.label}</span>
              </button>`).join("")}
          </div>
        `;

        if (this.settings.pace > 0) {
          const dur = this.settings.pace;
          const start = Date.now();
          ActiveTimers.setInterval(() => {
            const elapsed = Date.now() - start;
            const bar = document.getElementById("flex-bar");
            if (bar) bar.style.width = `${Math.max(0, 100 - (elapsed / dur) * 100)}%`;
            if (elapsed >= dur) this.handleAnswer("__TIMEOUT__");
          }, 45);
        }
      },

      handleAnswer(ans) {
        ActiveTimers.clearAll();
        const ok = ans === this.curCard[this.rule];
        if (ok) { this.totalCorrect++; SoundFX.tap(); }
        else { SoundFX.error(); }

        if (this.isSwitch) { this.switchTotal++; if (ok) this.switchCorrect++; }
        else { this.stayTotal++; if (ok) this.stayCorrect++; }

        this.history.push({ num: this.trial, rule: this.rule, isSwitch: this.isSwitch, expected: this.curCard[this.rule], ok });
        this.nextCard();
      },

      renderSummary() {
        ActiveTimers.clearAll();
        SoundFX.finish();
        const overall = Math.round((this.totalCorrect / this.settings.total) * 100);
        const stayPct = this.stayTotal ? Math.round((this.stayCorrect / this.stayTotal) * 100) + "%" : "—";
        const swPct   = this.switchTotal ? Math.round((this.switchCorrect / this.switchTotal) * 100) + "%" : "—";

        document.getElementById("app-main").innerHTML = `
          <div class="results-card">
            <div class="results-head">
              <div>
                <h2>Rule-Switch Summary</h2>
                <p>Compare <strong style="color:var(--emerald);">Same-Rule (${stayPct})</strong> vs. <strong style="color:var(--amber);">Rule-Switch (${swPct})</strong> — notice the cognitive switch cost!</p>
              </div>
              <div class="controls-row">
                <button type="button" onclick="openDebriefModal('ruleSwitch')" class="sb-btn">${T().openDebrief}</button>
                <button type="button" onclick="RuleSwitchGame.start()" class="sb-btn btn-cyan">${T().playAgain}</button>
                <button type="button" onclick="RuleSwitchGame.renderSetup()" class="sb-btn">${T().settings}</button>
              </div>
            </div>
            <div class="grid-3" style="margin-bottom:20px;">
              <div class="key-cell"><span style="color:#94a3b8; font-size:0.82rem; font-weight:700;">Overall Accuracy</span><strong style="font-size:2rem; color:var(--cyan);">${overall}%</strong></div>
              <div class="key-cell"><span style="color:#94a3b8; font-size:0.82rem; font-weight:700;">Same-Rule Trials</span><strong style="font-size:2rem; color:var(--emerald);">${stayPct}</strong></div>
              <div class="key-cell"><span style="color:#94a3b8; font-size:0.82rem; font-weight:700;">Rule-Switch Trials</span><strong style="font-size:2rem; color:var(--amber);">${swPct}</strong></div>
            </div>
            <div class="key-grid-6">
              ${this.history.map(h => `
                <div class="key-cell ${h.ok ? 'hit-cell' : ''}" style="${!h.ok ? 'border-color:var(--rose); background:rgba(244,63,94,0.14);' : ''}">
                  <span style="font-size:0.75rem; font-weight:900; color:${h.isSwitch ? 'var(--amber)' : '#94a3b8'};">#${h.num}${h.isSwitch ? ' ⚡SWITCH' : ''}</span>
                  <span style="font-size:0.82rem; font-weight:800; color:var(--cyan);">${h.rule}</span>
                  <span style="font-size:0.92rem; font-weight:900; color:#fff;">${h.ok ? '✓' : '✕'} ${h.expected}</span>
                </div>`).join("")}
            </div>
          </div>`;
      }
    };

    /* =========================================================================
       13. BOOTSTRAP & SERVICE WORKER COMPATIBILITY
       ========================================================================= */
    window.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".lang-opt").forEach(b => b.classList.toggle("active", b.dataset.lang === currentLang));
      document.documentElement.lang = currentLang;
      syncHeaderLabels();
      renderHomeHub();
    });
