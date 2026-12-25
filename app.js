/* حديد — page behaviour
   1. builds the WhatsApp links
   2. plan picker: choose a plan, then finish on WhatsApp with it written in the message
   3. live open-now line in Cairo time
   No animation, no scroll effects. */

(function () {
  'use strict';

  var SHOP = 'حديد';
  var LANG = 'ar';
  var WA = '966500000000';       // placeholder number, replaced per client
  var TZ = 'Africa/Cairo';

  function wa(text) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  function openWa(a, text) {
    a.href = wa(text);
    a.target = '_blank';
    a.rel = 'noopener';
  }

  document.querySelectorAll('[data-wa="general"]').forEach(function (a) {
    openWa(a, 'السلام عليكم، اطلعت على صفحة ' + SHOP + ' وأرغب في معرفة المزيد');
  });

  /* ---------- plan picker ---------- */

  var plans = Array.prototype.slice.call(document.querySelectorAll('.plan'));
  var bar = document.getElementById('joinBar');
  var barText = document.getElementById('joinText');
  var barBtn = document.getElementById('joinBtn');

  var PLAN_EN = { 'شهر': 'One month', '3 شهور': 'Three months', '6 شهور': 'Six months', 'سنة': 'One year' };
  var current = null;

  function renderBar() {
    if (!current || !bar) return;
    var name = current.getAttribute('data-plan');
    var price = current.getAttribute('data-price');
    var en = document.documentElement.lang === 'en';
    barText.innerHTML = en
      ? 'Plan <b>' + (PLAN_EN[name] || name) + '</b> · ' + price + ' SAR'
      : 'باقة <b>' + name + '</b> · ' + price + ' ريال';
    openWa(barBtn, 'السلام عليكم، أرغب في الاشتراك في ' + SHOP + ' بباقة ' + name + ' (' + price + ' ريال)');
  }

  function pick(plan) {
    current = plan;
    var en = document.documentElement.lang === 'en';

    plans.forEach(function (other) {
      var on = other === plan;
      other.classList.toggle('is-on', on);
      var btn = other.querySelector('.plan__pick');
      if (btn) {
        btn.textContent = on ? (en ? 'Chosen' : 'مختارة') : (en ? 'Choose' : 'اختر');
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });

    renderBar();
    bar.hidden = false;
    document.body.style.paddingBottom = bar.offsetHeight + 'px';
  }

  window.__refreshJoin = function () {
    if (!current) return;
    var en = document.documentElement.lang === 'en';
    plans.forEach(function (other) {
      var btn = other.querySelector('.plan__pick');
      if (!btn) return;
      var on = other === current;
      btn.textContent = on ? (en ? 'Chosen' : 'مختارة') : (en ? 'Choose' : 'اختر');
    });
    renderBar();
  };

  plans.forEach(function (plan) {
    var btn = plan.querySelector('.plan__pick');
    if (btn) {
      btn.addEventListener('click', function () { pick(plan); });
    }
  });

  /* ---------- open now, Cairo time ---------- */

  var HOURS = { 0: [6, 23.5], 1: [6, 23.5], 2: [6, 23.5], 3: [6, 23.5], 4: [6, 23.5], 5: [14, 23.5], 6: [6, 23.5] };
  var DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var DAY_KEYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function cairoNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var get = function (type) {
      for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
      return '';
    };
    var hour = parseInt(get('hour'), 10) % 24;
    return { day: DAY_KEYS[get('weekday')], minutes: hour * 60 + parseInt(get('minute'), 10) };
  }

  var DAY_EN = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  function clockEN(h) {
    var suffix = h < 12 ? 'am' : 'pm';
    var whole = Math.floor(h);
    var h12 = whole % 12 === 0 ? 12 : whole % 12;
    var half = h % 1 ? ':30' : '';
    return h12 + half + ' ' + suffix;
  }

  function clock(h) {
    var suffix = h < 12 ? 'ص' : 'م';
    var whole = Math.floor(h);
    var h12 = whole % 12 === 0 ? 12 : whole % 12;
    var half = h % 1 ? ':30' : '';
    return h12 + half + ' ' + suffix;
  }

  function renderOpenState() {
    var state = document.getElementById('openState');
    var label = document.getElementById('openText');
    if (!state || !label) return;

    var now = cairoNow();
    var today = HOURS[now.day];
    var open = now.minutes >= today[0] * 60 && now.minutes < today[1] * 60;
    var text;

    if (open) {
      text = LANG === 'ar' ? 'مفتوح الآن — يغلق ' + clock(today[1]) : 'Open now — closes ' + clockEN(today[1]);
      state.className = 'openstate is-open';
    } else if (now.minutes < today[0] * 60) {
      text = LANG === 'ar' ? 'مغلق الآن — يفتح ' + clock(today[0]) : 'Closed — opens ' + clockEN(today[0]);
      state.className = 'openstate is-closed';
    } else {
      var next = HOURS[(now.day + 1) % 7];
      text = LANG === 'ar' ? 'مغلق الآن — يفتح ' + DAY_NAMES[(now.day + 1) % 7] + ' ' + clock(next[0]) : 'Closed — opens ' + DAY_EN[(now.day + 1) % 7] + ' ' + clockEN(next[0]);
      state.className = 'openstate is-closed';
    }

    label.textContent = text;

    document.querySelectorAll('.hours__row').forEach(function (row) {
      row.classList.toggle('is-today', parseInt(row.getAttribute('data-day'), 10) === now.day);
    });
  }

  renderOpenState();
  setInterval(renderOpenState, 60000);

  window.__setLang = function (l) { LANG = l; renderOpenState(); };
})();

