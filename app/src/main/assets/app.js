(function () {
  'use strict';

  var ICON = {
    search: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    close: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    bell: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9a6 6 0 10-12 0c0 5-2 5-2 7h16c0-2-2-2-2-7z"/><path d="M10 20a2.2 2.2 0 004 0"/></svg>',
    groups: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/></svg>',
    box: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    layers: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/></svg>',
    trophy: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M8 6H5a3 3 0 003 3M16 6h3a3 3 0 01-3 3"/><path d="M12 13v4M8 21h8M10 17h4v4h-4z"/></svg>',
    play: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    list: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
    aspect: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 9l-2 3 2 3M16 9l2 3-2 3"/></svg>',
    volume: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',
    video: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
    refresh: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 10-2.4 6.5"/><path d="M20 4v7h-7"/></svg>',
    back: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    download: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
    external: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M10 5H5a1 1 0 00-1 1v13a1 1 0 001 1h13a1 1 0 001-1v-5"/></svg>',
    check: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    alert: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9.5 17h-19L12 3z"/><path d="M12 9v5M12 17.5h.01"/></svg>'
  };

  var PALETTE = [
    'linear-gradient(135deg,#7a1f1f,#c0392b)',
    'linear-gradient(135deg,#1f4f7a,#2980b9)',
    'linear-gradient(135deg,#1f6b4a,#27ae60)',
    'linear-gradient(135deg,#6b3f7a,#8e44ad)',
    'linear-gradient(135deg,#7a5a1f,#c9952a)',
    'linear-gradient(135deg,#1f5f6b,#16a085)',
    'linear-gradient(135deg,#7a1f54,#c2185b)',
    'linear-gradient(135deg,#3f4a7a,#5c6bc0)',
    'linear-gradient(135deg,#7a3d1f,#d35400)',
    'linear-gradient(135deg,#2f5f1f,#689f38)'
  ];

  var PACKAGES = [
    { name: 'beIN SPORTS', desc: 'باقة beIN الرياضية الكاملة' },
    { name: 'شاهد MBC', desc: 'قنوات شاهد من MBC' },
    { name: 'شاهد VIP', desc: 'باقة شاهد VIP' },
    { name: 'باقة OSN', desc: 'قنوات OSN' },
    { name: 'قنوات MBC', desc: 'قنوات MBC العامة' },
    { name: 'نتفليكس', desc: 'قنوات نتفليكس' },
    { name: 'شوتايم', desc: 'باقة شوتايم' },
    { name: 'قنوات روتانا', desc: 'قنوات روتانا' },
    { name: 'الأسطورة VIP', desc: 'مجموعة الأسطورة VIP' },
    { name: 'القرآن الكريم', desc: 'تلاوات القرآن الكريم كاملة' },
    { name: 'رياضة عربية', desc: 'قنوات رياضية عربية' },
    { name: 'رياضة عالمية', desc: 'قنوات رياضية عالمية' },
    { name: 'قنوات مصرية', desc: 'قنوات مصرية متنوعة' },
    { name: 'قنوات الأخبار', desc: 'قنوات الأخبار العربية والعالمية' }
  ];

  var CATALOG = null;
  var CATS = [];
  var CHANNELS = [];
  var CONFIG = {};
  var CAT_INDEX = {};
  var SEARCH_INDEX = [];
  var STATE = { cat: 'sport', q: '', searchTimer: 0 };
  var FILTERED = [];
  var SHOWN = 0;
  var HAS_MORE = false;
  var INITIAL_PAGE = 36;
  var PAGE_SIZE = 48;
  var bootLoaded = false;
  var toastTimer = 0;
  var modalReturn = null;
  var OPT = { ci: -1, oi: -1 };
  var UPD = { data: null, loading: false, err: '' };

  var video = document.getElementById('video');

  var P = {
    open: false,
    ci: -1,
    oi: -1,
    data: null,
    seq: 0,
    active: false,
    hls: null,
    autoTries: 0,
    audioOnly: false,
    isAudio: false,
    aspect: 'contain',
    lastH: 0,
    watchdog: 0,
    bufTimer: 0,
    netRetried: false,
    medRetried: false,
    returnCi: -1
  };

  function $(id) { return document.getElementById(id); }
  function ic(name) { return ICON[name] || ''; }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function hasClass(el, c) { return !!(el && el.classList && el.classList.contains(c)); }
  function addClass(el, c) { if (el && el.classList) el.classList.add(c); }
  function removeClass(el, c) { if (el && el.classList) el.classList.remove(c); }
  function toggleClass(el, c, on) { if (!el || !el.classList) return; if (on) el.classList.add(c); else el.classList.remove(c); }
  function closestBy(el, c) {
    var n = el;
    while (n && n !== document) {
      if (n.nodeType === 1 && hasClass(n, c)) return n;
      n = n.parentNode;
    }
    return null;
  }
  function closestAttr(el, attr) {
    var n = el;
    while (n && n !== document) {
      if (n.nodeType === 1 && n.getAttribute && n.getAttribute(attr) !== null) return n;
      n = n.parentNode;
    }
    return null;
  }
  function norm(s) {
    s = String(s === null || s === undefined ? '' : s).toLowerCase();
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    s = s.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627').replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064A');
    s = s.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    return s;
  }
  function pad4(n) { var s = String(n); while (s.length < 4) s = '0' + s; return s; }
  function hashStr(s) {
    var h = 0, i;
    s = String(s || '');
    for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003;
    return h;
  }
  function initials(name) {
    var s = String(name || '').replace(/[^\u0600-\u06FFA-Za-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (!s) return '?';
    var words = s.split(' ');
    if (/[\u0600-\u06FF]/.test(s)) return words[0].substr(0, 2);
    if (words.length >= 2) return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
    return s.substr(0, 2).toUpperCase();
  }
  function arrIndex(list, el) {
    var i;
    for (i = 0; i < list.length; i++) if (list[i] === el) return i;
    return -1;
  }
  function focusEl(el) {
    if (!el) return;
    try { el.focus(); } catch (e) { }
    ensureVisible(el);
  }
  function getPref(k, d) {
    try { var v = window.localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; }
  }
  function setPref(k, v) {
    try { window.localStorage.setItem(k, v); } catch (e) { }
  }
  function initIcons() {
    var els = document.querySelectorAll('[data-ic]'), i;
    for (i = 0; i < els.length; i++) els[i].innerHTML = ic(els[i].getAttribute('data-ic'));
  }
  function xhrJson(url, cb, timeoutMs) {
    var x = new XMLHttpRequest(), done = false;
    function finish(err, data) { if (done) return; done = true; cb(err, data); }
    try { x.open('GET', url, true); } catch (e) { finish({ message: 'تعذر بدء الاتصال' }); return; }
    x.timeout = timeoutMs || 20000;
    x.onreadystatechange = function () {
      if (x.readyState !== 4) return;
      var data = null, err = null;
      if (x.status >= 200 && x.status < 300) {
        try { data = JSON.parse(x.responseText); } catch (e) { err = { message: 'استجابة غير صالحة من الخادم' }; }
      } else if (x.status === 0) {
        err = { message: 'تعذر الاتصال بالخادم الداخلي' };
      } else {
        err = { message: 'خطأ في الاتصال (' + x.status + ')' };
        try { var j = JSON.parse(x.responseText); if (j && j.error) err.message = j.error; } catch (e2) { }
      }
      finish(err, data);
    };
    x.onerror = function () { finish({ message: 'تعذر الاتصال بالخادم الداخلي' }); };
    x.ontimeout = function () { finish({ message: 'انتهت مهلة الاتصال' }); };
    x.onabort = function () { finish({ message: 'تم إلغاء الطلب' }); };
    try { x.send(); } catch (e3) { finish({ message: 'تعذر إرسال الطلب' }); }
  }
  function showToast(msg) {
    var t = $('toast');
    t.textContent = msg;
    addClass(t, 'show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { removeClass(t, 'show'); }, 2600);
  }
  function openExternalUrl(url) {
    if (!url) return;
    try {
      if (window.Android && window.Android.openExternal) window.Android.openExternal(url);
      else window.open(url, '_blank');
    } catch (e) { }
  }

  function qTag(q) {
    q = parseInt(q, 10) || 0;
    if (q <= 0) return '';
    if (q >= 2000) return '4K';
    if (q >= 1400) return '2K';
    if (q >= 1000) return 'FHD';
    if (q >= 700) return 'HD';
    if (q >= 480) return 'SD';
    return q + 'p';
  }
  function pillFor(q) {
    q = parseInt(q, 10) || 0;
    if (q <= 0) return null;
    if (q >= 2000) return { t: '4K', c: 'pill-4k' };
    if (q >= 1400) return { t: '2K', c: 'pill-4k' };
    if (q >= 1000) return { t: 'FHD', c: 'pill-fhd' };
    if (q >= 700) return { t: 'HD', c: 'pill-hd' };
    if (q >= 480) return { t: 'SD', c: 'pill-sd' };
    return { t: q + 'p', c: 'pill-low' };
  }
  function pillsFor(ch) {
    if (ch.audio) return '<span class="pill pill-auto">تلاوة</span>';
    var qs = ch.qs || [], out = '', seen = {}, i, p;
    for (i = 0; i < qs.length; i++) {
      p = pillFor(qs[i]);
      if (!p || seen[p.t]) continue;
      seen[p.t] = 1;
      out += '<span class="pill ' + p.c + '">' + esc(p.t) + '</span>';
    }
    if (!out) out = '<span class="pill pill-auto">بث مباشر</span>';
    return out;
  }

  function cardHtml(ci) {
    var ch = CHANNELS[ci], opts = ch.options || [];
    var grad = PALETTE[hashStr(ch.name) % PALETTE.length];
    var typ = ch.audio
      ? '<span class="card-type audio"><span class="tdot"></span>صوت</span>'
      : '<span class="card-type"><span class="tdot"></span>مباشر</span>';
    var cnt = ch.audio ? (opts.length + ' سورة') : (opts.length + ' خيار');
    return '<button type="button" class="card" data-i="' + ci + '" aria-label="' + esc(ch.name) + '">' +
      '<div class="card-head"><span class="card-num">#' + pad4(ci + 1) + '</span>' + typ + '</div>' +
      '<div class="card-body"><span class="avatar" style="background:' + grad + '">' + esc(initials(ch.name)) + '</span>' +
      '<div class="card-info"><div class="card-name">' + esc(ch.name) + '</div><div class="card-sub">' + esc(ch.group || '') + '</div></div></div>' +
      '<div class="card-foot"><div class="pills">' + pillsFor(ch) + '</div><span class="opts-cnt">' + esc(cnt) + '</span></div>' +
      '</button>';
  }
  function buildCards(from, to) {
    var h = '', i;
    for (i = from; i < to; i++) h += cardHtml(FILTERED[i]);
    return h;
  }
  function getCards() {
    var list = $('grid').querySelectorAll('.card'), out = [], i;
    for (i = 0; i < list.length; i++) out.push(list[i]);
    return out;
  }
  function getCats() {
    var list = $('sideList').querySelectorAll('.cat'), out = [], i;
    for (i = 0; i < list.length; i++) out.push(list[i]);
    return out;
  }
  function sportCount() {
    var i, n = 0;
    for (i = 0; i < CHANNELS.length; i++) if (CHANNELS[i].sport) n++;
    return n;
  }
  function liveCount() {
    var i, n = 0;
    for (i = 0; i < CHANNELS.length; i++) if (!CHANNELS[i].audio) n++;
    return n;
  }
  function findCatByName(name) {
    var i;
    for (i = 0; i < CATS.length; i++) if (CATS[i].name === name) return i;
    return -1;
  }
  function buildSide() {
    var h = '', i, c, grad;
    h += '<button type="button" class="cat quick" data-cat="all">' + ic('layers') + '<span class="cat-n">كل القنوات</span><span class="cnt">' + CHANNELS.length + '</span></button>';
    h += '<button type="button" class="cat quick" data-cat="sport">' + ic('trophy') + '<span class="cat-n">الرياضة</span><span class="cnt">' + sportCount() + '</span></button>';
    h += '<div class="side-sep">المجموعات</div>';
    for (i = 0; i < CATS.length; i++) {
      c = CATS[i];
      grad = PALETTE[(i + 3) % PALETTE.length];
      h += '<button type="button" class="cat" data-cat="' + esc(c.id) + '"><span class="cdot" style="background:' + grad + '"></span><span class="cat-n">' + esc(c.name) + '</span><span class="cnt">' + (c.count || 0) + '</span></button>';
    }
    $('sideList').innerHTML = h;
  }
  function updateSideActive() {
    var list = getCats(), i;
    for (i = 0; i < list.length; i++) toggleClass(list[i], 'active', list[i].getAttribute('data-cat') === STATE.cat);
  }
  function applyFilter() {
    var q = norm(STATE.q), i, ch, cat;
    FILTERED = [];
    if (q) {
      for (i = 0; i < CHANNELS.length; i++) if (SEARCH_INDEX[i].indexOf(q) > -1) FILTERED.push(i);
    } else if (STATE.cat === 'all') {
      for (i = 0; i < CHANNELS.length; i++) FILTERED.push(i);
    } else if (STATE.cat === 'sport') {
      for (i = 0; i < CHANNELS.length; i++) { ch = CHANNELS[i]; if (ch.sport) FILTERED.push(i); }
    } else {
      cat = CAT_INDEX[STATE.cat];
      for (i = 0; i < CHANNELS.length; i++) if (CHANNELS[i].cat === cat) FILTERED.push(i);
    }
  }
  function renderEmpty() {
    var el = $('empty'), qn = norm(STATE.q), h;
    if (FILTERED.length) { el.style.display = 'none'; el.innerHTML = ''; return; }
    if (qn) {
      h = '<div class="empty-ic">' + ic('search') + '</div><div class="empty-t">لا توجد نتائج مطابقة</div>' +
        '<div class="empty-s">لم نعثر على قناة تطابق «' + esc(STATE.q.replace(/^\s+|\s+$/g, '')) + '». جرّب اسمًا آخر أو اختر مجموعة من القائمة.</div>' +
        '<button class="btn" type="button" data-act="clearSearch">' + ic('close') + '<span>مسح البحث</span></button>';
    } else {
      h = '<div class="empty-ic">' + ic('alert') + '</div><div class="empty-t">لا توجد قنوات في هذه المجموعة</div><div class="empty-s">اختر مجموعة أخرى من القائمة.</div>';
    }
    el.innerHTML = h;
    el.style.display = 'flex';
  }
  function updateMore() {
    HAS_MORE = SHOWN < FILTERED.length;
    $('moreWrap').style.display = HAS_MORE ? 'flex' : 'none';
    $('moreBtn').disabled = false;
    $('moreBtn').textContent = HAS_MORE ? ('عرض المزيد (' + (FILTERED.length - SHOWN) + ' متبقية)') : 'عرض المزيد';
  }
  function render(reset) {
    var qn = norm(STATE.q), title, sub, c, ci;
    if (qn) {
      title = 'نتائج البحث';
      sub = 'عن «' + STATE.q.replace(/^\s+|\s+$/g, '') + '» · ' + FILTERED.length + ' نتيجة';
    } else if (STATE.cat === 'all') {
      title = 'كل القنوات';
      sub = 'بث مباشر وتلاوات — مرتّبة حسب المجموعة';
    } else if (STATE.cat === 'sport') {
      title = 'الرياضة';
      sub = 'أهم القنوات الرياضية والمباريات المباشرة';
    } else {
      ci = CAT_INDEX[STATE.cat];
      c = (ci === undefined ? null : CATS[ci]);
      title = c ? c.name : 'القنوات';
      sub = c ? ('مجموعة ' + c.name + ' · ' + (c.count || 0) + ' قناة') : '';
      if (c && c.name === 'القرآن الكريم') sub = 'تلاوات القرآن الكريم كاملة بصوت أشهر القراء';
    }
    $('listTitle').textContent = title;
    $('listSub').textContent = sub;
    $('listCount').textContent = String(FILTERED.length);
    if (reset) {
      SHOWN = Math.min(FILTERED.length, INITIAL_PAGE);
      $('grid').innerHTML = buildCards(0, SHOWN);
    }
    updateMore();
    renderEmpty();
  }
  function loadMore() {
    if (!HAS_MORE) return false;
    var old = SHOWN;
    SHOWN = Math.min(FILTERED.length, SHOWN + PAGE_SIZE);
    if (SHOWN <= old) { updateMore(); return false; }
    $('grid').insertAdjacentHTML('beforeend', buildCards(old, SHOWN));
    updateMore();
    renderEmpty();
    return true;
  }
  function focusFirstCard() {
    var cards = getCards();
    if (cards.length) focusEl(cards[0]);
  }
  function flushSearch() {
    if (STATE.searchTimer) { clearTimeout(STATE.searchTimer); STATE.searchTimer = 0; }
    var val = $('q').value;
    if (STATE.q !== val) {
      STATE.q = val;
      applyFilter();
      render(true);
      $('main').scrollTop = 0;
    }
  }
  function onSearchInput() {
    var val = $('q').value;
    $('qClear').style.display = val ? '' : 'none';
    if (STATE.searchTimer) clearTimeout(STATE.searchTimer);
    STATE.searchTimer = setTimeout(function () {
      STATE.searchTimer = 0;
      var cur = $('q').value;
      if (STATE.q !== cur) {
        STATE.q = cur;
        applyFilter();
        render(true);
        $('main').scrollTop = 0;
      }
    }, 130);
  }
  function clearSearch(focusQuery) {
    if (STATE.searchTimer) { clearTimeout(STATE.searchTimer); STATE.searchTimer = 0; }
    $('q').value = '';
    $('qClear').style.display = 'none';
    STATE.q = '';
    applyFilter();
    render(true);
    $('main').scrollTop = 0;
    if (focusQuery) focusEl($('q'));
  }
  function selectCategory(catId, fromModal) {
    if (STATE.searchTimer) { clearTimeout(STATE.searchTimer); STATE.searchTimer = 0; }
    STATE.cat = String(catId);
    STATE.q = '';
    $('q').value = '';
    $('qClear').style.display = 'none';
    updateSideActive();
    applyFilter();
    render(true);
    $('main').scrollTop = 0;
    if (fromModal) {
      setTimeout(function () {
        if (P.open || topModal()) return;
        var c = document.querySelector('#grid .card');
        if (c) focusEl(c); else focusEl($('btnUpdates'));
      }, 60);
    }
  }

  function topModal() {
    var all = document.querySelectorAll('.mask.open');
    return all.length ? all[all.length - 1] : null;
  }
  function isOpen(id) { var m = $(id); return !!(m && hasClass(m, 'open')); }
  function openModal(id) {
    var m = $(id);
    if (!m) return;
    if (!topModal()) modalReturn = document.activeElement;
    addClass(m, 'open');
    m.setAttribute('aria-hidden', 'false');
  }
  function closeModal(id) {
    var m = $(id);
    if (!m || !hasClass(m, 'open')) return;
    removeClass(m, 'open');
    m.setAttribute('aria-hidden', 'true');
    if (!topModal()) {
      var r = modalReturn;
      modalReturn = null;
      setTimeout(function () {
        if (topModal()) return;
        if (P.open && hasClass($('pError'), 'show')) { focusEl($('errRetry')); return; }
        if (r && r.focus && r.offsetParent !== null) { try { r.focus(); } catch (e) { } }
      }, 0);
    }
  }
  function visibleFocusables(root) {
    var all = root.querySelectorAll('button, a[href]'), out = [], i, el;
    for (i = 0; i < all.length; i++) {
      el = all[i];
      if (el.disabled) continue;
      if (el.offsetParent === null) continue;
      out.push(el);
    }
    return out;
  }
  function focusFirstIn(root) {
    var list = visibleFocusables(root);
    if (list.length) focusEl(list[0]);
  }
  function centerOpt(sel) {
    var list = $('optList');
    if (!list || !sel) return;
    var top = sel.offsetTop - (list.clientHeight - sel.offsetHeight) / 2;
    list.scrollTop = top > 0 ? top : 0;
  }

  function renderOptions(ci, oi) {
    var ch = CHANNELS[ci], opts = ch.options || [], h = '', i, o, tag;
    $('optHeadSub').textContent = ch.name + ' · ' + (ch.audio ? (opts.length + ' سورة') : (opts.length + ' خيار متاح'));
    for (i = 0; i < opts.length; i++) {
      o = opts[i] || {};
      tag = ch.audio ? '' : qTag(o.q);
      h += '<button type="button" class="opt' + (i === oi ? ' active' : '') + '" data-oi="' + i + '">' +
        '<span class="opt-ic">' + (i === oi ? ic('check') : String(i + 1)) + '</span>' +
        '<span class="opt-main"><span class="opt-label">' + esc(o.label || ('خيار ' + (i + 1))) + '</span>' +
        '<span class="opt-meta">' + esc(optMeta(o)) + '</span></span>' +
        (tag ? '<span class="opt-tag">' + esc(tag) + '</span>' : '') +
        '</button>';
    }
    $('optList').innerHTML = h;
  }
  function optMeta(o) {
    var parts = [], n = (o.urls && o.urls.length) || 0;
    if (o.source) parts.push('المصدر: ' + o.source);
    if (o.kind) parts.push(o.kind === 'direct' ? 'رابط مباشر' : String(o.kind));
    if (n > 1) parts.push(n + ' روابط بديلة');
    return parts.join(' · ') || 'بث مباشر';
  }
  function openOptions(ci, oi) {
    if (!P.open || ci < 0 || !CHANNELS[ci]) return;
    OPT.ci = ci; OPT.oi = oi;
    renderOptions(ci, oi);
    openModal('mOptions');
    setTimeout(function () {
      if (!isOpen('mOptions')) return;
      var sel = $('optList').querySelector('.opt.active') || $('optList').querySelector('.opt');
      if (sel) { focusEl(sel); centerOpt(sel); } else focusFirstIn($('mOptions'));
    }, 40);
  }
  function chooseOption(oi) {
    var ci = OPT.ci;
    if (ci < 0) return;
    closeModal('mOptions');
    if (P.open && P.ci === ci) {
      if (oi === P.oi && P.active && !hasClass($('pError'), 'show') && !video.paused) {
        setTimeout(function () { if (P.open && !topModal()) focusEl($('btnOpts')); }, 50);
        return;
      }
      P.oi = oi;
      P.autoTries = 0;
      hideError();
      requestPlay(ci, oi);
      setTimeout(function () {
        if (!P.open || topModal()) return;
        if (hasClass($('pError'), 'show')) focusEl($('errRetry')); else focusEl($('btnOpts'));
      }, 60);
    } else {
      openChannel(ci, oi);
    }
  }

  function renderAspect() {
    var opts = [
      { v: 'contain', n: 'احتواء كامل', d: 'إظهار الفيديو كاملًا مع الحفاظ على أبعاده (افتراضي)' },
      { v: 'fill', n: 'تمديد وملء', d: 'ملء الشاشة بالكامل مع تمديد أبعاد الفيديو' },
      { v: 'cover', n: 'قص وتغطية', d: 'تغطية الشاشة بالكامل مع قص الأطراف الزائدة' }
    ];
    var h = '', i;
    for (i = 0; i < opts.length; i++) {
      h += '<button type="button" class="aspect-opt' + (P.aspect === opts[i].v ? ' active' : '') + '" data-aspect="' + opts[i].v + '">' +
        '<span class="aspect-ic a-' + opts[i].v + '"><b></b></span>' +
        '<span class="aspect-main"><span class="aspect-t">' + esc(opts[i].n) + '</span><span class="aspect-d">' + esc(opts[i].d) + '</span></span>' +
        '<span class="aspect-check">' + ic('check') + '</span></button>';
    }
    $('aspectList').innerHTML = h;
  }
  function openAspect() {
    if (!P.open) return;
    if (P.isAudio || (P.data && P.data.audio)) return;
    renderAspect();
    openModal('mAspect');
    setTimeout(function () {
      if (!isOpen('mAspect')) return;
      var sel = $('aspectList').querySelector('.aspect-opt.active') || $('aspectList').querySelector('.aspect-opt');
      if (sel) focusEl(sel); else focusFirstIn($('mAspect'));
    }, 40);
  }
  function applyAspect() {
    removeClass($('player'), 'aspect-contain');
    removeClass($('player'), 'aspect-fill');
    removeClass($('player'), 'aspect-cover');
    addClass($('player'), 'aspect-' + (P.aspect === 'fill' || P.aspect === 'cover' ? P.aspect : 'contain'));
  }
  function chooseAspect(v) {
    if (v !== 'contain' && v !== 'fill' && v !== 'cover') return;
    P.aspect = v;
    setPref('am_aspect', v);
    applyAspect();
    closeModal('mAspect');
    setTimeout(function () { if (P.open && !topModal()) focusEl($('btnAspect')); }, 60);
  }

  function renderGroups() {
    var h = '', i, active, letter, items = [
      { id: 'all', name: 'كل القنوات', count: CHANNELS.length, icon: 'layers' },
      { id: 'sport', name: 'الرياضة', count: sportCount(), icon: 'trophy' }
    ];
    for (i = 0; i < items.length; i++) {
      active = STATE.cat === items[i].id;
      h += '<button type="button" class="group-btn' + (active ? ' active' : '') + '" data-gcat="' + esc(items[i].id) + '">' +
        '<span class="g-ic">' + ic(items[i].icon) + '</span><span class="g-n">' + esc(items[i].name) + '</span><span class="g-c">' + items[i].count + '</span></button>';
    }
    for (i = 0; i < CATS.length; i++) {
      active = STATE.cat === CATS[i].id;
      letter = initials(CATS[i].name);
      h += '<button type="button" class="group-btn' + (active ? ' active' : '') + '" data-gcat="' + esc(CATS[i].id) + '">' +
        '<span class="g-ic">' + esc(letter) + '</span><span class="g-n">' + esc(CATS[i].name) + '</span><span class="g-c">' + (CATS[i].count || 0) + '</span></button>';
    }
    $('groupsBody').innerHTML = h;
  }
  function openGroups() {
    renderGroups();
    openModal('mGroups');
    setTimeout(function () {
      if (!isOpen('mGroups')) return;
      var sel = $('groupsBody').querySelector('.group-btn.active') || $('groupsBody').querySelector('.group-btn');
      if (sel) focusEl(sel); else focusFirstIn($('mGroups'));
    }, 40);
  }
  function renderPackages() {
    var h = '', i, ci, c, grad;
    for (i = 0; i < PACKAGES.length; i++) {
      ci = findCatByName(PACKAGES[i].name);
      if (ci < 0) continue;
      c = CATS[ci];
      grad = PALETTE[i % PALETTE.length];
      h += '<button type="button" class="pkg-btn" data-pcat="' + esc(c.id) + '">' +
        '<span class="pkg-ic" style="background:' + grad + '">' + esc(initials(c.name)) + '</span>' +
        '<span class="pkg-info"><span class="pkg-name">' + esc(c.name) + '</span><span class="pkg-desc">' + esc(PACKAGES[i].desc) + '</span></span>' +
        '<span class="pkg-cnt">' + (c.count || 0) + ' قناة</span></button>';
    }
    if (!h) h = '<div class="pkg-empty">لا توجد باقات متاحة حاليًا.</div>';
    $('packagesBody').innerHTML = h;
  }
  function openPackages() {
    renderPackages();
    openModal('mPackages');
    setTimeout(function () {
      if (!isOpen('mPackages')) return;
      var sel = $('packagesBody').querySelector('.pkg-btn');
      if (sel) focusEl(sel); else focusFirstIn($('mPackages'));
    }, 40);
  }
  function chooseFromModal(modalId, catId) {
    closeModal(modalId);
    selectCategory(catId, true);
  }

  function updateBadge() {
    toggleClass($('btnUpdates'), 'has-upd', !!(UPD.data && UPD.data.hasUpdate));
  }
  function focusUpdatesAfterRender() {
    if (!isOpen('mUpdates')) return;
    var ae = document.activeElement;
    if (ae && closestBy(ae, 'sheet')) return;
    var b = $('updRefresh');
    if (!b || b.disabled) {
      var list = visibleFocusables($('mUpdates'));
      b = list.length ? list[0] : null;
    }
    if (b) { try { b.focus(); } catch (e) { } }
  }
  function renderUpdates() {
    var box = $('updBody'), h = '', d = UPD.data, i, st, sc, notes, up, has, cur, latest, remoteMsg;
    if (UPD.loading && !d) {
      box.innerHTML = '<div class="u-loading"><div class="spinner"></div><span>جاري فحص التحديثات…</span></div>';
      focusUpdatesAfterRender();
      return;
    }
    if (!d) {
      h = '<div class="u-empty">تعذر تحميل بيانات التحديثات.<br>تحقق من الاتصال ثم أعد المحاولة.</div>' +
        '<div class="u-actions"><button type="button" class="btn sm" id="updRefresh" data-act="refresh">' + ic('refresh') + '<span>إعادة الفحص</span></button></div>';
      box.innerHTML = h;
      focusUpdatesAfterRender();
      return;
    }
    cur = d.currentVersion || '1.0.0';
    latest = d.version || cur;
    has = !!d.hasUpdate;
    h += '<div class="u-ver"><div><div class="u-ver-k">الإصدار الحالي</div><div class="u-ver-v">' + esc(cur) + '</div></div>' +
      '<span class="u-state ' + (has ? 'new' : 'ok') + '">' + (has ? ('يتوفر إصدار ' + esc(latest)) : 'أنت على أحدث إصدار') + '</span></div>';
    h += '<div class="u-actions">';
    h += '<button type="button" class="btn sm" id="updRefresh" data-act="refresh"' + (UPD.loading ? ' disabled' : '') + '>' + ic('refresh') + '<span>' + (UPD.loading ? 'جاري الفحص…' : 'إعادة الفحص') + '</span></button>';
    if (has && d.apkUrl) h += '<button type="button" class="btn sm gold" data-act="download">' + ic('download') + '<span>تحميل التحديث</span></button>';
    if (d.repoUrl || CONFIG.repoUrl) h += '<button type="button" class="btn sm" data-act="repo">' + ic('external') + '<span>فتح المستودع</span></button>';
    h += '</div>';
    if (UPD.err) remoteMsg = '<div class="u-remote err">تعذر فحص المستودع: ' + esc(UPD.err) + ' — يتم عرض البيانات المحفوظة أو المدمجة.</div>';
    else if (d.fresh) remoteMsg = '<div class="u-remote">تم الفحص من المستودع · الإصدار الأحدث: ' + esc(latest) + '</div>';
    else if (d.fromCache) remoteMsg = '<div class="u-remote">تعذر الاتصال بالمستودع · يتم عرض آخر نسخة محفوظة.</div>';
    else remoteMsg = '<div class="u-remote">يتم عرض بيانات التحديث المدمجة مع التطبيق.</div>';
    h += remoteMsg;
    notes = d.releaseNotes || [];
    if (notes.length) {
      h += '<div class="u-sec-t">' + ic('check') + '<span>جديد هذا الإصدار</span></div><ul class="u-notes">';
      for (i = 0; i < notes.length; i++) h += '<li>' + esc(notes[i]) + '</li>';
      h += '</ul>';
    }
    up = d.upcoming || [];
    if (up.length) {
      h += '<div class="u-sec-t">' + ic('bell') + '<span>التحديثات القادمة</span></div>';
      for (i = 0; i < up.length; i++) {
        st = String(up[i].status || 'قادم');
        sc = st.indexOf('قيد') >= 0 ? 'st-doing' : (st.indexOf('مستمر') >= 0 ? 'st-going' : 'st-soon');
        h += '<div class="up-item"><span class="up-badge ' + sc + '">' + esc(st) + '</span><div class="up-main">' +
          '<div class="up-t">' + esc(up[i].title || '') + '</div><div class="up-d">' + esc(up[i].desc || '') + '</div>' +
          (up[i].eta ? '<div class="up-eta">' + esc(up[i].eta) + '</div>' : '') + '</div></div>';
      }
    }
    box.innerHTML = h;
    focusUpdatesAfterRender();
  }
  function fetchUpdates(check) {
    if (UPD.loading) return;
    UPD.loading = true;
    UPD.err = '';
    if (isOpen('mUpdates')) renderUpdates();
    xhrJson('/api/updates' + (check ? '?check=1' : ''), function (err, data) {
      UPD.loading = false;
      if (err) UPD.err = err.message || 'تعذر الاتصال';
      else if (!data || !data.version) UPD.err = (data && data.error) || 'استجابة غير صالحة';
      else { UPD.data = data; UPD.err = ''; updateBadge(); }
      if (isOpen('mUpdates')) renderUpdates();
    }, 30000);
  }
  function openUpdates() {
    openModal('mUpdates');
    renderUpdates();
    fetchUpdates(true);
    setTimeout(function () {
      if (!isOpen('mUpdates')) return;
      var b = $('updRefresh') || $('mUpdates').querySelector('.xbtn');
      if (b) { try { b.focus(); } catch (e) { } }
    }, 40);
  }
  function handleUpdatesClick(act) {
    if (act === 'refresh') fetchUpdates(true);
    else if (act === 'download') { if (UPD.data && UPD.data.apkUrl) openExternalUrl(UPD.data.apkUrl); }
    else if (act === 'repo') openExternalUrl((UPD.data && UPD.data.repoUrl) || CONFIG.repoUrl || '');
  }

  function proxyUrl(u, h) { return '/proxy?u=' + encodeURIComponent(u) + '&h=' + encodeURIComponent(h || ''); }
  function looksNative(u) { return /\.(mp3|mp4|ts|aac|m4a|ogg|flac|wav)(\?|#|$)/i.test(String(u || '')); }
  function hlsSupported() {
    try { return !!(window.Hls && window.Hls.isSupported && window.Hls.isSupported()); } catch (e) { return false; }
  }
  function tryPlay() {
    try {
      var pr = video.play();
      if (pr && typeof pr.then === 'function') pr.then(function () { }, function () { });
    } catch (e) { }
  }
  function setSpinner(on, text) {
    if (text !== undefined && text !== null && text !== '') $('pSpinText').textContent = text;
    toggleClass($('pSpinner'), 'show', !!on);
  }
  function isAudioMode() {
    return !!(P.audioOnly || (P.data ? P.data.audio : P.isAudio));
  }
  function updateActualBadge() {
    var el = $('pQuality'), text = '—', unknown = true;
    if (isAudioMode()) { text = 'صوت'; unknown = false; }
    else if (P.data && P.lastH > 0) { text = P.lastH + 'p'; unknown = false; }
    el.textContent = text;
    toggleClass(el, 'unknown', unknown);
  }
  function updatePlayBtn() {
    var playing = !!(P.open && !video.paused && !video.ended);
    $('btnPlay').innerHTML = ic(playing ? 'pause' : 'play') + '<span>' + (playing ? 'إيقاف' : 'تشغيل') + '</span>';
  }
  function applyMode() {
    var audio = !!(P.data ? P.data.audio : P.isAudio);
    var mode = audio || P.audioOnly;
    toggleClass($('player'), 'is-audio-mode', mode);
    $('btnAudio').style.display = audio ? 'none' : '';
    $('btnAspect').style.display = audio ? 'none' : '';
    if (!audio) {
      $('btnAudio').innerHTML = ic(P.audioOnly ? 'video' : 'volume') + '<span>' + (P.audioOnly ? 'فيديو' : 'صوت') + '</span>';
    }
    toggleClass($('pKind'), 'audio', audio);
    $('pKind').textContent = audio ? 'بث صوتي' : 'بث مباشر';
    $('aKicker').textContent = audio ? 'القرآن الكريم' : 'وضع الصوت فقط';
    $('aTitle').textContent = (P.data && P.data.channel) ? P.data.channel : (CHANNELS[P.ci] ? CHANNELS[P.ci].name : '');
    $('aSub').textContent = P.data ? (P.data.optionLabel || '') : '';
    $('aDisc').textContent = audio ? 'ق' : '♪';
  }
  function hideError() {
    var ae = document.activeElement;
    var inErr = ae ? closestBy(ae, 'p-error') : null;
    removeClass($('pError'), 'show');
    if (inErr && P.open && !topModal()) focusEl($('btnPlay'));
  }
  function showError(title, msg) {
    $('pErrorT').textContent = title;
    $('pErrorM').textContent = msg;
    addClass($('pError'), 'show');
    setSpinner(false, '');
    setTimeout(function () {
      if (P.open && hasClass($('pError'), 'show') && !topModal()) focusEl($('errRetry'));
    }, 60);
  }
  function cleanupMedia() {
    if (P.watchdog) { clearTimeout(P.watchdog); P.watchdog = 0; }
    if (P.bufTimer) { clearTimeout(P.bufTimer); P.bufTimer = 0; }
    if (P.hls) { try { P.hls.destroy(); } catch (e) { } P.hls = null; }
    try { video.pause(); video.removeAttribute('src'); video.load(); } catch (e) { }
    setSpinner(false, '');
  }
  function requestPlay(ci, oi) {
    if (!P.open) return;
    P.active = false;
    P.seq++;
    var rid = P.seq;
    cleanupMedia();
    P.data = null;
    P.lastH = 0;
    P.oi = oi;
    P.netRetried = false;
    P.medRetried = false;
    var ch = CHANNELS[ci], opts = ch.options || [], opt = opts[oi] || {};
    $('pName').textContent = ch.name;
    $('pOpt').textContent = (opt.label || ('خيار ' + (oi + 1))) + ' · جاري الاتصال…';
    hideError();
    updateActualBadge();
    updatePlayBtn();
    setSpinner(true, 'جاري تجهيز البث…');
    xhrJson('/api/resolve?c=' + ci + '&o=' + oi, function (err, data) {
      if (rid !== P.seq || !P.open) return;
      if (err || !data || !data.ok || !data.urls || !data.urls.length) {
        onPlaybackFail(rid, (err && err.message) || (data && data.error) || 'تعذر تجهيز رابط البث');
        return;
      }
      P.data = data;
      P.isAudio = !!data.audio;
      P.oi = oi;
      P.lastH = 0;
      $('pOpt').textContent = (data.optionLabel || '') + ' · ' + (data.source || '');
      applyMode();
      updateActualBadge();
      startPlayback(rid);
    }, 25000);
  }
  function startPlayback(rid) {
    var data = P.data;
    if (!data) return;
    var first = data.urls[0];
    var useNative = !!data.audio || looksNative(first) || !hlsSupported();
    P.netRetried = false;
    P.medRetried = false;
    P.lastH = 0;
    P.active = true;
    setSpinner(true, 'جاري تحميل البث…');
    P.watchdog = setTimeout(function () {
      if (rid !== P.seq || !P.active) return;
      if (video.readyState >= 2 || video.currentTime > 0) return;
      onPlaybackFail(rid, 'انتهت مهلة تشغيل القناة');
    }, 16000);
    if (!useNative && window.Hls && window.Hls.isSupported && window.Hls.isSupported()) {
      var HC = window.Hls;
      var hls;
      try {
        hls = new HC({
          enableWorker: true,
          lowLatencyMode: false,
          backBufferLength: 30,
          maxBufferLength: 20,
          maxMaxBufferLength: 40,
          manifestLoadingTimeOut: 12000,
          manifestLoadingMaxRetry: 0,
          levelLoadingTimeOut: 12000,
          levelLoadingMaxRetry: 0,
          fragLoadingTimeOut: 15000,
          fragLoadingMaxRetry: 0,
          capLevelToPlayerSize: true,
          startLevel: -1
        });
      } catch (e) {
        onPlaybackFail(rid, 'تعذر تهيئة مشغل HLS');
        return;
      }
      P.hls = hls;
      hls.on(HC.Events.MEDIA_ATTACHED, function () {
        if (rid !== P.seq || !P.active) return;
        try { hls.loadSource(proxyUrl(first, data.h)); } catch (e) { onPlaybackFail(rid, 'تعذر تحميل قائمة التشغيل'); }
      });
      hls.on(HC.Events.MANIFEST_PARSED, function () {
        if (rid !== P.seq || !P.active) return;
        tryPlay();
      });
      hls.on(HC.Events.LEVEL_SWITCHED, function (ev, d) {
        if (rid !== P.seq || !P.active) return;
        try {
          var lvl = hls.levels[d.level];
          if (lvl && lvl.height) { P.lastH = parseInt(lvl.height, 10) || 0; updateActualBadge(); }
        } catch (e) { }
      });
      hls.on(HC.Events.ERROR, function (ev, d) {
        if (rid !== P.seq || !P.active || !d || !d.fatal) return;
        var types = HC.ErrorTypes || {};
        if (d.type === types.NETWORK_ERROR && !P.netRetried) {
          P.netRetried = true;
          setSpinner(true, 'إعادة محاولة الاتصال…');
          try { hls.startLoad(); } catch (e) { onPlaybackFail(rid, 'تعذر الاتصال بالمصدر'); }
          return;
        }
        if (d.type === types.MEDIA_ERROR && !P.medRetried) {
          P.medRetried = true;
          try { hls.recoverMediaError(); } catch (e) { onPlaybackFail(rid, 'تعذر فك ترميز البث'); }
          return;
        }
        onPlaybackFail(rid, 'تعذر تشغيل البث');
      });
      try { hls.attachMedia(video); } catch (e2) { onPlaybackFail(rid, 'تعذر ربط المشغل بالفيديو'); }
    } else {
      try {
        video.src = proxyUrl(first, data.h);
        video.load();
        tryPlay();
      } catch (e3) {
        onPlaybackFail(rid, 'تعذر بدء التشغيل على هذا الجهاز');
      }
    }
    updatePlayBtn();
  }
  function onPlaybackFail(rid, msg) {
    if (rid !== P.seq || !P.open) return;
    P.active = false;
    cleanupMedia();
    var ch = CHANNELS[P.ci], opts = ch ? (ch.options || []) : [];
    if (P.oi + 1 < opts.length && P.autoTries < 3) {
      P.autoTries++;
      var next = P.oi + 1;
      showToast('تعذر تشغيل هذه الجودة — جاري تجربة البديل ' + (next + 1) + ' من ' + opts.length + '…');
      requestPlay(P.ci, next);
      return;
    }
    showError('تعذر تشغيل القناة', msg || 'المصدر لا يستجيب الآن. جرّب جودة أخرى أو أعد المحاولة.');
  }
  function openChannel(ci, oi) {
    if (ci < 0 || !CHANNELS[ci]) return;
    var ch = CHANNELS[ci];
    P.open = true;
    P.ci = ci;
    P.oi = (typeof oi === 'number' && oi >= 0) ? oi : 0;
    P.autoTries = 0;
    P.audioOnly = false;
    P.isAudio = !!ch.audio;
    P.lastH = 0;
    P.data = null;
    P.returnCi = ci;
    $('pName').textContent = ch.name;
    $('pOpt').textContent = 'جاري التجهيز…';
    $('aTitle').textContent = ch.name;
    $('aSub').textContent = '';
    hideError();
    setSpinner(false, '');
    addClass($('player'), 'open');
    $('player').setAttribute('aria-hidden', 'false');
    addClass(document.body, 'playing');
    applyAspect();
    applyMode();
    updateActualBadge();
    requestPlay(ci, P.oi);
    setTimeout(function () { if (P.open && !topModal()) focusEl($('btnBack')); }, 60);
  }
  function closePlayer() {
    if (!P.open) return;
    var ci = P.returnCi;
    P.open = false;
    P.active = false;
    P.seq++;
    cleanupMedia();
    P.data = null;
    P.hls = null;
    removeClass($('player'), 'open');
    removeClass($('player'), 'is-audio-mode');
    removeClass(document.body, 'playing');
    $('player').setAttribute('aria-hidden', 'true');
    hideError();
    setSpinner(false, '');
    updatePlayBtn();
    setTimeout(function () {
      if (P.open) return;
      var el = document.querySelector('#grid .card[data-i="' + ci + '"]');
      if (el) focusEl(el); else if (!topModal()) focusFirstCard();
    }, 40);
  }
  function retryPlayback() {
    if (!P.open) return;
    P.autoTries = 0;
    hideError();
    requestPlay(P.ci, P.oi);
  }
  function togglePlay() {
    if (!P.open) return;
    if (video.paused) tryPlay(); else video.pause();
  }
  function toggleAudio() {
    if (!P.open) return;
    if (P.isAudio || (P.data && P.data.audio)) return;
    P.audioOnly = !P.audioOnly;
    applyMode();
    updateActualBadge();
    setTimeout(function () { if (P.open && !topModal()) focusEl($('btnAudio')); }, 20);
  }
  function updateFromVideo() {
    if (!P.active) return;
    if (video.videoHeight > 0) {
      P.lastH = video.videoHeight;
      updateActualBadge();
    }
  }
  function bindVideoEvents() {
    video.addEventListener('playing', function () {
      if (!P.active) return;
      setSpinner(false, '');
      updatePlayBtn();
    });
    video.addEventListener('play', function () { updatePlayBtn(); });
    video.addEventListener('pause', function () { updatePlayBtn(); });
    video.addEventListener('canplay', function () {
      if (!P.active) return;
      if (P.bufTimer) { clearTimeout(P.bufTimer); P.bufTimer = 0; }
      setSpinner(false, '');
    });
    video.addEventListener('waiting', function () {
      if (!P.active) return;
      if (P.bufTimer) clearTimeout(P.bufTimer);
      P.bufTimer = setTimeout(function () {
        if (P.active && video.readyState < 3) setSpinner(true, 'جاري التخزين المؤقت…');
      }, 450);
    });
    video.addEventListener('loadedmetadata', updateFromVideo);
    video.addEventListener('resize', updateFromVideo);
    video.addEventListener('error', function () {
      if (!P.active) return;
      var e = video.error, msg = 'تعذر تشغيل المصدر';
      if (e) {
        if (e.code === 2) msg = 'انقطاع في الاتصال بالمصدر';
        else if (e.code === 3) msg = 'فشل فك ترميز البث';
        else if (e.code === 4) msg = 'صيغة البث غير مدعومة على هذا الجهاز';
      }
      onPlaybackFail(P.seq, msg);
    });
    video.addEventListener('ended', function () {
      if (!P.active) return;
      if (P.data && P.data.audio) {
        var opts = (CHANNELS[P.ci] && CHANNELS[P.ci].options) || [];
        if (P.oi + 1 < opts.length) { P.autoTries = 0; requestPlay(P.ci, P.oi + 1); return; }
      }
      onPlaybackFail(P.seq, 'انتهى البث');
    });
  }

  function ensureVisible(el) {
    var mainEl = $('main'), sideEl = $('side');
    if (hasClass(el, 'card') || el === $('moreBtn')) {
      var mt = el.offsetTop, mb = mt + el.offsetHeight;
      if (mt < mainEl.scrollTop + 8) mainEl.scrollTop = mt - 8;
      else if (mb > mainEl.scrollTop + mainEl.clientHeight - 8) mainEl.scrollTop = mb - mainEl.clientHeight + 8;
    } else if (hasClass(el, 'cat')) {
      var ct = el.offsetTop, cb = ct + el.offsetHeight;
      if (ct < sideEl.scrollTop + 8) sideEl.scrollTop = ct - 8;
      else if (cb > sideEl.scrollTop + sideEl.clientHeight - 8) sideEl.scrollTop = cb - sideEl.clientHeight + 8;
      var cl = el.offsetLeft, cr = cl + el.offsetWidth;
      if (cl < sideEl.scrollLeft + 8) sideEl.scrollLeft = cl - 8;
      else if (cr > sideEl.scrollLeft + sideEl.clientWidth - 8) sideEl.scrollLeft = cr - sideEl.clientWidth + 8;
    }
  }
  function gridColumns(cards) {
    if (!cards.length) return 1;
    var top = cards[0].offsetTop, cols = 1, i;
    for (i = 1; i < cards.length; i++) {
      if (cards[i].offsetTop === top) cols++; else break;
    }
    return cols;
  }
  function headerFocusables() {
    var list = [$('q'), $('btnUpdates'), $('btnGroups'), $('btnPackages')], out = [], i;
    for (i = 0; i < list.length; i++) if (list[i] && list[i].offsetParent !== null) out.push(list[i]);
    return out;
  }
  function movePlayerFocus(ae, key) {
    if (hasClass($('pError'), 'show')) {
      var err = [$('errRetry'), $('errOpts')];
      var di = arrIndex(err, ae);
      if (di < 0) { focusEl(err[0]); return true; }
      if (key === 'left' || key === 'down') { focusEl(err[(di + 1) % err.length]); return true; }
      if (key === 'right' || key === 'up') { focusEl(err[(di - 1 + err.length) % err.length]); return true; }
      return false;
    }
    var bot = [], ids = ['btnPlay', 'btnOpts', 'btnAspect', 'btnAudio', 'btnRetry'], i, el;
    for (i = 0; i < ids.length; i++) { el = $(ids[i]); if (el && el.offsetParent !== null) bot.push(el); }
    var bi = arrIndex(bot, ae);
    if (bi >= 0) {
      if (key === 'left' || key === 'right') {
        var bn = key === 'left' ? bi + 1 : bi - 1;
        if (bn >= 0 && bn < bot.length) focusEl(bot[bn]);
        return true;
      }
      if (key === 'up') { focusEl($('btnBack')); return true; }
      if (key === 'down') return true;
      return false;
    }
    if (ae === $('btnBack')) {
      if (key === 'down') { if (bot.length) focusEl(bot[0]); return true; }
      return true;
    }
    if (bot.length) focusEl(bot[0]); else focusEl($('btnBack'));
    return true;
  }
  function keyName(e) {
    var k = e.key || '';
    if (k === 'ArrowLeft' || k === 'Left') return 'left';
    if (k === 'ArrowRight' || k === 'Right') return 'right';
    if (k === 'ArrowUp' || k === 'Up') return 'up';
    if (k === 'ArrowDown' || k === 'Down') return 'down';
    if (k === 'Enter') return 'enter';
    if (k === 'Escape' || k === 'Esc') return 'esc';
    var c = e.keyCode || e.which;
    if (c === 37) return 'left';
    if (c === 39) return 'right';
    if (c === 38) return 'up';
    if (c === 40) return 'down';
    if (c === 13) return 'enter';
    if (c === 27) return 'esc';
    return '';
  }
  function onKeyDown(e) {
    var key = keyName(e);
    if (!key) return;
    var ae = document.activeElement;
    var tag = ae && ae.tagName ? ae.tagName.toUpperCase() : '';
    var modal = topModal();
    if (modal) {
      if (key === 'esc') { closeModal(modal.id); e.preventDefault(); return; }
      if (key === 'left' || key === 'right' || key === 'up' || key === 'down') {
        var list = visibleFocusables(modal);
        if (!list.length) return;
        var idx = arrIndex(list, ae);
        var n;
        if (key === 'down' || key === 'left') n = idx < 0 ? 0 : (idx + 1) % list.length;
        else n = idx < 0 ? list.length - 1 : (idx - 1 + list.length) % list.length;
        focusEl(list[n]);
        e.preventDefault();
        return;
      }
      return;
    }
    if (tag === 'INPUT') {
      if (key === 'esc') {
        if ($('q').value) { $('q').value = ''; flushSearch(); $('qClear').style.display = 'none'; }
        else $('q').blur();
        e.preventDefault();
        return;
      }
      if (key === 'down' || key === 'enter') {
        flushSearch();
        var firstCards = getCards();
        if (firstCards.length) {
          $('q').blur();
          focusFirstCard();
        } else {
          var emptyBtn = $('empty').querySelector('button');
          if (emptyBtn) focusEl(emptyBtn);
        }
        e.preventDefault();
        return;
      }
      if (key === 'up') { $('q').blur(); focusEl($('btnUpdates')); e.preventDefault(); return; }
      return;
    }
    if (P.open) {
      if (key === 'esc') { closePlayer(); e.preventDefault(); return; }
      if (movePlayerFocus(ae, key)) e.preventDefault();
      return;
    }
    if (closestBy(ae, 'hdr') && tag === 'BUTTON') {
      if (key === 'left' || key === 'right') {
        var hs = headerFocusables(), hi = arrIndex(hs, ae);
        var hn = key === 'left' ? hi + 1 : hi - 1;
        if (hi < 0) hn = 0;
        if (hn >= 0 && hn < hs.length) focusEl(hs[hn]);
        e.preventDefault();
        return;
      }
      if (key === 'down') { focusFirstCard(); e.preventDefault(); return; }
      if (key === 'up') { e.preventDefault(); return; }
      return;
    }
    if (hasClass(ae, 'card')) {
      var cards = getCards(), ci = arrIndex(cards, ae);
      if (ci < 0) ci = 0;
      var cols = gridColumns(cards);
      if (key === 'left') {
        if (ci + 1 < cards.length) focusEl(cards[ci + 1]);
        e.preventDefault();
        return;
      }
      if (key === 'right') {
        if (ci % cols === 0) {
          var act = $('sideList').querySelector('.cat.active');
          if (act) focusEl(act); else focusEl($('btnUpdates'));
        } else if (ci - 1 >= 0) focusEl(cards[ci - 1]);
        e.preventDefault();
        return;
      }
      if (key === 'up') {
        if (ci < cols) focusEl($('btnUpdates'));
        else focusEl(cards[ci - cols]);
        e.preventDefault();
        return;
      }
      if (key === 'down') {
        var ni = ci + cols;
        if (ni < cards.length) { focusEl(cards[ni]); e.preventDefault(); return; }
        if (HAS_MORE) {
          var before = cards.length, col = ci % cols;
          if (loadMore()) {
            cards = getCards();
            var target = before + col;
            if (target >= cards.length) target = cards.length - 1;
            focusEl(cards[target]);
          }
          e.preventDefault();
          return;
        }
        e.preventDefault();
        return;
      }
      return;
    }
    if (hasClass(ae, 'cat')) {
      var cats = getCats(), cati = arrIndex(cats, ae);
      if (key === 'left') { focusFirstCard(); e.preventDefault(); return; }
      if (key === 'up') {
        if (cati <= 0) focusEl($('btnUpdates'));
        else focusEl(cats[cati - 1]);
        e.preventDefault();
        return;
      }
      if (key === 'down') {
        if (cati + 1 < cats.length) focusEl(cats[cati + 1]);
        e.preventDefault();
        return;
      }
      if (key === 'right') { e.preventDefault(); return; }
      return;
    }
    if (ae === $('moreBtn')) {
      if (key === 'up') { var cs = getCards(); if (cs.length) focusEl(cs[cs.length - 1]); e.preventDefault(); return; }
      if (key === 'left') { focusFirstCard(); e.preventDefault(); return; }
      e.preventDefault();
      return;
    }
    if (closestBy(ae, 'empty')) {
      if (key === 'up' || key === 'down') { focusEl($('q')); e.preventDefault(); return; }
      if (key === 'left' || key === 'right') { e.preventDefault(); return; }
      return;
    }
    if (key === 'down' || key === 'left' || key === 'right') {
      if (getCards().length) { focusFirstCard(); e.preventDefault(); }
    }
  }
  window.__back = function () {
    var modal = topModal();
    if (modal) { closeModal(modal.id); return true; }
    if (P.open) { closePlayer(); return true; }
    return false;
  };

  function bindStatic() {
    initIcons();
    bindVideoEvents();
    $('q').addEventListener('input', onSearchInput);
    $('q').addEventListener('search', onSearchInput);
    $('qClear').addEventListener('click', function () {
      $('q').value = '';
      $('qClear').style.display = 'none';
      flushSearch();
      focusEl($('q'));
    });
    $('btnUpdates').addEventListener('click', openUpdates);
    $('btnGroups').addEventListener('click', openGroups);
    $('btnPackages').addEventListener('click', openPackages);
    $('bootRetry').addEventListener('click', function () {
      removeClass($('boot'), 'error');
      loadCatalog();
    });
    $('grid').addEventListener('click', function (e) {
      var b = closestBy(e.target, 'card');
      if (!b) return;
      var ci = parseInt(b.getAttribute('data-i'), 10);
      if (!isNaN(ci)) openChannel(ci, 0);
    });
    $('sideList').addEventListener('click', function (e) {
      var b = closestBy(e.target, 'cat');
      if (!b) return;
      selectCategory(b.getAttribute('data-cat'), false);
    });
    $('moreBtn').addEventListener('click', function () { loadMore(); });
    $('main').addEventListener('scroll', function () {
      var m = $('main');
      if (HAS_MORE && m.scrollTop + m.clientHeight >= m.scrollHeight - 360) loadMore();
    });
    $('empty').addEventListener('click', function (e) {
      var b = closestAttr(e.target, 'data-act');
      if (b && b.getAttribute('data-act') === 'clearSearch') clearSearch(true);
    });
    $('btnBack').addEventListener('click', closePlayer);
    $('btnPlay').addEventListener('click', togglePlay);
    $('btnOpts').addEventListener('click', function () { openOptions(P.ci, P.oi); });
    $('btnAspect').addEventListener('click', openAspect);
    $('btnAudio').addEventListener('click', toggleAudio);
    $('btnRetry').addEventListener('click', retryPlayback);
    $('errRetry').addEventListener('click', retryPlayback);
    $('errOpts').addEventListener('click', function () { openOptions(P.ci, P.oi); });
    $('optList').addEventListener('click', function (e) {
      var b = closestBy(e.target, 'opt');
      if (!b) return;
      chooseOption(parseInt(b.getAttribute('data-oi'), 10));
    });
    $('aspectList').addEventListener('click', function (e) {
      var b = closestBy(e.target, 'aspect-opt');
      if (b) chooseAspect(b.getAttribute('data-aspect'));
    });
    $('groupsBody').addEventListener('click', function (e) {
      var b = closestBy(e.target, 'group-btn');
      if (b) chooseFromModal('mGroups', b.getAttribute('data-gcat'));
    });
    $('packagesBody').addEventListener('click', function (e) {
      var b = closestBy(e.target, 'pkg-btn');
      if (b) chooseFromModal('mPackages', b.getAttribute('data-pcat'));
    });
    $('updBody').addEventListener('click', function (e) {
      var b = closestAttr(e.target, 'data-act');
      if (b) handleUpdatesClick(b.getAttribute('data-act'));
    });
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t) return;
      if (hasClass(t, 'mask')) { closeModal(t.id); return; }
      var c = closestAttr(t, 'data-close');
      if (c) closeModal(c.getAttribute('data-close'));
    });
    document.addEventListener('keydown', onKeyDown);
  }

  function initCatalog(data) {
    bootLoaded = true;
    CATALOG = data;
    CONFIG = data.config || {};
    CATS = data.categories || [];
    CHANNELS = data.channels || [];
    CAT_INDEX = {};
    var i, ch, cn;
    for (i = 0; i < CATS.length; i++) CAT_INDEX[CATS[i].id] = i;
    SEARCH_INDEX = [];
    for (i = 0; i < CHANNELS.length; i++) {
      ch = CHANNELS[i];
      cn = (typeof ch.cat === 'number' && ch.cat >= 0 && ch.cat < CATS.length) ? CATS[ch.cat].name : '';
      SEARCH_INDEX[i] = norm((ch.name || '') + ' ' + (ch.group || '') + ' ' + cn);
    }
    var asp = getPref('am_aspect', 'contain');
    P.aspect = (asp === 'fill' || asp === 'cover' || asp === 'contain') ? asp : 'contain';
    buildSide();
    $('catCount').textContent = CATS.length + ' فئة';
    $('liveCount').textContent = liveCount() + ' بث مباشر';
    $('foot').textContent = 'الأميري ماتش · الإصدار ' + (data.version || '1.0.0') + ' · استخدم أزرار الريموت للتنقل · Enter للتشغيل · Back للرجوع';
    selectCategory('sport', false);
    addClass($('boot'), 'hide');
    fetchUpdates(false);
  }
  function loadCatalog() {
    var boot = $('boot');
    removeClass(boot, 'error');
    xhrJson('/api/catalog', function (err, data) {
      if (err || !data || !data.channels) {
        $('bootErrMsg').textContent = (err && err.message) ? err.message : 'تعذر قراءة بيانات القنوات.';
        addClass(boot, 'error');
        return;
      }
      if (bootLoaded) return;
      initCatalog(data);
    }, 25000);
  }

  bindStatic();
  loadCatalog();
})();
