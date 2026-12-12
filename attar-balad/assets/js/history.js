/* عطار بلد — سفر در زمان و تور مجازی باغ
   یک ماژول مستقل برای صفحهٔ history.html: خط زمان، همگام‌سازی با جزیرهٔ سه‌بعدی،
   تور تعاملی باغ و کتابخانهٔ گیاهان. بدون وابستگی خارجی. */
(function () {
  "use strict";

  var PAGE = document.body.getAttribute("data-page") || "";
  if (PAGE !== "history") return;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function fa(n) { return window.AB && AB.faNum ? AB.faNum(n) : String(n); }
  function esc(v) { return window.AB && AB.esc ? AB.esc(v) : String(v); }
  function icon(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
  }

  /* ── دادهٔ خط زمان ─────────────────────────────────────────────────── */
  var ERAS = [
    {
      id: "ecbatana", name: "هگمتانه", tag: "دورهٔ ماد", date: "۷۰۰ پ.م", short: "گذرگاه کاروان‌ها",
      lead: "هگمتانه بر سر راه کاروان‌های میان‌رودان و فلات ایران، نخستین نقطهٔ برخورد گیاهان دارویی دو تمدن بود.",
      facts: [
        "کاروان‌های ادویه و دارو از بابل و آشور به فلات ایران می‌رسیدند و هگمتانه ایستگاه میانی این راه بود.",
        "در متون آشوری و بابلی از گیاهان کوهستان‌های ماد یاد شده است.",
        "«هوم» گیاه آیینی هندوایرانی، کهن‌ترین نام گیاهی مشترک این سرزمین‌هاست."
      ],
      plants: [{ name: "آویشن", id: "thyme" }, { name: "مرزه", id: "savory" }, { name: "مریم‌گلی", id: "sage" }],
      source: "منبع: متون آشوری و بابلی؛ اوستا؛ تاریخ ماد.",
      icon: '<path d="M3.6 20.4h16.8"/><path d="M5.6 20.4v-4h12.8v4"/><path d="M7.6 16.4v-4h8.8v4"/><path d="M9.6 12.4V8.4h4.8v4"/><path d="M11.2 8.4V5.2h1.6v3.2"/>'
    },
    {
      id: "persepolis", name: "تخت جمشید", tag: "هخامنشی", date: "۵۱۸ پ.م", short: "انبارهای شاهی",
      lead: "انبارهای شاهی تخت جمشید گیاهان دارویی را با نام و مقدار ثبت می‌کردند؛ سنگ‌نگاره‌ها نیز پیشکش‌آورندگان گیاه را نشان می‌دهند.",
      facts: [
        "کتیبه‌های باروی تخت جمشید سهم گیاهان در جیرهٔ کارگران را ثبت کرده‌اند.",
        "سیر از اقلام ثبت‌شده در همین کتیبه‌هاست.",
        "راه شاهی، ادویه و گیاهان سرزمین‌های دور را به مرکز امپراتوری می‌رساند."
      ],
      plants: [{ name: "زعفران", id: "saffron" }, { name: "زیرهٔ سبز", id: "green-cumin" }, { name: "گشنیز", id: "coriander" }],
      source: "منبع: کتیبه‌های باروی تخت جمشید، ریچارد هالوک (۱۹۶۹).",
      icon: '<path d="M4.4 20.4h15.2"/><path d="M6.8 20.4V10.2M17.2 20.4V10.2"/><path d="M5.2 10.2h13.6"/><path d="M7 10.2c0-2.2 2.3-3.6 5-3.6s5 1.4 5 3.6"/><path d="M9.6 20.4v-6h4.8v6"/><path d="M10.2 4.6h3.6"/>'
    },
    {
      id: "sasanian", name: "گندیشاپور", tag: "ساسانی", date: "۲۲۴ م", short: "دانشگاه و بیمارستان",
      lead: "دانشگاه و بیمارستان گندیشاپور، طب ایرانی، هندی و یونانی را زیر یک سقف گرد آورد و آموزش پزشکی را سازمان داد.",
      facts: [
        "متون یونانی و هندی در گندیشاپور به پهلوی ترجمه شدند.",
        "آموزش پزشکی در کنار بالین بیمار انجام می‌شد؛ بیمارستانی آموزشی، نه فقط درمانگاه.",
        "برزویهٔ طبیب، پزشک نامدار این دوره، در انتقال دانش هند به ایران نقش داشت."
      ],
      plants: [{ name: "هل", id: "cardamom" }, { name: "دارچین", id: "cinnamon" }, { name: "زنجبیل", id: "ginger" }],
      source: "منبع: دانشنامهٔ ایرانیکا، مدخل گندیشاپور؛ تاریخ پزشکی ایران.",
      icon: '<path d="M5.2 20.4V11a6.8 6.8 0 0 1 13.6 0v9.4"/><path d="M3.4 20.4h17.2"/><path d="M9.6 20.4v-5.6a2.4 2.4 0 0 1 4.8 0v5.6"/><path d="M12 4.2v2"/>'
    },
    {
      id: "islamic", name: "قانون ابن‌سینا", tag: "دورهٔ اسلامی", date: "۹۰۰ م", short: "داروشناسی منظم",
      lead: "در سدهٔ چهارم و پنجم، داروشناسی فارسی و عربی به دستگاهی منظم تبدیل شد؛ «قانون» ابن‌سینا قرن‌ها در اروپا تدریس شد.",
      facts: [
        "«الابنیه عن حقایق الادویه» ابومنصور هروی، از نخستین کتاب‌های داروشناسی به فارسی است.",
        "قانون پنج کتاب دارد: از کلیات و مفردات تا قرابادین، یعنی ترکیب داروها.",
        "رازی و جرجانی، مشاهدهٔ بالینی را به ثبت منظم رساندند."
      ],
      plants: [{ name: "بابونه", id: "chamomile" }, { name: "نعنا", id: "peppermint" }, { name: "گل محمدی", id: "rose" }],
      source: "منبع: قانون فی‌الطب ابن‌سینا؛ الابنیه عن حقایق الادویه.",
      icon: '<path d="M12 6.4c-1.9-1.3-4.2-1.7-6.8-1.4v12.6c2.6-.3 4.9 0 6.8 1.4 1.9-1.4 4.2-1.7 6.8-1.4V5c-2.6-.3-4.9 0-6.8 1.4z"/><path d="M12 6.4V19"/><path d="M7.4 9.2c1.2 0 2.2.3 3 .8M7.4 12c1.2 0 2.2.3 3 .8M13.6 10c.8-.5 1.8-.8 3-.8M13.6 12.8c.8-.5 1.8-.8 3-.8"/>'
    },
    {
      id: "safavid", name: "بازار صفوی", tag: "صفوی", date: "۱۵۰۱ م", short: "دکان عطاری",
      lead: "در بازار صفوی، عطار دارو و ادویه و روغن را در یک دکان می‌فروخت و برای بیمار نسخه می‌نوشت.",
      facts: [
        "عطاری‌ها صنفی مستقل با سوگندنامه و نظارت بازار بودند.",
        "گلاب کاشان و عرقیات سنتی، کالایی شناخته‌شده در این دوره بود.",
        "قهوه و چای، عادت‌های تازهٔ نوشیدنی را به زندگی شهری آوردند."
      ],
      plants: [{ name: "گل محمدی", id: "rose" }, { name: "گلاب", id: "rose-water" }, { name: "زعفران", id: "saffron" }],
      source: "منبع: سفرنامه‌های دورهٔ صفوی؛ تاریخ اجتماعی ایران.",
      icon: '<path d="M3.8 20.4h16.4"/><path d="M6.4 20.4v-6.2h11.2v6.2"/><path d="M12 14.2V9.4"/><path d="M8.4 11.6c0-3.2 1.4-5.2 3.6-6.8 2.2 1.6 3.6 3.6 3.6 6.8z"/><path d="M12 4.6v-.8"/>'
    },
    {
      id: "modern", name: "دانشگاه تهران", tag: "معاصر", date: "۱۳۱۳ ش", short: "پژوهش دانشگاهی",
      lead: "با تأسیس دانشگاه تهران، طب سنتی ایران به دانشگاه و آزمایشگاه رسید و اثر گیاهان با روش علمی سنجیده شد.",
      facts: [
        "دانشگاه تهران در ۱۳۱۳ ش بنیان گذاشته شد.",
        "داروسازی نوین در کنار نسخه‌های کهن نشست، نه به‌جای آن.",
        "پژوهش‌های فیتوشیمی ترکیب‌های شاخص گیاهان را شناسایی کرد: تیمول، سافرانال، ژرانیول."
      ],
      plants: [{ name: "آویشن", id: "thyme" }, { name: "زعفران", id: "saffron" }, { name: "بابونه", id: "chamomile" }],
      source: "منبع: تاریخ طب در ایران، محمود نجم‌آبادی؛ پژوهش‌های فیتوشیمی.",
      icon: '<path d="M9.4 3.6h5.2v3.9l4 10.1a2 2 0 0 1-1.9 2.8H7.3a2 2 0 0 1-1.9-2.8l4-10.1z"/><path d="M9.4 7.5h5.2"/><path d="M7.8 15.2h8.4"/>'
    },
    {
      id: "today", name: "عطار بلد", tag: "امروز", date: "اکنون", short: "همان قاعدهٔ قدیم",
      lead: "همان قاعدهٔ قدیم، با ابزار امروز: گیاه را با چشم و بو بشناس، منبعش را روشن کن و تازه بسته‌بندی کن.",
      facts: [
        "هر قلم با تصویر تأییدشده و استاندارد ثابت عکس وارد فروشگاه می‌شود.",
        "هر ادعا در مجله و صفحهٔ محصول به منبع ارجاع می‌دهد؛ بدون منبع، ادعا نمی‌کنیم.",
        "بسته‌بندی در همان روز سفارش انجام می‌شود و تاریخش روی برچسب است."
      ],
      plants: [{ name: "همهٔ محصولات", href: "shop.html" }],
      source: "منبع: استاندارد تصویر و منبع عطار بلد.",
      icon: '<path d="M4.6 10.2h14.8l-1.7 7.2a2.4 2.4 0 0 1-2.3 1.9H8.6a2.4 2.4 0 0 1-2.3-1.9z"/><path d="M9 10.2V7.6a3 3 0 0 1 6 0v2.6"/><path d="M12 3.2v1.4"/><path d="M6.8 13.6h10.4"/>'
    }
  ];

  /* ── دادهٔ تور باغ ─────────────────────────────────────────────────── */
  var STOPS = [
    {
      id: "gate", bed: "bed-gate", short: "ورود", title: "دروازهٔ باغ",
      text: "از قوس ورودی که بگذریم، باغ ایرانی با محور آب آغاز می‌شود: حوض مرکزی، دو کانال عمود بر هم و چهار کرت. این الگوی چهارباغ، هم باغ را می‌سازد و هم مسیر قدم زدن را.",
      fact: "«باغ» در فارسی میانه بخشی محصور از زمین است؛ همان‌جا که آب و گیاه با هم طرح می‌شوند.",
      plants: []
    },
    {
      id: "mint", bed: "bed-mint", short: "کرت اول", title: "کرت نعنا و مرزه",
      text: "نعنا و مرزه در کرت سایه‌دار می‌رویند. نعنا رطوبت و خاک سبک می‌خواهد و مرزه آفتاب؛ برای همین در دو نیمهٔ کرت جدا کاشته می‌شوند.",
      fact: "بهترین زمان برداشت نعنا پیش از گل‌دادن است؛ آن‌وقت برگ‌ها بیشترین عطر را دارند.",
      plants: [{ name: "نعنا", id: "peppermint" }, { name: "مرزه", id: "savory" }]
    },
    {
      id: "rose", bed: "bed-rose", short: "کرت دوم", title: "گلستان محمدی",
      text: "گلستان محمدی قلب باغ است. گل محمدی یک‌بار در سال، در اردیبهشت، گل می‌دهد و همان چند روز، فصل گلاب‌گیری است.",
      fact: "گل محمدی را پیش از طلوع آفتاب می‌چینند تا اسانس در گرمای روز پراکنده نشود.",
      plants: [{ name: "گل محمدی", id: "rose" }, { name: "گلاب", id: "rose-water" }]
    },
    {
      id: "saffron", bed: "bed-saffron", short: "کرت سوم", title: "کرت زعفران",
      text: "کرت زعفران، پاییزِ باغ است: پیازها در خاک خشک می‌نشینند و گل‌ها در آبان بیرون می‌آیند. برداشت دستی و پیش از باز شدن کامل گل است.",
      fact: "برای هر کیلو زعفران حدود ۱۵۰ هزار گل لازم است؛ همین است که به آن «طلای سرخ» می‌گویند.",
      plants: [{ name: "زعفران", id: "saffron" }]
    },
    {
      id: "drying", bed: "bed-drying", short: "کرت چهارم", title: "سایه‌بان خشک‌کردن",
      text: "زیر سایه‌بان، گیاهان روی توری پهن می‌شوند. هوا روان است و آفتاب مستقیم نه؛ رنگ سبز و عطر باید بماند.",
      fact: "خشک‌کردن در سایه دو برابر کندتر از آفتاب است، اما رنگ و ترکیبات گیاه را بهتر نگه می‌دارد.",
      plants: [{ name: "آویشن", id: "thyme" }, { name: "بابونه", id: "chamomile" }, { name: "اسطوخودوس", id: "lavender" }]
    },
    {
      id: "atelier", bed: "bed-atelier", short: "پایان", title: "اتاق عطاری",
      text: "آخرین ایستگاه، اتاق عطاری است: توزین، برچسب، شیشهٔ تیره و بسته‌بندی در همان روز سفارش. این‌جا مسیر باغ به قفسهٔ فروشگاه می‌رسد.",
      fact: "گیاه خشک را در شیشهٔ تیره و دربسته و جای خنک نگه دارید؛ نور و رطوبت دو دشمن اصلی عطرند.",
      plants: [{ name: "زعفران", id: "saffron" }, { name: "آویشن", id: "thyme" }, { name: "گلاب", id: "rose-water" }, { name: "بابونه", id: "chamomile" }]
    }
  ];

  /* ── کتابخانهٔ گیاهان ──────────────────────────────────────────────── */
  var PLANTS = [
    { fa: "زعفران قائنات", en: "Crocus sativus", era: "تخت جمشید", use: "رنگ و عطر آشپزی ایرانی؛ سافرانال ترکیب شاخص آن است.", id: "saffron" },
    { fa: "آویشن", en: "Thymus vulgaris", era: "قانون ابن‌سینا", use: "در طب سنتی گرم و خشک؛ تیمول ترکیب اصلی عطر آن است.", id: "thyme" },
    { fa: "گل محمدی", en: "Rosa damascena", era: "بازار صفوی", use: "پایهٔ گلاب و عرقیات؛ ژرانیول عطر آن را می‌سازد.", id: "rose" },
    { fa: "نعنا", en: "Mentha × piperita", era: "گندیشاپور", use: "دمنوش گوارا و خنک؛ منتول حس خنکی آن را می‌دهد.", id: "peppermint" },
    { fa: "بابونه", en: "Matricaria chamomilla", era: "قانون ابن‌سینا", use: "دمنوش آرام‌بخش شب؛ آلفا-بیزابولول در اسانس آن است.", id: "chamomile" },
    { fa: "دارچین", en: "Cinnamomum verum", era: "راه ادویه", use: "ادویهٔ گرم زمستانی؛ سینامالدهید عطر آن را می‌سازد.", id: "cinnamon" }
  ];

  /* ── منابع ─────────────────────────────────────────────────────────── */
  var SOURCES = [
    { t: "کتیبه‌های باروی تخت جمشید", m: "ریچارد هالوک، ۱۹۶۹ — سند انبارهای شاهی" },
    { t: "الابنیه عن حقایق الادویه", m: "ابومنصور موفق هروی، سدهٔ چهارم هجری" },
    { t: "قانون فی‌الطب", m: "ابن‌سینا، سدهٔ پنجم هجری" },
    { t: "ذخیرهٔ خوارزمشاهی", m: "اسماعیل جرجانی، سدهٔ ششم هجری" },
    { t: "تاریخ طب در ایران", m: "محمود نجم‌آبادی، انتشارات دانشگاه تهران" },
    { t: "دانشنامهٔ ایرانیکا", m: "مدخل‌های گندیشاپور و گیاه‌شناسی" }
  ];

  /* ── خط زمان ───────────────────────────────────────────────────────── */
  var cur = 0;
  var track, card, count, viewer;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function plantChips(list) {
    return list.map(function (p) {
      var href = p.href || ("product.html?id=" + p.id);
      return '<a class="ah-plant-chip" href="' + esc(href) + '"><svg aria-hidden="true"><use href="#i-leaf"/></svg>' + esc(p.name) + "</a>";
    }).join("");
  }

  function buildTrack() {
    track.innerHTML = ERAS.map(function (e, i) {
      return '<button class="ah-stop" type="button" role="tab" id="ahStop' + i + '" aria-selected="false" ' +
        'aria-controls="ahEraCard" data-i="' + i + '">' +
        '<span class="ah-stop__year">' + esc(e.date) + "</span>" +
        '<span class="ah-stop__dot" aria-hidden="true"></span>' +
        '<span class="ah-stop__name">' + esc(e.name) + "</span></button>";
    }).join("");
  }

  function renderEra() {
    var e = ERAS[cur];
    card.innerHTML =
      '<div class="ah-era-card__emblem">' +
        '<span class="ah-era-card__icon">' + icon(e.icon) + "</span>" +
        '<span class="ah-era-card__ghost">' + esc(e.date) + "</span>" +
        '<span class="ah-era-card__step">ایستگاه ' + fa(cur + 1) + " از " + fa(ERAS.length) + "</span>" +
      "</div>" +
      '<div class="ah-era-card__body">' +
        '<div class="ah-era-card__top"><h3>' + esc(e.name) + "</h3>" +
          '<span class="ah-era-card__date">' + esc(e.tag) + "</span></div>" +
        '<p class="ah-era-card__lead">' + esc(e.lead) + "</p>" +
        '<ul class="ah-era-card__facts">' + e.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        (e.plants.length ? '<div class="ah-era-card__plants"><span>گیاهان این دوره:</span>' + plantChips(e.plants) + "</div>" : "") +
        '<p class="ah-era-card__source">' + esc(e.source) + "</p>" +
      "</div>";

    card.classList.remove("is-swap");
    void card.offsetWidth;
    card.classList.add("is-swap");
    card.setAttribute("aria-labelledby", "ahStop" + cur);
    if (count) count.textContent = fa(cur + 1) + " / " + fa(ERAS.length);

    $all(".ah-stop", track).forEach(function (btn, i) {
      var on = i === cur;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
    });
  }

  function selectEra(i, opts) {
    opts = opts || {};
    var next = ((i % ERAS.length) + ERAS.length) % ERAS.length;
    cur = next;
    renderEra();
    if (viewer && viewer.setEra) viewer.setEra(ERAS[cur].id);
    if (opts.scroll) {
      var btn = $("#ahStop" + cur, track);
      if (btn) {
        try { btn.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" }); }
        catch (err) { btn.scrollIntoView(false); }
      }
    }
  }

  function bindTimeline() {
    track.addEventListener("click", function (e) {
      var btn = e.target.closest(".ah-stop");
      if (!btn) return;
      selectEra(+btn.getAttribute("data-i"), { scroll: false });
    });

    track.addEventListener("keydown", function (e) {
      var keys = { ArrowLeft: cur + 1, ArrowRight: cur - 1, Home: 0, End: ERAS.length - 1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      selectEra(keys[e.key], { scroll: true });
      var btn = $("#ahStop" + cur, track);
      if (btn) btn.focus();
    });

    var prev = $("#ahPrev");
    var next = $("#ahNext");
    if (prev) prev.addEventListener("click", function () { selectEra(cur - 1, { scroll: true }); });
    if (next) next.addEventListener("click", function () { selectEra(cur + 1, { scroll: true }); });

    document.addEventListener("era-change", function (e) {
      if (!e.target || e.target.tagName !== "ATTAR-3D-VIEWER" || !e.detail) return;
      var idx = -1;
      ERAS.forEach(function (era, i) { if (era.id === e.detail.id) idx = i; });
      if (idx >= 0 && idx !== cur) selectEra(idx, { scroll: true });
    });
  }

  function bindViewerToggle() {
    var wrap = $("#history3d");
    var btn = $("#history3dBtn");
    if (!wrap || !btn) return;
    var label = btn.querySelector("[data-label]");
    btn.addEventListener("click", function () {
      var opening = wrap.hasAttribute("hidden");
      if (opening) wrap.removeAttribute("hidden");
      else wrap.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", opening ? "true" : "false");
      if (label) label.textContent = opening ? "بستن نمای سه‌بعدی" : "نمای سه‌بعدی همین دوره";
      if (opening) {
        if (viewer && viewer.setEra) viewer.setEra(ERAS[cur].id);
        requestAnimationFrame(function () { if (viewer && viewer.refresh) viewer.refresh(); });
        try { wrap.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" }); } catch (err) {}
      }
    });
  }

  /* ── تور باغ ───────────────────────────────────────────────────────── */
  var tourIndex = 0;
  var tourPanel, tourCount;

  function renderTour() {
    var s = STOPS[tourIndex];
    var pct = Math.round(((tourIndex + 1) / STOPS.length) * 100);
    tourPanel.innerHTML =
      '<div class="ah-tour__top"><span class="ah-tour__count">ایستگاه ' + fa(tourIndex + 1) + " از " + fa(STOPS.length) + "</span>" +
        '<span class="ah-tour__count">' + esc(s.short) + "</span></div>" +
      '<div class="ah-tour__bar" role="progressbar" aria-valuemin="1" aria-valuemax="' + STOPS.length + '" aria-valuenow="' + (tourIndex + 1) + '"><span style="width:' + pct + '%"></span></div>' +
      "<h3>" + esc(s.title) + "</h3>" +
      "<p>" + esc(s.text) + "</p>" +
      '<div class="ah-tour__fact"><svg aria-hidden="true"><use href="#i-leaf"/></svg><span>' + esc(s.fact) + "</span></div>" +
      (s.plants.length ? '<div class="ah-tour__plants">' + plantChips(s.plants) + "</div>" : "") +
      '<div class="ah-tour__nav">' +
        '<button class="ab-btn ab-btn--outline ab-btn--sm" type="button" data-tour-prev>' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.4 5.6 8 12l6.4 6.4"/></svg> قبلی</button>' +
        '<button class="ab-btn ab-btn--sm" type="button" data-tour-next>' +
          (tourIndex === STOPS.length - 1 ? "شروع دوباره" : "قدم بعدی") +
          ' <svg width="15" height="15" aria-hidden="true"><use href="#i-arrow"/></svg></button>' +
      "</div>";

    if (tourCount) tourCount.textContent = fa(tourIndex + 1) + " / " + fa(STOPS.length);

    $all(".ah-hot").forEach(function (hot) {
      var on = hot.getAttribute("data-stop") === s.id;
      hot.classList.toggle("is-active", on);
      hot.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $all(".ah-map__bed, .ah-map__pool").forEach(function (g) {
      g.classList.toggle("is-lit", g.id === s.bed);
    });
  }

  function bindTour() {
    $all(".ah-hot").forEach(function (hot) {
      hot.addEventListener("click", function () {
        var id = hot.getAttribute("data-stop");
        STOPS.forEach(function (s, i) { if (s.id === id) tourIndex = i; });
        renderTour();
      });
    });
    tourPanel.addEventListener("click", function (e) {
      if (e.target.closest("[data-tour-next]")) {
        tourIndex = (tourIndex + 1) % STOPS.length;
        renderTour();
      } else if (e.target.closest("[data-tour-prev]")) {
        tourIndex = (tourIndex - 1 + STOPS.length) % STOPS.length;
        renderTour();
      }
    });
  }

  /* ── گیاهان و منابع ────────────────────────────────────────────────── */
  function renderPlants() {
    var grid = $("#ahPlantGrid");
    if (!grid) return;
    grid.innerHTML = PLANTS.map(function (p) {
      return '<a class="ah-plant" href="product.html?id=' + esc(p.id) + '">' +
        '<span class="ah-plant__era">' + esc(p.era) + "</span>" +
        "<h3>" + esc(p.fa) + "</h3>" +
        '<span class="ah-plant__latin">' + esc(p.en) + "</span>" +
        "<p>" + esc(p.use) + "</p>" +
        '<span class="ah-plant__link">دیدن محصول <svg aria-hidden="true"><use href="#i-arrow"/></svg></span>' +
      "</a>";
    }).join("");
  }

  function renderSources() {
    var list = $("#ahSourceList");
    if (!list) return;
    list.innerHTML = SOURCES.map(function (s, i) {
      return "<li><b>" + fa(i + 1) + "</b><div><strong>" + esc(s.t) + "</strong><span>" + esc(s.m) + "</span></div></li>";
    }).join("");
  }

  /* ── پدیدارشدن هنگام اسکرول ────────────────────────────────────────── */
  function initReveal() {
    var items = $all(".ah-reveal");
    if (!items.length) return;
    if (reduce || !window.IntersectionObserver) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ── راه‌اندازی ────────────────────────────────────────────────────── */
  track = $("#ahTrack");
  card = $("#ahEraCard");
  count = $("#ahEraCount");
  viewer = document.querySelector("attar-3d-viewer");
  tourPanel = $("#ahTourPanel");
  tourCount = $("#ahTourCount");

  if (track && card) {
    buildTrack();
    bindTimeline();
    ERAS.forEach(function (e, i) { if (e.id === "persepolis") cur = i; });
    selectEra(cur, { scroll: false });
    bindViewerToggle();
  }
  if (tourPanel) {
    bindTour();
    renderTour();
  }
  renderPlants();
  renderSources();
  initReveal();
})();