/* ---------- language switch (AR / EN) ----------
   Walks the text nodes once, keeps the Arabic, and swaps to the English
   dictionary entry for an exact match. No markup changes needed. */

(function () {
  'use strict';

  var EN = {
      "حديد": "Hadeed",
      "صالة تدريب — الرياض": "Training floor — Riyadh",
      "الصالة": "The floor",
      "الباقات": "Plans",
      "الحصص": "Classes",
      "المدربون": "Coaches",
      "المكان": "Visit",
      "جلسة تجريبية": "Free trial",
      "الرياض — حي الياسمين": "Riyadh — Al Yasmin",
      "الحديد": "Iron",
      "لا يكذب": "does not lie",
      "400 متر في حي الياسمين، 6 بارات، ودمبل حتى 40 كيلو. 12 مشتركًا في الحصة، حتى لا ينتظر أحد على الجهاز.": "400 sqm in Al Yasmin. Six barbells, dumbbells to 40 kg. Twelve members per class, so nobody waits for a rack.",
      "احجز جلسة تجريبية": "Book a free trial",
      "شوف الباقات": "See the plans",
      "عضو مشترك": "members",
      "حصة في الأسبوع": "classes a week",
      "مدربين معتمدين": "certified coaches",
      "جلسة تجريبية مجانية": "A free trial session",
      "وأول 7 أيام استرداد كامل، دون أسئلة.": "And a full refund in the first 7 days, no questions.",
      "احجز الآن": "Book now",
      "متر مربع": "square metres",
      "سنة التأسيس": "founded",
      "دفع مرة واحدة · دون تجديد تلقائي": "One payment · no auto-renewal",
      "شهر": "One month",
      "ريال": "SAR",
      "صالة حرة وخزانة، دون حصص.": "Weights and a locker, no classes.",
      "اختر": "Choose",
      "مختارة": "Chosen",
      "3 شهور": "Three months",
      "صالة حرة وجميع الحصص الجماعية.": "Weights and every group class.",
      "6 شهور": "Six months",
      "إضافة إلى تحليل جسم كل 5 أسابيع مع الكابتن خالد.": "Plus a body scan every 5 weeks with Coach Khaled.",
      "سنة": "One year",
      "إضافة إلى 4 حصص شخصية وتجميد شهر.": "Plus four personal sessions and a month of freezing.",
      "12 مشتركًا في الحصة · الحصص الجماعية من باقة 3 شهور": "12 per class · group classes from the 3-month plan",
      "38 حصة في الأسبوع · 12 مشتركًا في الحصة": "38 classes a week · 12 per class",
      "السبت": "Sat",
      "الأحد": "Sun",
      "الاثنين": "Mon",
      "الثلاثاء": "Tue",
      "الأربعاء": "Wed",
      "الخميس": "Thu",
      "الجمعة": "Fri",
      "كروس فيت": "CrossFit",
      "حديد وباور ليفتنج": "Barbell and powerlifting",
      "بوكس": "Boxing",
      "تمدد ويوجا": "Stretch and yoga",
      "تحدي 45 دقيقة": "45-minute challenge",
      "صالة حرة": "Open floor",
      "7:00 ص": "7:00 am",
      "6:00 م": "6:00 pm",
      "8:00 ص": "8:00 am",
      "7:00 م": "7:00 pm",
      "8:30 م": "8:30 pm",
      "9:00 م": "9:00 pm",
      "2:00 م": "2:00 pm",
      "كل مدرب بشهادته": "Every coach, certified",
      "خالد الحربي": "Khaled Alharbi",
      "كروس فيت ولياقة": "CrossFit and conditioning",
      "نورة العتيبي": "Noura Alotaibi",
      "بوكس وتحمّل": "Boxing and endurance",
      "فهد القحطاني": "Fahad Alqahtani",
      "الحديد والباور ليفتنج": "Barbell and powerlifting",
      "ريم الشمري": "Reem Alshammari",
      "يوجا وتمدد": "Yoga and mobility",
      "من الصالة": "Inside the floor",
      "420 متر · 6 بارات": "420 sqm · 6 barbells",
      "أرضية الأثقال — 6 بارات": "Weights floor — six barbells",
      "منطقة الكارديو": "Cardio area",
      "منطقة الحصص — 12 مشتركًا": "Class area — twelve members",
      "كلام المشتركين": "What members say",
      "«اشتركت 3 شهور ونزلت 9 كيلو، والتحليل كل 5 أسابيع خلاني أشوف الفرق على الورق قبل المرآة.»": "“Three months in, nine kilos down. The scan every five weeks showed me the difference on paper before the mirror did.”",
      "«الحصة 12 مشتركًا، فالمدرب بيصحّح الحركة كلها مش نصها. ده اللي فرق معايا في الظهر.»": "“Twelve in a class, so the coach fixes the whole lift, not half of it. That is what changed my back.”",
      "سلطان العتيبي — الرياض": "Sultan Alotaibi — Riyadh",
      "لمى الدوسري — الرياض": "Lama Aldosari — Riyadh",
      "المكان والمواعيد": "Location and hours",
      "حي الياسمين، الرياض": "Al Yasmin, Riyadh",
      "نقرأ المواعيد…": "Reading the hours…",
      "6 ص — 11:30 م": "6 am — 11:30 pm",
      "2 م — 11:30 م": "2 pm — 11:30 pm",
      "حي الياسمين، الرياض — الدور الأول، مقابل حديقة الحي.": "Al Yasmin, Riyadh — first floor, facing the neighbourhood park.",
      "واتساب": "WhatsApp",
      "أول زيارة": "First visit",
      "60 ريالًا، تُخصم من الاشتراك إذا اشتركت في اليوم نفسه.": "SAR 60, credited to your membership if you join the same day.",
      "التجميد": "Freezing",
      "أسبوعان في السنة دون رسوم، وأكثر من ذلك بتقرير طبي.": "Two weeks a year free, more with a medical note.",
      "افتح في خرائط جوجل": "Open in Google Maps",
      "صالة تدريب في حي الياسمين، الرياض. 420 متر، 6 بارات، وحصص بـ12 مشتركًا.": "A training floor in Al Yasmin, Riyadh. 420 sqm, six barbells, twelve members per class.",
      "الصفحة": "Page",
      "تواصل": "Contact",
      "المواعيد": "Hours",
      "إنستجرام": "Instagram",
      "السبت — الخميس: 6 ص — 11:30 م": "Sat — Thu: 6 am — 11:30 pm",
      "الجمعة: 2 م — 11:30 م": "Friday: 2 pm — 11:30 pm",
      "الموقع على الخريطة": "Map location",
      "حديد — صالة تدريب · صفحة تجريبية": "Hadeed — training floor · demo page",
      "تصميم وتنفيذ": "Design and build by",
      "عمر سلام": "Omar Sallam",
      "اختر باقة": "Choose a plan",
      "أكمل على واتساب": "Continue on WhatsApp",
      "الرياض": "Riyadh"
  };

  var saved = [];        // {node, ar}
  var english = false;

  function walk() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    return nodes;
  }

  // a second index that ignores punctuation, dashes and spacing, so a stray
  // comma or a different dash between the markup and the dictionary cannot
  // leave a string untranslated
  function norm(s) {
    return s.replace(/[\u200b-\u200f\u00a0\u060c\u061b,.;:\u00b7\u2022\u2013\u2014\-]/g, ' ')
            .replace(/\s+/g, ' ').trim();
  }
  var NORM = {};
  Object.keys(EN).forEach(function (k) { NORM[norm(k)] = EN[k]; });

  function lookup(s) {
    if (EN[s] !== undefined) return EN[s];
    var n = NORM[norm(s)];
    return n !== undefined ? n : null;
  }

  var nodes = walk();
  nodes.forEach(function (n) {
    var key = n.nodeValue.trim();
    if (lookup(key) !== null) saved.push({ node: n, ar: n.nodeValue, key: key });
  });

  var btn = document.getElementById('langBtn');
  if (!btn) return;

  btn.addEventListener('click', function () {
    english = !english;
    saved.forEach(function (item) {
      var lead = item.ar.match(/^\s*/)[0];
      var tail = item.ar.match(/\s*$/)[0];
      item.node.nodeValue = lead + (english ? lookup(item.key) : item.key) + tail;
    });
    document.documentElement.lang = english ? 'en' : 'ar';
    document.documentElement.dir = english ? 'ltr' : 'rtl';
    btn.textContent = english ? 'ع' : 'EN';
    btn.setAttribute('aria-pressed', english ? 'true' : 'false');
    btn.setAttribute('aria-label', english ? 'العربية' : 'English');
    if (window.__setLang) window.__setLang(english ? 'en' : 'ar');
    if (window.__refreshJoin) window.__refreshJoin();
    var barText = document.getElementById('joinText');
    if (barText && barText.textContent.trim() === 'Choose a plan') barText.textContent = 'Choose a plan';
  });
})();
