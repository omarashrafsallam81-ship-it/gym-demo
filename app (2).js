/* حديد — page behaviour
   1. builds the WhatsApp links
   2. plan picker: choose a plan, then finish on WhatsApp with it written in the message
   3. live open-now line in Cairo time
   No animation, no scroll effects. */

(function () {
  'use strict';

  var SHOP = 'حديد';
  var WA = '201000000000';       // placeholder number, replaced per client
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
    openWa(a, 'السلام عليكم، كنت بشوف صفحة ' + SHOP + ' وعايز أعرف أكتر');
  });

  /* ---------- plan picker ---------- */

  var plans = Array.prototype.slice.call(document.querySelectorAll('.plan'));
  var bar = document.getElementById('joinBar');
  var barText = document.getElementById('joinText');
  var barBtn = document.getElementById('joinBtn');

  function pick(plan) {
    var name = plan.getAttribute('data-plan');
    var price = plan.getAttribute('data-price');

    plans.forEach(function (other) {
      var on = other === plan;
      other.classList.toggle('is-on', on);
      var btn = other.querySelector('.plan__pick');
      if (btn) {
        btn.textContent = on ? 'متختارة' : 'اختار';
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });

    if (barText) {
      barText.innerHTML = 'باقة <b>' + name + '</b> · ' + price + ' ج.م';
    }
    if (barBtn) {
      openWa(barBtn, 'السلام عليكم، عايز أشترك في ' + SHOP + ' على باقة ' + name + ' (' + price + ' ج.م)');
    }
    if (bar) {
      bar.hidden = false;
      document.body.style.paddingBottom = bar.offsetHeight + 'px';
    }
  }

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
      text = 'مفتوح دلوقتي — يقفل ' + clock(today[1]);
      state.className = 'openstate is-open';
    } else if (now.minutes < today[0] * 60) {
      text = 'مقفول دلوقتي — يفتح ' + clock(today[0]);
      state.className = 'openstate is-closed';
    } else {
      var next = HOURS[(now.day + 1) % 7];
      text = 'مقفول دلوقتي — يفتح ' + DAY_NAMES[(now.day + 1) % 7] + ' ' + clock(next[0]);
      state.className = 'openstate is-closed';
    }

    label.textContent = text;

    document.querySelectorAll('.hours__row').forEach(function (row) {
      row.classList.toggle('is-today', parseInt(row.getAttribute('data-day'), 10) === now.day);
    });
  }

  renderOpenState();
  setInterval(renderOpenState, 60000);
})();
