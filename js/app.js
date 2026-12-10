/* DesiCal AI — app logic. All data stays in localStorage on this device. */
(function () {
  "use strict";

  /* ---------------- i18n (EN + Urdu for main labels) ---------------- */
  var I18N = {
    en: {
      tagline: "Desi & Middle Eastern calorie scanner", kcalLeft: "kcal left", eaten: "eaten",
      protein: "Protein", carbs: "Carbs", fat: "Fat", water: "Water", glasses: "glasses",
      scanMeal: "Scan a meal", searchFood: "Search food",
      estimatesNote: "All calorie & nutrition values are estimates.",
      breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snacks: "Snacks",
      nothingYet: "Nothing logged yet", kcal: "kcal",
      scanTitle: "Scan your meal",
      scanSub: "Take a photo of your plate — AI estimates the dish, calories and macros. Works best with one dish per photo.",
      noPhoto: "No photo yet", takePhoto: "Take / choose photo", analyze: "Analyse with AI",
      noKeyTitle: "AI photo scan needs a free API key",
      noKeyBody: "Add your free Google Gemini API key in Settings to switch on AI photo scanning. The key stays only on this device. AI scan needs an internet connection.",
      openSettings: "Open Settings", manualPick: "Or pick the dish manually",
      aiResult: "AI result — check & adjust", dishName: "Dish", addTo: "Add to", addToDiary: "Add to diary",
      searchTitle: "Food database", searchSub: "No photo? No problem — tap any dish to choose a portion and add it to today's diary.", searchPh: "Search biryani, shawarma, daal…",
      catAll: "All", catDesi: "Desi", catMideast: "Middle Eastern", catGlobal: "Global", catDrinks: "Drinks", catDesserts: "Desserts",
      historyTitle: "Last 7 days", historySub: "Your week at a glance. A day with nothing logged shows 0 — log meals on the Today tab and they appear here.", dailyGoal: "Daily goal",
      settingsTitle: "Settings", goalTitle: "Daily calorie goal", customGoal: "Custom goal (kcal)", saveGoal: "Save goal",
      calcTitle: "Estimate my goal", calcNote: "Uses the Mifflin-St Jeor formula — a standard estimate, not medical advice.",
      weight: "Weight (kg)", height: "Height (cm)", age: "Age", sex: "Sex", male: "Male", female: "Female",
      activity: "Activity level", actSed: "Sedentary (desk job)", actLight: "Light (1–3 workouts/week)",
      actMod: "Moderate (3–5 workouts/week)", actHigh: "Active (6–7 workouts/week)",
      aim: "Aim", aimLose: "Lose weight (−500)", aimKeep: "Maintain weight", aimGain: "Gain weight (+300)",
      calcBtn: "Calculate suggestion",
      apiTitle: "AI scan — Gemini API key",
      apiNote: "Your key is stored only in this browser on this device and is sent only to Google when you scan a photo. It is never sent anywhere else.",
      apiKeyLabel: "Gemini API key", saveKey: "Save key", clearKey: "Remove",
      getKey: "Get a free key from Google AI Studio",
      privacyTitle: "Your privacy",
      privacyBody: "No account and no sign-up. Your diary, water log and settings stay only on this device, inside this browser — DesiCal AI has no server and nothing is uploaded to us. Your Gemini API key also stays on this device and is sent only to Google when you scan a photo. When you scan, that photo is sent to Google Gemini for analysis.",
      prefsTitle: "Preferences", darkMode: "Dark mode", language: "Language",
      aboutTitle: "About & disclaimer",
      navToday: "Today", navScan: "Scan", navSearch: "Search", navHistory: "History", navSettings: "Settings",
      cancel: "Cancel", results: "dishes", added: "Added to diary", deleted: "Entry removed",
      goalSaved: "Goal saved", goalRange: "Enter a goal between 800 and 6000 kcal.", keySaved: "API key saved", keyCleared: "API key removed", noKey: "No key saved",
      keyActive: "AI scan is ON", analysing: "Analysing your photo…",
      aiFailed: "AI scan failed. Check your key and internet, or pick the dish manually.",
      noPhotoYet: "Choose a photo first.", needKeyFirst: "AI scan is off — add your free API key in Settings first, or pick the dish manually.", confidence: "AI confidence",
      suggested: "Suggested goal", applyIt: "Apply {n} kcal", fillCalc: "Fill in weight, height and age first.",
      items: "items", today: "Today"
    },
    ur: {
      tagline: "دیسی و مشرقی کھانوں کا کیلوری اسکینر", kcalLeft: "کیلوری باقی", eaten: "کھائی گئیں",
      protein: "پروٹین", carbs: "کاربز", fat: "چکنائی", water: "پانی", glasses: "گلاس",
      scanMeal: "کھانا اسکین کریں", searchFood: "کھانا تلاش کریں",
      estimatesNote: "تمام کیلوری اور غذائی اقدار تخمینے ہیں۔",
      breakfast: "ناشتہ", lunch: "دوپہر کا کھانا", dinner: "رات کا کھانا", snacks: "اسنیکس",
      nothingYet: "ابھی کچھ شامل نہیں", kcal: "کیلوری",
      scanTitle: "اپنا کھانا اسکین کریں",
      scanSub: "اپنی پلیٹ کی تصویر لیں — AI ڈش، کیلوری اور غذائیت کا اندازہ لگائے گا۔ ایک تصویر میں ایک ڈش بہتر رہتی ہے۔",
      noPhoto: "ابھی تصویر نہیں", takePhoto: "تصویر لیں / منتخب کریں", analyze: "AI سے تجزیہ کریں",
      noKeyTitle: "AI اسکین کے لیے مفت API کلید درکار ہے",
      noKeyBody: "AI فوٹو اسکین آن کرنے کے لیے سیٹنگز میں اپنی مفت Google Gemini API کلید شامل کریں۔ کلید صرف اسی ڈیوائس پر رہتی ہے۔ AI اسکین کے لیے انٹرنیٹ درکار ہے۔",
      openSettings: "سیٹنگز کھولیں", manualPick: "یا ڈش خود منتخب کریں",
      aiResult: "AI نتیجہ — جانچ کر شامل کریں", dishName: "ڈش", addTo: "شامل کریں", addToDiary: "ڈائری میں شامل کریں",
      searchTitle: "کھانوں کا ڈیٹا بیس", searchSub: "تصویر نہیں؟ کوئی بات نہیں — کسی بھی ڈش پر ٹیپ کریں، مقدار منتخب کریں اور آج کی ڈائری میں شامل کریں۔", searchPh: "بریانی، شاورما، دال تلاش کریں…",
      catAll: "تمام", catDesi: "دیسی", catMideast: "مشرقی", catGlobal: "عالمی", catDrinks: "مشروبات", catDesserts: "میٹھا",
      historyTitle: "پچھلے 7 دن", historySub: "آپ کا پورا ہفتہ ایک نظر میں۔ جس دن کچھ شامل نہ ہو وہ 0 نظر آتا ہے — آج کے ٹیب پر کھانے شامل کریں، وہ یہاں نظر آئیں گے۔", dailyGoal: "روزانہ ہدف",
      settingsTitle: "سیٹنگز", goalTitle: "روزانہ کیلوری ہدف", customGoal: "اپنا ہدف (کیلوری)", saveGoal: "ہدف محفوظ کریں",
      calcTitle: "میرا ہدف گنیں",
      calcNote: "Mifflin-St Jeor فارمولا استعمال ہوتا ہے — یہ معیاری تخمینہ ہے، طبی مشورہ نہیں۔",
      weight: "وزن (کلو)", height: "قد (سینٹی میٹر)", age: "عمر", sex: "جنس", male: "مرد", female: "عورت",
      activity: "سرگرمی کی سطح", actSed: "بیٹھے رہنے والا کام", actLight: "ہلکی (ہفتے میں 1–3 ورزش)",
      actMod: "درمیانی (ہفتے میں 3–5 ورزش)", actHigh: "زیادہ (ہفتے میں 6–7 ورزش)",
      aim: "مقصد", aimLose: "وزن گھٹانا (−500)", aimKeep: "وزن برقرار رکھنا", aimGain: "وزن بڑھانا (+300)",
      calcBtn: "تجویز گنیں",
      apiTitle: "AI اسکین — Gemini API کلید",
      apiNote: "آپ کی کلید صرف اس ڈیوائس کے براؤزر میں محفوظ رہتی ہے اور تصویر اسکین کرتے وقت صرف Google کو بھیجی جاتی ہے۔",
      apiKeyLabel: "Gemini API کلید", saveKey: "کلید محفوظ کریں", clearKey: "ہٹائیں",
      getKey: "Google AI Studio سے مفت کلید حاصل کریں",
      privacyTitle: "آپ کی پرائیویسی",
      privacyBody: "نہ کوئی اکاؤنٹ، نہ سائن اپ۔ آپ کی ڈائری، پانی کا ریکارڈ اور سیٹنگز صرف اسی ڈیوائس پر، اسی براؤزر میں رہتی ہیں — DesiCal AI کا کوئی سرور نہیں اور ہمارے پاس کچھ اپ لوڈ نہیں ہوتا۔ آپ کی Gemini کلید بھی اسی ڈیوائس پر رہتی ہے اور تصویر اسکین کرتے وقت صرف Google کو بھیجی جاتی ہے۔ اسکین کرتے وقت وہ تصویر تجزیے کے لیے Google Gemini کو بھیجی جاتی ہے۔",
      prefsTitle: "ترجیحات", darkMode: "ڈارک موڈ", language: "زبان",
      aboutTitle: "تعارف و تنبیہ",
      navToday: "آج", navScan: "اسکین", navSearch: "تلاش", navHistory: "تاریخ", navSettings: "سیٹنگز",
      cancel: "منسوخ", results: "ڈشز", added: "ڈائری میں شامل ہو گیا", deleted: "اندراج ہٹا دیا گیا",
      goalSaved: "ہدف محفوظ ہو گیا", goalRange: "800 سے 6000 کیلوری کے درمیان ہدف لکھیں۔", keySaved: "API کلید محفوظ ہو گئی", keyCleared: "API کلید ہٹا دی گئی", noKey: "کوئی کلید محفوظ نہیں",
      keyActive: "AI اسکین آن ہے", analysing: "آپ کی تصویر کا تجزیہ ہو رہا ہے…",
      aiFailed: "AI اسکین ناکام رہا۔ کلید اور انٹرنیٹ جانچیں، یا ڈش خود منتخب کریں۔",
      noPhotoYet: "پہلے تصویر منتخب کریں۔", needKeyFirst: "AI اسکین بند ہے — پہلے سیٹنگز میں اپنی مفت API کلید شامل کریں، یا ڈش خود منتخب کریں۔", confidence: "AI اعتماد",
      suggested: "تجویز کردہ ہدف", applyIt: "{n} کیلوری لاگو کریں", fillCalc: "پہلے وزن، قد اور عمر لکھیں۔",
      items: "اشیاء", today: "آج"
    }
  };
  // Urdu body copy for About (kept in sync with EN meaning)
  I18N.ur.aboutBody = "DesiCal AI جنوبی ایشیائی اور مشرقی کھانوں کی غذائیت کے تخمینے معیاری شائع شدہ اقدار اور AI تصویری تجزیے کی بنیاد پر دیتا ہے۔ اصل کیلوری ترکیب، تیل اور مقدار کے حساب سے بدل سکتی ہیں۔ یہ ایپ صرف عمومی معلومات کے لیے ہے، طبی یا غذائی مشورہ نہیں۔ اگر آپ کو کوئی بیماری ہے، آپ حاملہ ہیں یا ذیابیطس ہے تو خوراک بدلنے سے پہلے مستند ماہرِ صحت سے مشورہ کریں۔";
  I18N.en.aboutBody = document.querySelector('[data-i18n="aboutBody"]') ? document.querySelector('[data-i18n="aboutBody"]').textContent : "";

  function t(key) {
    var lang = state.settings.lang || "en";
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  /* ---------------- state ---------------- */
  var LS_KEY = "desical_state_v1";
  var MEALS = ["breakfast", "lunch", "dinner", "snacks"];
  var MACRO_GOALS = { p: 120, c: 250, f: 70 }; // bar reference (grams at 2000 kcal); scaled by goal

  function todayKey(d) {
    d = d || new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function defaultState() {
    return {
      settings: { goal: 2000, apiKey: "", theme: "light", lang: "en" },
      entries: {},   // { 'YYYY-MM-DD': [entry,...] }
      water: {}      // { 'YYYY-MM-DD': glasses }
    };
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return defaultState();
      var s = JSON.parse(raw);
      var d = defaultState();
      s.settings = Object.assign(d.settings, s.settings || {});
      s.entries = s.entries || {};
      s.water = s.water || {};
      return s;
    } catch (e) { return defaultState(); }
  }
  var state = loadState();
  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }

  /* ---------------- core math (also exposed for testing) ---------------- */
  function scaleDish(dish, mult) {
    return {
      kcal: Math.round(dish.kcal * mult),
      p: Math.round(dish.p * mult * 10) / 10,
      c: Math.round(dish.c * mult * 10) / 10,
      f: Math.round(dish.f * mult * 10) / 10
    };
  }
  function dayTotals(dateKey) {
    var list = state.entries[dateKey] || [];
    var tot = { kcal: 0, p: 0, c: 0, f: 0, count: list.length };
    list.forEach(function (e) { tot.kcal += e.kcal; tot.p += e.p; tot.c += e.c; tot.f += e.f; });
    tot.p = Math.round(tot.p * 10) / 10; tot.c = Math.round(tot.c * 10) / 10; tot.f = Math.round(tot.f * 10) / 10;
    return tot;
  }
  function addEntry(dateKey, entry) {
    entry.id = "e" + Date.now() + Math.floor(Math.random() * 1e6);
    (state.entries[dateKey] = state.entries[dateKey] || []).push(entry);
    save();
    return entry;
  }
  function dishById(id) {
    for (var i = 0; i < window.DISHES.length; i++) if (window.DISHES[i].id === id) return window.DISHES[i];
    return null;
  }
  window.DesicalCore = { scaleDish: scaleDish, dayTotals: dayTotals, todayKey: todayKey };
  window.Desical = {
    // NOTE: state (incl. the user's API key) is intentionally NOT exposed here.
    addDish: function (dishId, mult, meal, dateKey) {
      var d = dishById(dishId); if (!d) return null;
      var s = scaleDish(d, mult);
      return addEntry(dateKey || todayKey(), {
        dishId: d.id, name: d.name, serving: d.serving + (mult !== 1 ? " × " + mult : ""),
        kcal: s.kcal, p: s.p, c: s.c, f: s.f, meal: meal || "lunch", source: "db"
      });
    },
    setGoal: function (g) { state.settings.goal = g; save(); renderToday(); renderSettings(); },
    renderAll: function () { renderToday(); renderSearch(); renderHistory(); renderSettings(); renderScanState(); }
  };

  /* ---------------- helpers ---------------- */
  function $(sel) { return document.querySelector(sel); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  var toastTimer = null;
  function toast(msg) {
    var n = $("#toast");
    n.textContent = msg; n.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.add("hidden"); }, 2200);
  }
  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }

  /* ---------------- navigation ---------------- */
  var currentView = "today";
  function showView(name) {
    currentView = name;
    document.querySelectorAll(".view").forEach(function (v) { v.classList.toggle("active", v.id === "view-" + name); });
    document.querySelectorAll(".nav-btn").forEach(function (b) { b.classList.toggle("sel", b.dataset.view === name); });
    if (name === "today") renderToday();
    if (name === "history") renderHistory();
    if (name === "scan") renderScanState();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll(".nav-btn").forEach(function (b) {
    b.addEventListener("click", function () { showView(b.dataset.view); });
  });
  $("#quickScan").addEventListener("click", function () { showView("scan"); });
  $("#quickSearch").addEventListener("click", function () { showView("search"); });

  /* ---------------- i18n apply ---------------- */
  function applyI18n() {
    var lang = state.settings.lang || "en";
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (I18N[lang] && I18N[lang][k]) n.textContent = I18N[lang][k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (n) {
      var k = n.getAttribute("data-i18n-ph");
      if (I18N[lang] && I18N[lang][k]) n.setAttribute("placeholder", I18N[lang][k]);
    });
    document.documentElement.lang = lang === "ur" ? "ur" : "en";
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }

  /* ---------------- TODAY ---------------- */
  var RING_C = 2 * Math.PI * 84; // ≈ 527.79
  function renderToday() {
    var key = todayKey();
    var tot = dayTotals(key);
    var goal = state.settings.goal;
    var remaining = goal - tot.kcal;
    $("#headerDate").textContent = new Date().toLocaleDateString(state.settings.lang === "ur" ? "ur-PK" : "en-GB",
      { weekday: "short", day: "numeric", month: "short" });
    $("#ringRemaining").textContent = fmt(Math.abs(remaining));
    $("#ringRemaining").style.color = remaining < 0 ? "var(--danger)" : "";
    document.querySelector(".ring-label").textContent = remaining < 0 ? (state.settings.lang === "ur" ? "کیلوری زیادہ" : "kcal over") : t("kcalLeft");
    $("#ringEaten").textContent = fmt(tot.kcal);
    $("#ringGoal").textContent = fmt(goal);
    var fg = $("#ringFg");
    fg.style.strokeDasharray = RING_C;
    fg.style.strokeDashoffset = RING_C * (1 - Math.min(tot.kcal / goal, 1));
    fg.classList.toggle("over", tot.kcal > goal);
    $("#mProtein").textContent = tot.p; $("#mCarbs").textContent = tot.c; $("#mFat").textContent = tot.f;
    var scale = goal / 2000;
    $("#barProtein").style.width = Math.min(tot.p / (MACRO_GOALS.p * scale) * 100, 100) + "%";
    $("#barCarbs").style.width = Math.min(tot.c / (MACRO_GOALS.c * scale) * 100, 100) + "%";
    $("#barFat").style.width = Math.min(tot.f / (MACRO_GOALS.f * scale) * 100, 100) + "%";
    $("#waterCount").textContent = state.water[key] || 0;

    var wrap = $("#mealsContainer");
    wrap.innerHTML = "";
    var entries = state.entries[key] || [];
    MEALS.forEach(function (meal) {
      var group = el("div", "meal-group");
      var items = entries.filter(function (e) { return e.meal === meal; });
      var mk = items.reduce(function (s, e) { return s + e.kcal; }, 0);
      var head = el("div", "meal-head");
      head.appendChild(el("h3", null, t(meal)));
      head.appendChild(el("span", "meal-kcal", fmt(mk) + " " + t("kcal")));
      group.appendChild(head);
      if (!items.length) {
        group.appendChild(el("p", "meal-empty", t("nothingYet")));
      }
      items.forEach(function (e) {
        var row = el("div", "entry");
        var main = el("div", "entry-main");
        var nm = el("div", "entry-name", e.name);
        if (e.source === "ai") { var tag = el("span", "src-ai", "AI "); nm.appendChild(tag); }
        main.appendChild(nm);
        main.appendChild(el("div", "entry-meta", e.serving + " · P " + e.p + "g · C " + e.c + "g · F " + e.f + "g"));
        var kc = el("div", "entry-kcal", fmt(e.kcal));
        kc.appendChild(el("small", null, t("kcal")));
        var del = el("button", "entry-del", "×");
        del.setAttribute("aria-label", "Delete entry");
        del.addEventListener("click", function () {
          state.entries[key] = (state.entries[key] || []).filter(function (x) { return x.id !== e.id; });
          save(); renderToday(); toast(t("deleted"));
        });
        row.appendChild(main); row.appendChild(kc); row.appendChild(del);
        group.appendChild(row);
      });
      wrap.appendChild(group);
    });
  }
  $("#waterPlus").addEventListener("click", function () {
    var k = todayKey(); state.water[k] = (state.water[k] || 0) + 1; save(); renderToday();
  });
  $("#waterMinus").addEventListener("click", function () {
    var k = todayKey(); state.water[k] = Math.max((state.water[k] || 0) - 1, 0); save(); renderToday();
  });

  /* ---------------- SEARCH ---------------- */
  var searchCat = "all";
  function renderSearch() {
    var q = ($("#searchInput").value || "").trim().toLowerCase();
    var list = window.DISHES.filter(function (d) {
      if (searchCat !== "all" && d.cat !== searchCat) return false;
      if (!q) return true;
      return d.name.toLowerCase().indexOf(q) !== -1 || (d.ur && d.ur.indexOf(q) !== -1);
    });
    $("#resultCount").textContent = list.length + " " + t("results");
    var wrap = $("#dishList");
    wrap.innerHTML = "";
    var catNames = { desi: t("catDesi"), mideast: t("catMideast"), global: t("catGlobal"), drinks: t("catDrinks"), desserts: t("catDesserts") };
    list.forEach(function (d) {
      var b = el("button", "dish-item");
      var main = el("div", "entry-main");
      main.appendChild(el("div", "entry-name", d.name));
      main.appendChild(el("div", "entry-meta", d.serving + " · P " + d.p + "g · C " + d.c + "g · F " + d.f + "g"));
      var tag = el("div", "cat-tag", catNames[d.cat]); main.appendChild(tag);
      var kc = el("div", "entry-kcal", fmt(d.kcal)); kc.appendChild(el("small", null, t("kcal")));
      b.appendChild(main); b.appendChild(kc);
      b.addEventListener("click", function () { openSheet(d); });
      wrap.appendChild(b);
    });
  }
  $("#searchInput").addEventListener("input", renderSearch);
  document.querySelectorAll("#catChips .chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll("#catChips .chip").forEach(function (c) { c.classList.remove("sel"); });
      chip.classList.add("sel");
      searchCat = chip.dataset.cat;
      renderSearch();
    });
  });

  /* ---------------- portion sheet ---------------- */
  var sheetDish = null, sheetMult = 1;
  function defaultMealByTime() {
    var h = new Date().getHours();
    if (h < 11) return "breakfast"; if (h < 16) return "lunch"; if (h < 22) return "dinner"; return "snacks";
  }
  function nutritionHTML(s) {
    return '<div class="nut"><b>' + fmt(s.kcal) + '</b><span>' + t("kcal") + '</span></div>' +
      '<div class="nut"><b>' + s.p + 'g</b><span>' + t("protein") + '</span></div>' +
      '<div class="nut"><b>' + s.c + 'g</b><span>' + t("carbs") + '</span></div>' +
      '<div class="nut"><b>' + s.f + 'g</b><span>' + t("fat") + '</span></div>';
  }
  function setPortionRow(rowEl, current, cb) {
    rowEl.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("sel", parseFloat(b.dataset.mult) === current);
      b.onclick = function () {
        rowEl.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        cb(parseFloat(b.dataset.mult));
      };
    });
  }
  function openSheet(dish) {
    sheetDish = dish; sheetMult = 1;
    $("#sheetDishName").textContent = dish.name;
    $("#sheetServing").textContent = dish.serving;
    var catNames = { desi: t("catDesi"), mideast: t("catMideast"), global: t("catGlobal"), drinks: t("catDrinks"), desserts: t("catDesserts") };
    var catTag = el("span", "cat-tag", catNames[dish.cat]);
    $("#sheetCat").innerHTML = "";
    $("#sheetCat").appendChild(catTag);
    $("#sheetMealSlot").value = defaultMealByTime();
    var upd = function () { $("#sheetNutrition").innerHTML = nutritionHTML(scaleDish(dish, sheetMult)); };
    setPortionRow($("#sheetPortions"), 1, function (m) { sheetMult = m; upd(); });
    upd();
    $("#sheetBackdrop").classList.remove("hidden");
    $("#dishSheet").classList.remove("hidden");
  }
  function closeSheet() {
    $("#sheetBackdrop").classList.add("hidden");
    $("#dishSheet").classList.add("hidden");
  }
  $("#sheetBackdrop").addEventListener("click", closeSheet);
  $("#btnSheetCancel").addEventListener("click", closeSheet);
  $("#btnSheetAdd").addEventListener("click", function () {
    if (!sheetDish) return;
    window.Desical.addDish(sheetDish.id, sheetMult, $("#sheetMealSlot").value);
    closeSheet(); toast(t("added")); showView("today");
  });

  /* ---------------- SCAN / AI ---------------- */
  var photoData = null; // { base64, mime }
  var aiResult = null, aiMult = 1;

  function renderScanState() {
    var hasKey = !!(state.settings.apiKey && state.settings.apiKey.trim());
    $("#noKeyCard").classList.toggle("hidden", hasKey);
    $("#btnAnalyze").disabled = !photoData;
    if (!photoData) $("#scanStatus").textContent = "";
  }
  $("#btnTakePhoto").addEventListener("click", function () { $("#photoInput").click(); });
  $("#btnGoSettings").addEventListener("click", function () { showView("settings"); });
  $("#btnManualPick").addEventListener("click", function () { showView("search"); });

  $("#photoInput").addEventListener("change", function (ev) {
    var file = ev.target.files && ev.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var url = reader.result;
      var img = new Image();
      img.onload = function () {
        // downscale to max 1024px to keep the AI request small
        var max = 1024, w = img.width, h = img.height;
        var ratio = Math.min(1, max / Math.max(w, h));
        var cw = Math.round(w * ratio), ch = Math.round(h * ratio);
        var canvas = document.createElement("canvas");
        canvas.width = cw; canvas.height = ch;
        canvas.getContext("2d").drawImage(img, 0, 0, cw, ch);
        var jpeg = canvas.toDataURL("image/jpeg", 0.85);
        photoData = { base64: jpeg.split(",")[1], mime: "image/jpeg" };
        var prev = $("#scanPreview");
        prev.innerHTML = "";
        var im = document.createElement("img");
        im.src = jpeg; im.alt = "Meal photo";
        prev.appendChild(im);
        $("#aiResultCard").classList.add("hidden");
        renderScanState();
      };
      img.src = url;
    };
    reader.readAsDataURL(file);
  });

  var AI_PROMPT = [
    "You are a nutrition expert for South Asian and Middle Eastern food.",
    "Look at this meal photo and identify the single main dish. Return ONLY a JSON object, no markdown, with keys:",
    "dish (string, dish name, e.g. 'Chicken Biryani'), serving (string describing the visible portion, e.g. '1 plate (about 350 g)'),",
    "calories (number, kcal for that portion), protein (number, grams), carbs (number, grams), fat (number, grams),",
    "confidence (number 0 to 1), alternatives (array of up to 3 other likely dish names, strings).",
    "Use realistic published nutrition values for that cuisine and portion. Be especially accurate for dishes like",
    "biryani, karahi, nihari, haleem, kebab, tikka, shawarma, mandi, kabsa, falafel, hummus and similar."
  ].join(" ");

  function callGemini() {
    var key = (state.settings.apiKey || "").trim();
    // Key goes in a header, never in the URL (URLs end up in logs/history).
    var url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";
    var body = {
      contents: [{
        parts: [
          { text: AI_PROMPT },
          { inline_data: { mime_type: photoData.mime, data: photoData.base64 } }
        ]
      }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
    };
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) return res.text().then(function (txt) { throw new Error("HTTP " + res.status + ": " + txt.slice(0, 160)); });
      return res.json();
    }).then(function (json) {
      var text = json && json.candidates && json.candidates[0] && json.candidates[0].content &&
        json.candidates[0].content.parts && json.candidates[0].content.parts[0] &&
        json.candidates[0].content.parts[0].text;
      if (!text) throw new Error("Empty AI response");
      var parsed = JSON.parse(text);
      if (typeof parsed.calories !== "number") throw new Error("AI response missing calories");
      return parsed;
    });
  }

  $("#btnAnalyze").addEventListener("click", function () {
    var status = $("#scanStatus");
    status.classList.remove("err");
    if (!photoData) { status.textContent = t("noPhotoYet"); return; }
    if (!state.settings.apiKey) { renderScanState(); status.textContent = t("needKeyFirst"); return; }
    status.textContent = t("analysing");
    $("#btnAnalyze").disabled = true;
    callGemini().then(function (r) {
      aiResult = {
        name: String(r.dish || "Unknown dish"),
        serving: String(r.serving || "1 serving"),
        kcal: Math.round(r.calories), p: +r.protein || 0, c: +r.carbs || 0, f: +r.fat || 0,
        confidence: typeof r.confidence === "number" ? r.confidence : null,
        alternatives: Array.isArray(r.alternatives) ? r.alternatives.slice(0, 3) : []
      };
      aiMult = 1;
      showAiResult();
      status.textContent = "";
    }).catch(function (err) {
      status.textContent = t("aiFailed") + " (" + String(err.message || err).slice(0, 120) + ")";
      status.classList.add("err");
    }).finally(function () { $("#btnAnalyze").disabled = false; });
  });

  function showAiResult() {
    $("#aiDishName").value = aiResult.name;
    $("#aiServing").textContent = aiResult.serving;
    $("#aiConfidence").textContent = aiResult.confidence != null
      ? t("confidence") + ": " + Math.round(aiResult.confidence * 100) + "%" : "";
    $("#aiMealSlot").value = defaultMealByTime();
    var altWrap = $("#aiAlternatives");
    altWrap.innerHTML = "";
    aiResult.alternatives.forEach(function (alt) {
      var chip = el("button", "alt-chip", alt);
      chip.addEventListener("click", function () { $("#aiDishName").value = alt; });
      altWrap.appendChild(chip);
    });
    var upd = function () {
      $("#aiNutrition").innerHTML = nutritionHTML(scaleDish(aiResult, aiMult));
    };
    setPortionRow($("#aiPortions"), 1, function (m) { aiMult = m; upd(); });
    upd();
    $("#aiResultCard").classList.remove("hidden");
    $("#aiResultCard").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#btnAiAdd").addEventListener("click", function () {
    if (!aiResult) return;
    var s = scaleDish(aiResult, aiMult);
    addEntry(todayKey(), {
      dishId: null,
      name: $("#aiDishName").value.trim() || aiResult.name,
      serving: aiResult.serving + (aiMult !== 1 ? " × " + aiMult : ""),
      kcal: s.kcal, p: s.p, c: s.c, f: s.f,
      meal: $("#aiMealSlot").value, source: "ai"
    });
    toast(t("added"));
    showView("today");
  });

  /* ---------------- HISTORY ---------------- */
  function renderHistory() {
    $("#chartGoal").textContent = fmt(state.settings.goal);
    var chart = $("#weekChart");
    chart.innerHTML = "";
    var list = $("#historyList");
    list.innerHTML = "";
    var days = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      days.push({ key: todayKey(d), date: d, tot: dayTotals(todayKey(d)) });
    }
    var max = Math.max(state.settings.goal * 1.2, Math.max.apply(null, days.map(function (x) { return x.tot.kcal; })), 1);
    days.forEach(function (x, idx) {
      var col = el("div", "chart-col");
      col.appendChild(el("div", "chart-val", x.tot.kcal ? fmt(x.tot.kcal) : "0"));
      var bar = el("div", "chart-bar");
      bar.style.height = Math.max(3, x.tot.kcal / max * 105) + "px";
      if (x.tot.kcal > state.settings.goal) bar.classList.add("over");
      if (idx === 6) bar.classList.add("today");
      col.appendChild(bar);
      col.appendChild(el("div", "chart-day", x.date.toLocaleDateString("en-GB", { weekday: "narrow" })));
      chart.appendChild(col);
    });
    days.slice().reverse().forEach(function (x, idx) {
      var row = el("div", "hist-row");
      var left = el("div");
      var label = idx === 0 ? t("today") : x.date.toLocaleDateString(state.settings.lang === "ur" ? "ur-PK" : "en-GB",
        { weekday: "long", day: "numeric", month: "short" });
      left.appendChild(el("div", "h-date", label));
      left.appendChild(el("div", "h-meta",
        x.tot.count + " " + t("items") + " · P " + x.tot.p + "g · C " + x.tot.c + "g · F " + x.tot.f + "g"));
      var kc = el("div", "h-kcal", fmt(x.tot.kcal));
      if (x.tot.kcal > state.settings.goal) kc.classList.add("over");
      kc.appendChild(el("small", null, "/ " + fmt(state.settings.goal) + " " + t("kcal")));
      row.appendChild(left); row.appendChild(kc);
      list.appendChild(row);
    });
  }

  /* ---------------- SETTINGS ---------------- */
  function renderSettings() {
    $("#goalCustom").value = state.settings.goal;
    document.querySelectorAll("#goalPresets button").forEach(function (b) {
      b.classList.toggle("sel", parseInt(b.dataset.goal, 10) === state.settings.goal);
    });
    $("#apiKeyInput").value = state.settings.apiKey || "";
    $("#keyStatus").textContent = state.settings.apiKey ? t("keyActive") : t("noKey");
    $("#themeToggle").setAttribute("aria-checked", state.settings.theme === "dark" ? "true" : "false");
    $("#langSelect").value = state.settings.lang || "en";
    $("#dishCountNote").textContent = window.DISHES.length + " " + t("results") + " · v1.0";
    document.documentElement.setAttribute("data-theme", state.settings.theme);
  }
  document.querySelectorAll("#goalPresets button").forEach(function (b) {
    b.addEventListener("click", function () {
      state.settings.goal = parseInt(b.dataset.goal, 10);
      save(); renderSettings(); renderToday(); toast(t("goalSaved"));
    });
  });
  $("#btnSaveGoal").addEventListener("click", function () {
    var v = parseInt($("#goalCustom").value, 10);
    if (v >= 800 && v <= 6000) {
      state.settings.goal = v; save(); renderSettings(); renderToday(); toast(t("goalSaved"));
    } else {
      toast(t("goalRange"));
    }
  });
  $("#btnCalcGoal").addEventListener("click", function () {
    var w = parseFloat($("#msjWeight").value), h = parseFloat($("#msjHeight").value), a = parseFloat($("#msjAge").value);
    if (!w || !h || !a) { $("#calcResult").textContent = t("fillCalc"); return; }
    var bmr = 10 * w + 6.25 * h - 5 * a + ($("#msjSex").value === "male" ? 5 : -161);
    var suggested = Math.round((bmr * parseFloat($("#msjActivity").value) + parseInt($("#msjAim").value, 10)) / 10) * 10;
    $("#calcResult").textContent = t("suggested") + ": " + fmt(suggested) + " " + t("kcal") +
      " (BMR " + fmt(Math.round(bmr)) + ")";
    var apply = $("#btnApplyCalc");
    apply.textContent = t("applyIt").replace("{n}", fmt(suggested));
    apply.classList.remove("hidden");
    apply.onclick = function () {
      state.settings.goal = suggested; save(); renderSettings(); renderToday(); toast(t("goalSaved"));
    };
  });
  $("#btnSaveKey").addEventListener("click", function () {
    var k = $("#apiKeyInput").value.trim();
    if (!k) { toast(t("noKey")); return; }
    state.settings.apiKey = k;
    save(); renderSettings(); renderScanState(); toast(t("keySaved"));
  });
  $("#btnClearKey").addEventListener("click", function () {
    state.settings.apiKey = ""; $("#apiKeyInput").value = "";
    save(); renderSettings(); renderScanState(); toast(t("keyCleared"));
  });
  $("#themeToggle").addEventListener("click", function () {
    state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
    save(); renderSettings();
  });
  $("#langSelect").addEventListener("change", function () {
    state.settings.lang = $("#langSelect").value;
    save(); applyI18n(); window.Desical.renderAll();
  });

  /* ---------------- PWA + init ---------------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
  document.documentElement.setAttribute("data-theme", state.settings.theme);
  applyI18n();
  renderToday();
  renderSearch();
  renderSettings();
  renderScanState();
})();
