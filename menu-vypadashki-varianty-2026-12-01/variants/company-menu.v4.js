/* Вариант 4: Плитки 2×2 с иконками. Замена shared-shell-20261104/company-menu.js */
(() => {
  const sections = [
    ['О нас', '/about/', 'Команда и история', '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9.5" cy="8" r="3.5"/><path d="M3 19v-1a4.5 4.5 0 0 1 4.5-4.5h4A4.5 4.5 0 0 1 16 18v1"/><path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8M18.5 13.8A4.5 4.5 0 0 1 21 18v1"/></svg>'],
    ['Агентствам', '/foragencies/', 'Сотрудничество с агентствами', '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3 12.5h18"/></svg>'],
    ['Пресса', '/about/#press', 'Публикации и комментарии в СМИ', '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h12.5v14H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M16.5 9H20v7.5a2.5 2.5 0 0 1-2.5 2.5M7.5 9h5.5M7.5 12.5h5.5M7.5 16h3.5"/></svg>'],
    ['Контакты', '/kontakty/', 'Телефон, Max, Telegram, адрес', '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 3.5h3.2l1.8 4.6-2.3 1.4a11.5 11.5 0 0 0 6.3 6.3l1.4-2.3 4.6 1.8v3.2a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3.5 5.5a2 2 0 0 1 2-2z"/></svg>'],
  ];

  const links = className => sections.map(([label, href, note, icon]) =>
    `<a class="${className}" href="${href}"><span class="cm-ic">${icon}</span><span>${label}</span></a>`).join('');
  const arrow = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const css = `
    .company-menu {position:relative;flex:none;align-self:stretch;display:flex;align-items:center}
    .company-menu>.company-menu-link {display:inline-flex;align-items:center;gap:4px;min-height:44px;padding-inline:9px;white-space:nowrap;color:inherit;text-decoration:none;font-size:var(--kml-f,14px);font-weight:500}
    @media (min-width:1240px) and (max-width:1365px) {
      .company-menu>.company-menu-link {font-size:14px;padding-inline:8px}
    }
    .company-menu>.company-menu-link svg {flex:none}
    .company-menu>.company-menu-link[aria-expanded="true"] svg,
    .company-mobile-toggle[aria-expanded="true"] svg {transform:rotate(180deg)}
    .company-dropdown {position:absolute;z-index:10;top:100%;right:0;min-width:208px;display:grid;background:#fff;color:#0a0a0a;border-radius:16px;padding:6px;box-shadow:0 8px 32px #0002}
    .company-dropdown a {display:flex;align-items:center;min-height:44px;padding:0 12px;border-radius:10px;color:inherit;text-decoration:none;font:500 16px Roboto,Arial,sans-serif;white-space:nowrap}
    .company-dropdown a:is(:hover,:focus-visible) {background:#f3f2ed}
    .company-menu a:focus-visible,.company-mobile-row button:focus-visible {outline:2px solid #11743e;outline-offset:-2px}
    .company-mobile-row {min-width:0;display:grid;grid-template-columns:minmax(44px,1fr) 44px;align-items:stretch}
    .company-mobile-row>.mobile-row,.company-mobile-submenu>.mobile-row {min-height:44px;box-sizing:border-box}
    .company-mobile-row>.company-mobile-toggle {width:44px;min-height:44px;justify-content:center;padding:0;cursor:pointer}
    .company-mobile-submenu {grid-column:1/-1;padding-inline-start:12px}
    .company-dropdown[hidden],.company-mobile-submenu[hidden] {display:none!important}
    #press {scroll-margin-top:var(--header-height,120px)}
    .about-section-links {display:flex;flex-wrap:wrap;gap:8px 24px;max-width:1400px;margin:0 auto;padding:8px 20px;box-sizing:border-box}
    .about-section-links a {display:inline-flex;align-items:center;min-height:44px;color:#0a0a0a;text-underline-offset:3px;font:500 16px Roboto,Arial,sans-serif}
    .company-menu .company-dropdown a.company-section-link {white-space:nowrap}
    .cm-ic {flex:none;display:grid;place-items:center}
    .cm-tx {display:grid;gap:3px;min-width:0}
    .cm-s {font:400 16px/1.3 Roboto,Arial,sans-serif;color:#5f5f5a;white-space:normal}
    #mobile-site-navigation .company-mobile-submenu .mobile-row {font-size:19px!important;gap:12px}
    .company-menu .company-dropdown {grid-template-columns:repeat(2,196px);gap:8px;padding:10px;min-width:0;border-radius:22px;box-shadow:0 18px 48px #0003}
    .company-menu .company-dropdown a.company-section-link {flex-direction:column;align-items:flex-start;justify-content:space-between;gap:14px;min-height:118px;padding:16px;border-radius:16px;background:#f3f2ed;font:500 20px/1.15 Roboto,Arial,sans-serif}
    .company-menu .company-dropdown .cm-ic {width:40px;height:40px;border-radius:12px;background:#fff;color:#0a0a0a}
    .company-menu .company-dropdown a.company-section-link:is(:hover,:focus-visible) {background:#0a0a0a;color:#fff}
    .company-menu .company-dropdown a.company-section-link:is(:hover,:focus-visible) .cm-ic {background:#0aba59;color:#fff}
    #mobile-site-navigation .company-mobile-submenu:not([hidden]) {display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 0 12px}
    #mobile-site-navigation .company-mobile-submenu .mobile-row {flex-direction:column;align-items:flex-start;gap:12px;min-height:104px;padding:14px!important;border-radius:14px!important;background:#f3f2ed!important}
    #mobile-site-navigation .company-mobile-submenu .mobile-row .cm-ic {flex:0 0 36px!important;width:36px!important;height:36px!important;padding:0!important;border-radius:10px;background:#fff}
  `;

  function install(root, mobileBody, otherMenus) {
    const old = root.querySelector('.primary-line > nav > .about-menu');
    if (!old) return () => {};
    const style = document.createElement('style');
    style.textContent = css;
    (root instanceof ShadowRoot ? root : root.head).append(style);

    const utility = root.querySelector('.utility-nav');
    utility?.querySelectorAll('a[href]').forEach(link => {
      if (['/reviews/', '/foragencies/'].includes(link.pathname)) link.remove();
    });

    const menu = document.createElement('div');
    menu.className = 'company-menu';
    menu.innerHTML = `<a class="company-menu-link" href="/about/" aria-expanded="false" aria-controls="company-dropdown">О компании ${arrow}</a><div id="company-dropdown" class="company-dropdown" hidden>${links('company-section-link')}</div>`;
    old.replaceWith(menu);
    const trigger = menu.firstElementChild;
    const panel = menu.lastElementChild;
    let hovered = false;
    const open = value => {
      panel.hidden = !value;
      trigger.setAttribute('aria-expanded', String(value));
      if (value) otherMenus.forEach(item => { item.open = false; });
    };
    menu.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovered = true;
      open(true);
    });
    menu.addEventListener('pointerleave', () => {
      hovered = false;
      if (!menu.querySelector(':focus-visible')) open(false);
    });
    menu.addEventListener('focusin', () => open(true));
    menu.addEventListener('focusout', event => {
      if (!menu.contains(event.relatedTarget) && !hovered) open(false);
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        trigger.focus();
        open(false);
        event.stopPropagation();
      }
    });
    menu.addEventListener('click', event => {
      if (event.target.closest('.company-section-link')) {
        if (panel.contains(root.activeElement)) trigger.focus();
        open(false);
      }
    });
    otherMenus.forEach(item => item.addEventListener('toggle', () => {
      if (item.open) open(false);
    }));
    document.addEventListener('pointerdown', event => {
      if (!event.composedPath().includes(menu)) open(false);
    });

    return () => {
      const oldButton = mobileBody.querySelector('button[data-kind="about"]');
      if (!oldButton) return;
      const row = document.createElement('div');
      row.className = 'company-mobile-row';
      row.innerHTML = `<a class="mobile-row" href="/about/">О компании</a><button type="button" class="mobile-row company-mobile-toggle" aria-label="Разделы компании" aria-expanded="false" aria-controls="company-mobile-submenu">${arrow}</button><div class="company-mobile-submenu" id="company-mobile-submenu" hidden>${links('mobile-row')}</div>`;
      const main = oldButton.closest('.mobile-main-links');
      if (main && !main.querySelector('a[href="/reviews/"]')) {
        main.insertAdjacentHTML('beforeend', '<a class="mobile-row" href="/reviews/"><span>Отзывы</span></a>');
      }
      oldButton.replaceWith(row);
      const button = row.querySelector('button');
      const submenu = row.lastElementChild;
      button.addEventListener('click', () => {
        submenu.hidden = !submenu.hidden;
        button.setAttribute('aria-expanded', String(!submenu.hidden));
      });
    };
  }

  window.catalystCompanyMenu = install;
  document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.primary-line > nav > .about-menu')) {
      const addMobileCompany = install(document, mobileBody, menus);
      const renderMobile = mobileRoot;
      mobileRoot = () => { renderMobile(); addMobileCompany(); };
    }
    // Content-page shortcuts and the anchor live outside the shadow header.
    if (document.querySelector('#press') && !document.querySelector('style[data-company-page]')) {
      const style = document.createElement('style');
      style.dataset.companyPage = '';
      style.textContent = css;
      document.head.append(style);
    }
  });
})();

/* koltreking-20261128 */
try{
/* Колтрекинг: для визитов из Яндекс Директа подменяет основной номер на номер рекламы (09).
   Без метки источника ничего не меняет. Источник помним 90 дней. */
(function () {
  'use strict';
  var OLD = '79911501001';
  var NEW = '79773070409';
  var KEY = 'ct_src';
  var DAYS = 90;
  var COUNTER = 91307646;

  function readCookie() {
    var m = document.cookie.match(/(?:^|;\s*)ct_src=([^;]+)/);
    return m ? m[1] : '';
  }
  function fromUrl() {
    try {
      var q = new URLSearchParams(location.search);
      if (q.has('yclid')) return true;
      var s = (q.get('utm_source') || '').toLowerCase();
      if (s === 'yandex' || s === 'direct' || s === 'ya') return true;
      // 28.11.2026: utm_medium=cpc без Яндекса больше не считаем Директом (09 только для Директа).
    } catch (e) {}
    return false;
  }
  // Пришёл из другой рекламы (gclid или чужой utm_source): забываем метку Директа.
  function otherSource() {
    try {
      var q = new URLSearchParams(location.search);
      if (q.has('yclid')) return false;
      var s = (q.get('utm_source') || '').toLowerCase();
      if (s) return !(s === 'yandex' || s === 'direct' || s === 'ya');
      return q.has('gclid');
    } catch (e) {}
    return false;
  }
  function forget() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    try { document.cookie = KEY + '=; max-age=0; path=/; SameSite=Lax'; } catch (e) {}
  }
  function remember() {
    var until = Date.now() + DAYS * 86400000;
    try { localStorage.setItem(KEY, JSON.stringify({ s: 'direkt', u: until })); } catch (e) {}
    try {
      document.cookie = KEY + '=direkt; max-age=' + DAYS * 86400 + '; path=/; SameSite=Lax' +
        (location.protocol === 'https:' ? '; Secure' : '');
    } catch (e) {}
  }
  function stored() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && v.s === 'direkt' && v.u > Date.now()) return true;
    } catch (e) {}
    return readCookie() === 'direkt';
  }

  if (fromUrl()) remember();
  else if (otherSource()) forget();
  if (!stored()) return;

  var RE = /(?:(\+?7|8)[\s \-]*)?(?:(\()\s*)?991(?:\s*(\)))?[\s \-]*150[\s \-]*10[\s \-]*01(?!\d)/g;
  function fmt(m, pre, lp, rp) {
    var p = pre ? (pre === '8' ? '8' : '+7') : '+7';
    if (lp || rp) return p + ' (977) 307-04-09';
    return p + ' 977 307-04-09';
  }
  function fixText(node) {
    var t = node.nodeValue;
    if (!t || t.indexOf('150') < 0) return;
    RE.lastIndex = 0;
    var r = t.replace(RE, fmt);
    if (r !== t) node.nodeValue = r;
  }
  function fixLink(a) {
    var h = a.getAttribute('href');
    if (h && h.indexOf(OLD) > -1 && /^tel:/i.test(h)) {
      a.setAttribute('href', h.split(OLD).join(NEW));
    }
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, TEMPLATE: 1 };
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.tagName]) return;
    if (root.tagName === 'A') fixLink(root);
    var links = root.querySelectorAll ? root.querySelectorAll('a[href^="tel:" i]') : [];
    for (var i = 0; i < links.length; i++) fixLink(links[i]);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        return p && SKIP[p.tagName] ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = w.nextNode())) fixText(n);
    // Шапка и подвал новых страниц живут в открытом shadow DOM (navigation.js): обходим и их.
    var all = root.querySelectorAll ? root.querySelectorAll('*') : [];
    if (root.shadowRoot) shadowWalk(root.shadowRoot);
    for (var k = 0; k < all.length; k++) if (all[k].shadowRoot) shadowWalk(all[k].shadowRoot);
  }
  var seenShadow = typeof WeakSet === 'function' ? new WeakSet() : null;
  function shadowWalk(sr) {
    var kids = sr.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
    if (seenShadow && !seenShadow.has(sr)) { seenShadow.add(sr); observe(sr); }
  }

  var busy = false;
  function run() {
    if (busy) return;
    busy = true;
    try { walk(document.body); } finally { busy = false; }
  }

  function observe(target) {
    try {
      new MutationObserver(function (list) {
        busy = true;
        try {
          for (var i = 0; i < list.length; i++) {
            var m = list[i];
            if (m.type === 'characterData') fixText(m.target);
            else if (m.type === 'attributes') { if (m.target.tagName === 'A') fixLink(m.target); }
            else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
          }
        } finally { busy = false; }
      }).observe(target, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['href'] });
    } catch (e) {}
  }

  function start() {
    run();
    observe(document.body);
    // shadow root шапки может появиться позже узла-хозяина: досматриваем.
    setTimeout(run, 1000); setTimeout(run, 3000); setTimeout(run, 6000);
    // параметр визита в Метрику
    var tries = 0;
    (function send() {
      if (typeof window.ym === 'function') {
        try { window.ym(COUNTER, 'params', { phone: '09' }); } catch (e) {}
        return;
      }
      if (++tries < 40) setTimeout(send, 500);
    })();
  }

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();

}catch(e){}
