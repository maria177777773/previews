/* Жёлтая форма «вариант 1» на весь сайт, 30.11.2026 (n30-forma-v1-sajt; утверждена Машей 30.11 из подборки formy-zheltye-2026-11-30).
   Окно при прокрутке (вместо help-popup.js и окон kv-js главной и /korporativ/) и встроенная полоса [data-cc-v1-inline].
   Вёрстка и CSS из parts/v1-pop.html и form.css байт-в-байт, под корнем .ccv1. Маска как в parts/form.js.
   Отправка: страница может передать свою (window.__ccV1Opts.send), иначе как в help-popup.js (/api/lead/, цели lead_sent + form_callback).
   Плашка «Посмотреть акции» (#scroll-offer в shadowRoot меню) прячется, пока окно открыто.
   Откат: убрать тег forma-v1-20261130.js из snippet.html и страниц, вернуть прежние главную и /korporativ/ из бэкапа выкатки. */
/* v4 30.11.2026 n30-popap-shire: окно шире на компьютере (clamp 760…1160 px, 80vw), поле и «Отправить» в доле 456:178 от 961 px, ширина поля не зависит от канала. */
/* v3 30.11.2026: свой порог показа окна, 55% прокрутки и пауза, одинаково на телефоне и компьютере. */
(function () {
  'use strict';
  if (window.ccFormaV1) return;
  var CSS = "html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld{position:relative!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld .gh{position:absolute!important;pointer-events:none!important;display:flex!important;align-items:center!important;white-space:pre!important;overflow:hidden!important;color:var(--ink)!important;font-variant-numeric:tabular-nums!important;margin:0!important;padding:0!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld .gh i{font-style:normal!important;color:transparent!important}@font-face{font-family:CCv1TT;src:url(\"fonts/TT_Commons_Pro_Bold.woff2\") format(\"woff2\");font-weight:700;font-display:swap}@font-face{font-family:CCv1Roboto;src:url(\"fonts/x/home-release-20261104-v2__assets__roboto-cyrillic.woff2\") format(\"woff2\");font-weight:400 700;font-display:swap;unicode-range:U+301,U+400-45F,U+490-491,U+4B0-4B1,U+2116}@font-face{font-family:CCv1Roboto;src:url(\"fonts/x/home-release-20261104-v2__assets__roboto-latin.woff2\") format(\"woff2\");font-weight:400 700;font-display:swap;unicode-range:U+0-FF,U+131,U+152-153,U+2000-206F,U+20AC,U+2122,U+2212}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2),html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) *,html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) *::before,html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) *::after{box-sizing:border-box!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2){font:400 17px/1.4 CCv1Roboto,Roboto,Arial,sans-serif!important;color:var(--ink)!important;-webkit-font-smoothing:antialiased;letter-spacing:normal!important;text-transform:none!important;text-align:left}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) :is(div,section,form,label,button,input,span,p,h3,a,b,svg,img){margin:0!important;float:none!important}html body [data-cc-v1-inline] > .ccv1:not(#ccv1-n1):not(#ccv1-n2):not(#ccv1-n3), html body [data-cc-v1-inline] > .ccv1:not(#ccv1-n1):not(#ccv1-n2):not(#ccv1-n3) > section.wrap{display:block!important;width:100%!important;max-width:none!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) h3{color:var(--ink)!important;letter-spacing:normal!important;text-transform:none!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) button{box-shadow:none!important;min-width:0!important;min-height:0!important;text-transform:none!important;letter-spacing:normal!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .send:disabled,html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .way:disabled{opacity:.6!important;cursor:default!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .cons.cc-err input{outline:2px solid #d93025!important;outline-offset:2px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld input:-webkit-autofill{-webkit-box-shadow:0 0 0 40px #fff inset!important}html body #kv-help-pop.ccv1-pop{position:fixed!important;inset:0!important;z-index:2147483000!important;margin:0!important;padding:0!important;background:none!important;display:block!important}html body .ccv1-slot{margin:32px 0 0}@media (max-width:700px){html body .ccv1-slot{margin-top:28px}}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2){--y:#ffdf4a!important;--ink:#141414!important;--g:#0aba59!important;--h:64px!important;--r:18px!important;--gap:18px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .ov{position:fixed!important;inset:0!important;background:rgba(20,20,20,.5)!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pop{position:fixed!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:760px!important;max-width:calc(100% - 24px)!important;max-height:calc(100% - 24px)!important;overflow:auto!important;background:var(--y)!important;border-radius:32px!important;padding:48px 56px 40px!important;box-shadow:0 24px 60px rgba(0,0,0,.25)!important;container-type:inline-size!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .x{position:absolute!important;top:18px!important;right:18px!important;width:44px!important;height:44px!important;border-radius:50%!important;border:0!important;background:rgba(255,255,255,.7)!important;display:grid!important;place-items:center!important;cursor:pointer!important;padding:0!important;z-index:1!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .x svg{width:20px!important;height:20px!important;stroke:var(--ink)!important;stroke-width:2.2!important;stroke-linecap:round!important;fill:none!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .x:hover{background:#fff!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .wrap{background:var(--y)!important;border-radius:32px!important;padding:48px 56px!important;container-type:inline-size!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .f{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:var(--gap)!important;margin:0!important;text-align:center!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .f h3{margin:0!important;font:700 36px/1.15 CCv1TT,TTCommonsPro,Arial,sans-serif!important;text-align:center!important;text-wrap:balance!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pop .f h3{padding:0 48px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pick{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;margin:4px 0 -4px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pick .lbl{font:700 19px/1.3 CCv1Roboto,Roboto,Arial,sans-serif!important;color:var(--ink)!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pick .prom{font:400 16px/1.35 CCv1Roboto,Roboto,Arial,sans-serif!important;color:#3d3a2e!important;text-wrap:balance!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .row{display:grid!important;grid-template-columns:1fr auto!important;gap:14px!important;align-items:center!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .ways{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .way{display:flex!important;align-items:center!important;justify-content:center!important;gap:12px!important;height:var(--h)!important;padding:0 14px!important;margin:0!important;border:1.5px solid var(--ink)!important;border-radius:var(--r)!important;background:rgba(255,255,255,.6)!important;color:var(--ink)!important;font:700 18px/1 CCv1Roboto,Roboto,Arial,sans-serif!important;cursor:pointer!important;transition:background .15s,color .15s!important;white-space:nowrap!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .way:hover{background:#fff!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .way[aria-pressed=\"true\"]{background:var(--g)!important;border-color:var(--g)!important;color:#fff!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .way svg.ph path{fill:var(--g)!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .way[aria-pressed=\"true\"] svg.ph path{fill:#fff!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .way .lg{width:26px!important;height:26px!important;flex:none!important;display:block!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld{display:flex!important;align-items:center!important;justify-content:center!important;gap:12px!important;height:var(--h)!important;padding:0 20px!important;background:#fff!important;border:1.5px solid transparent!important;border-radius:var(--r)!important;cursor:text!important;min-width:0!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld:focus-within{border-color:var(--ink)!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld.err{border-color:#d93025!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fic{display:flex!important;align-items:center!important;justify-content:center!important;flex:none!important;width:26px!important;height:26px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fic .flag{display:block!important;width:26px!important;height:18px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fic .tgic{display:none!important;width:26px!important;height:26px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .f[data-way=\"tg\"] .fic .flag{display:none!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .f[data-way=\"tg\"] .fic .tgic{display:block!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld input{flex:none!important;width:14em!important;max-width:calc(100% - 38px)!important;height:100%!important;border:0!important;outline:0!important;background:transparent!important;font:400 20px/normal CCv1Roboto,Roboto,Arial,sans-serif!important;font-variant-numeric:tabular-nums!important;color:var(--ink)!important;padding:0!important;margin:0!important;text-align:left!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld input::placeholder{color:#8a8a8a!important;opacity:1!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .send{height:var(--h)!important;padding:0 40px!important;border:0!important;border-radius:var(--r)!important;background:var(--ink)!important;color:#fff!important;font:700 19px/1 CCv1Roboto,Roboto,Arial,sans-serif!important;cursor:pointer!important;white-space:nowrap!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .send:hover{background:#000!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .cons{display:flex!important;align-items:center!important;justify-content:center!important;align-self:center!important;gap:10px!important;font-size:15px!important;line-height:22px!important;color:#3d3a2e!important;cursor:pointer!important;margin:0!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .cons input{-webkit-appearance:none!important;appearance:none!important;flex:none!important;width:22px!important;height:22px!important;margin:0!important;border:1.5px solid var(--ink)!important;border-radius:6px!important;background:#fff center/15px 15px no-repeat!important;cursor:pointer!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .cons input:checked{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2 6.4 4.8 9 10 3.2' fill='none' stroke='%23141414' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .cons input:focus-visible{outline:2px solid var(--ink)!important;outline-offset:2px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .cons.err input{outline:2px solid #d93025!important;outline-offset:2px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .cons a{color:inherit!important;text-decoration:underline!important;text-underline-offset:3px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .st{margin:-6px 0 0!important;font-size:16px!important;text-align:center!important;font-weight:500!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .st:empty{display:none!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .st.bad{color:#b3261e!important}@container (min-width:1000px){html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .wrap .f.cc{max-width:900px!important;margin:0 auto!important;width:100%!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .wrap .f.cc h3{font-size:40px!important}}@media (max-width:600px){html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2){--h:60px!important;--gap:16px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pop{padding:60px 20px 24px!important;border-radius:26px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .x{top:12px!important;right:12px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .f h3{font-size:27px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pop .f h3{padding:0!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pick .lbl{font-size:18px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pick .prom{font-size:15px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .ways{gap:10px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .ways .way{flex-direction:column!important;gap:6px!important;height:80px!important;font-size:16px!important;padding:0 6px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .row{grid-template-columns:1fr!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .send{width:100%!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .fld input{font-size:19px!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .wrap{padding:36px 18px 28px!important;border-radius:26px!important}}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pop{width:clamp(760px,80vw,1160px)!important}@media (min-width:961px){html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .pop .row{grid-template-columns:456fr 178fr!important}}/*n01-maska-chernaya*/html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .f:not([data-way=tg]) .fld input{font-weight:700!important}html body :is(#ccv1-root,.ccv1):not(#ccv1-n1):not(#ccv1-n2) .f:not([data-way=tg]) .fld input::placeholder{color:var(--ink)!important}", FORM = "<form class=\"f cc c1\" novalidate><h3>Обсудим ваше мероприятие?</h3><div class=\"pick\"><span class=\"lbl\">Выберите удобный способ связи</span><span class=\"prom\">Свяжемся в течение 10&nbsp;минут, ежедневно с&nbsp;8&nbsp;до&nbsp;22</span></div><div class=\"ways\" role=\"group\" aria-label=\"Способ связи\"><button type=\"button\" class=\"way\" data-way=\"tel\" aria-pressed=\"true\"><svg class=\"lg ph\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z\"/></svg><span>Телефон</span></button><button type=\"button\" class=\"way\" data-way=\"tg\" aria-pressed=\"false\"><img class=\"lg\" src=\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 240 240%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%220%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%232AABEE%22/%3E%3Cstop offset=%221%22 stop-color=%22%23229ED9%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx=%22120%22 cy=%22120%22 r=%22120%22 fill=%22url%28%23g%29%22/%3E%3Cpath fill=%22%23FFFFFF%22 d=%22M54.3,118.8c35-15.2,58.3-25.3,70-30.2 c33.3-13.9,40.3-16.3,44.8-16.4c1,0,3.2,0.2,4.7,1.4c1.2,1,1.5,2.3,1.7,3.3s0.4,3.1,0.2,4.7c-1.8,19-9.6,65.1-13.6,86.3 c-1.7,9-5,12-8.2,12.3c-7,0.6-12.3-4.6-19-9c-10.6-6.9-16.5-11.2-26.8-18c-11.9-7.8-4.2-12.1,2.6-19.1c1.8-1.8,32.5-29.8,33.1-32.3 c0.1-0.3,0.1-1.5-0.6-2.1c-0.7-0.6-1.7-0.4-2.5-0.2c-1.1,0.2-17.9,11.4-50.6,33.5c-4.8,3.3-9.1,4.9-13,4.8 c-4.3-0.1-12.5-2.4-18.7-4.4c-7.5-2.4-13.5-3.7-13-7.9C45.7,123.3,48.7,121.1,54.3,118.8z%22/%3E%3C/svg%3E\" alt=\"\" aria-hidden=\"true\"><span>Telegram</span></button><button type=\"button\" class=\"way\" data-way=\"max\" aria-pressed=\"false\"><img class=\"lg\" src=\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1000 1000%22%3E%3Cdefs%3E%3ClinearGradient id=%22b%22%3E%3Cstop offset=%220%22 stop-color=%22%2300f%22/%3E%3Cstop offset=%221%22 stop-opacity=%220%22/%3E%3Cstop offset=%221%22 stop-opacity=%220%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22a%22%3E%3Cstop offset=%220%22 stop-color=%22%234cf%22/%3E%3Cstop offset=%22.662%22 stop-color=%22%2353e%22/%3E%3Cstop offset=%221%22 stop-color=%22%2393d%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22c%22 x1=%22117.847%22 x2=%221000%22 y1=%22760.536%22 y2=%22500%22 gradientUnits=%22userSpaceOnUse%22 href=%22%23a%22/%3E%3CradialGradient id=%22d%22 cx=%22-87.392%22 cy=%221166.116%22 r=%22500%22 fx=%22-87.392%22 fy=%221166.116%22 gradientTransform=%22rotate%2851.356 1551.478 559.3%29scale%282.42703433 1%29%22 gradientUnits=%22userSpaceOnUse%22 href=%22%23b%22/%3E%3C/defs%3E%3Crect width=%221000%22 height=%221000%22 fill=%22url%28%23c%29%22 ry=%22249.681%22/%3E%3Crect width=%221000%22 height=%221000%22 fill=%22url%28%23d%29%22 ry=%22249.681%22/%3E%3Cpath fill=%22%23fff%22 fill-rule=%22evenodd%22 d=%22M508.211 878.328c-75.007 0-109.864-10.95-170.453-54.75-38.325 49.275-159.686 87.783-164.979 21.9 0-49.456-10.95-91.248-23.36-136.873-14.782-56.21-31.572-118.807-31.572-209.508 0-216.626 177.754-379.597 388.357-379.597 210.785 0 375.947 171.001 375.947 381.604.707 207.346-166.595 376.118-373.94 377.224m3.103-571.585c-102.564-5.292-182.499 65.7-200.201 177.024-14.6 92.162 11.315 204.398 33.397 210.238 10.585 2.555 37.23-18.98 53.837-35.587a189.8 189.8 0 0 0 92.71 33.032c106.273 5.112 197.08-75.794 204.215-181.95 4.154-106.382-77.67-196.486-183.958-202.574Z%22 clip-rule=%22evenodd%22/%3E%3C/svg%3E\" alt=\"\" aria-hidden=\"true\"><span>Max</span></button></div><div class=\"row\"><label class=\"fld\"><span class=\"fic\"><svg class=\"flag\" viewBox=\"0 0 24 16\" aria-hidden=\"true\"><rect width=\"24\" height=\"16\" rx=\"3\" fill=\"#fff\"/><rect y=\"5.33\" width=\"24\" height=\"5.34\" fill=\"#1c57d6\"/><path d=\"M0 10.67h24V13a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3z\" fill=\"#e3262b\"/><rect x=\".5\" y=\".5\" width=\"23\" height=\"15\" rx=\"2.5\" fill=\"none\" stroke=\"rgba(0,0,0,.12)\"/></svg><img class=\"lg tgic\" src=\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 240 240%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%220%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%232AABEE%22/%3E%3Cstop offset=%221%22 stop-color=%22%23229ED9%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx=%22120%22 cy=%22120%22 r=%22120%22 fill=%22url%28%23g%29%22/%3E%3Cpath fill=%22%23FFFFFF%22 d=%22M54.3,118.8c35-15.2,58.3-25.3,70-30.2 c33.3-13.9,40.3-16.3,44.8-16.4c1,0,3.2,0.2,4.7,1.4c1.2,1,1.5,2.3,1.7,3.3s0.4,3.1,0.2,4.7c-1.8,19-9.6,65.1-13.6,86.3 c-1.7,9-5,12-8.2,12.3c-7,0.6-12.3-4.6-19-9c-10.6-6.9-16.5-11.2-26.8-18c-11.9-7.8-4.2-12.1,2.6-19.1c1.8-1.8,32.5-29.8,33.1-32.3 c0.1-0.3,0.1-1.5-0.6-2.1c-0.7-0.6-1.7-0.4-2.5-0.2c-1.1,0.2-17.9,11.4-50.6,33.5c-4.8,3.3-9.1,4.9-13,4.8 c-4.3-0.1-12.5-2.4-18.7-4.4c-7.5-2.4-13.5-3.7-13-7.9C45.7,123.3,48.7,121.1,54.3,118.8z%22/%3E%3C/svg%3E\" alt=\"\" aria-hidden=\"true\"></span><input type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" name=\"contact\" data-phonemask-id=\"ccv1\" placeholder=\"+7 (925) 123-45-67\" aria-label=\"Телефон\"></label><button type=\"submit\" class=\"send\">Отправить</button></div><label class=\"cons\"><input type=\"checkbox\" checked><span>Соглашаюсь на обработку <a href=\"https://catalystrussia.ru/politika-confidencialnosti/\" target=\"_blank\" rel=\"noopener\">данных</a></span></label><p class=\"st\" role=\"status\" aria-live=\"polite\"></p></form>", XBTN = "<button type=\"button\" class=\"x\" aria-label=\"Закрыть\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg></button>";
  var PH = {tel: '+7 (925) 123-45-67', max: '+7 (925) 123-45-67', tg: '@ник в Telegram'};
  var CH = {tel: 'Телефон', max: 'Max', tg: 'Telegram'};
  var KEYS = ['catalyst:prompts:help-pop-shown', 'catalyst:prompts:catalog-shown'];
  var WIN = 30000, okAt = 0, attempts = new WeakMap();

  function css() {
    if (document.getElementById('ccv1-css')) return;
    var s = document.createElement('style'); s.id = 'ccv1-css'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  function opts(o) { var b = window.__ccV1Opts || {}, r = {}, k; for (k in b) r[k] = b[k]; if (o) for (k in o) r[k] = o[k]; return r; }

  /* ---------- маска (parts/form.js) ---------- */
  function fmt(d) {
    d = d.slice(0, 10);
    if (!d.length) return PFX; /*sajt6-pfx*/
    var s = '+7 (' + d.slice(0, 3);
    if (d.length >= 3) s += ')';
    if (d.length > 3) s += ' ' + d.slice(3, 6);
    if (d.length > 6) s += '-' + d.slice(6, 8);
    if (d.length > 8) s += '-' + d.slice(8, 10);
    return s;
  }
  var PFX = '+7 ('; /*sajt6-pfx*/
  function digits(v) {
    if (v.indexOf(PFX) === 0) { var r = v.slice(4), q = r.replace(/\D/g, ''), u = r.replace(/\s/g, ''); /*sajt6-pfx*/
      if (/^\+7/.test(u)) return q.slice(1);
      if (/^[78]/.test(q) && (q.length === 1 || q.length === 11)) return q.slice(1);
      return q; }
    var d = v.replace(/\D/g, ''), t = v.replace(/\s/g, '');
    if (/^\+7/.test(t)) return d.slice(1);
    if (/^[78]/.test(d) && (d.length === 11 || /^[78]/.test(t))) return d.slice(1);
    return d;
  }
  function caretAfter(s, n) {
    if (n <= 0) return s ? 4 : 0;
    var c = 0;
    for (var i = 4; i < s.length; i++) { if (/\d/.test(s[i])) { c++; if (c === n) return i + 1; } }
    return s.length;
  }
  function digitsBefore(v, pos) {
    var h = v.slice(0, pos).replace(/\D/g, '').length;
    var dropped = v.replace(/\D/g, '').length - digits(v).length;
    return Math.max(0, h - (h > 0 ? dropped : 0));
  }
  function way(f) { return f.getAttribute('data-way') || 'tel'; }

  /* призрак маски: «+7 (» + серое «925) 123-45-67», при вводе серые чёрточки до конца номера (n01-kartochki-mob) */ /*maska-prizrak*/
  var TPL = '+7 (___) ___-__-__', EX = '+7 (925) 123-45-67';
  /* n09-lenivaya-maska 09.12.2026: ленивый слой. Серый шаблон у встроенной полосы рисуется, когда она подошла к экрану
     (за 1500 px) или человек её тронул; в окне сразу. Раньше рисовался при загрузке и пересчитывал всю страницу. */
  var nearIO = null;
  function near(inp, f) {
    if (inp.__near) return true;
    if (!(inp.closest && inp.closest('.ccv1-pop')) && window.IntersectionObserver) {
      if (!nearIO) nearIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var i = e.target; nearIO.unobserve(i); i.__near = true; if (i.__ghf) ghost(i, i.__ghf); }); }, {rootMargin: '1500px 0px 1500px 0px'});
      if (!inp.__nearW) { inp.__nearW = 1; nearIO.observe(inp); }
      return false;
    }
    inp.__near = true; return true;
  }
  function ghost(inp, f) {
    /* поле ещё далеко: весь шаблон показывает подсказка поля (тот же цвет и шрифт), без замеров; у экрана или при касании возвращаем «+7 (» и слой */
    if (!near(inp, f)) { if (way(f) !== 'tg' && (!inp.value || inp.value === PFX)) { if (!inp.__pre) { inp.__pre = 1; inp.__ph0 = inp.placeholder; } inp.value = ''; inp.placeholder = TPL; } return; }
    if (inp.__pre) { inp.__pre = 0; inp.placeholder = way(f) === 'tg' ? PH.tg : inp.__ph0; if (way(f) !== 'tg' && !inp.value) inp.value = PFX; }
    var fld = inp.parentNode, g = inp.__gh;
    if (!g) { g = document.createElement('span'); g.className = 'gh'; g.setAttribute('aria-hidden', 'true'); fld.appendChild(g); inp.__gh = g; }
    var v = inp.value, rest = '';
    if (way(f) !== 'tg' && v.indexOf(PFX) === 0 && v.length < TPL.length) rest = (digits(v).length ? TPL : EX).slice(v.length);
    if (!rest) { g.style.setProperty('display', 'none', 'important'); return; }
    var cs = getComputedStyle(inp);
    ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing'].forEach(function (k) { g.style[k] = cs[k]; });
    g.style.setProperty('left', (inp.offsetLeft + (parseFloat(cs.paddingLeft) || 0)) + 'px', 'important');
    g.style.setProperty('top', inp.offsetTop + 'px', 'important');
    g.style.setProperty('height', inp.offsetHeight + 'px', 'important');
    g.style.setProperty('display', 'flex', 'important');
    g.innerHTML = '';
    var i = document.createElement('i'); i.textContent = v; g.appendChild(i); g.appendChild(document.createTextNode(rest));
  }
  var meter;
  EX = TPL; PH.tel = PH.max = TPL; /*n01-maska-krupnee: в пустом поле весь шаблон, не образец номера*/
  function fitInput(inp) {
    if (!inp.isConnected) return;
    /* n09-lenivaya-maska 09.12.2026: замер в изолированной коробке (contain:strict), пересчёт раскладки только внутри неё,
       а не всей страницы; ширины строк запоминаются по шрифту. Было: каждый замер пересчитывал всю страницу (новогодняя: 28 с блокировки). */
    if (!meter) {
      var mb = document.createElement('div'); mb.setAttribute('aria-hidden', 'true');
      mb.style.cssText = 'position:fixed;left:-10000px;top:0;width:4000px;height:200px;overflow:hidden;visibility:hidden;contain:strict;pointer-events:none';
      meter = document.createElement('span'); meter.style.cssText = 'position:absolute;left:0;top:0;white-space:pre';
      mb.appendChild(meter); document.body.appendChild(mb);
    }
    var cs = getComputedStyle(inp), m = meter;
    var fk = [cs.fontStyle, cs.fontWeight, cs.fontSize, cs.fontFamily, cs.fontVariantNumeric, cs.letterSpacing].join('|');
    if (m.__fk !== fk) { m.__fk = fk; m.__w = {};
      m.style.fontFamily = cs.fontFamily; m.style.fontSize = cs.fontSize; m.style.fontWeight = cs.fontWeight; m.style.fontStyle = cs.fontStyle; m.style.fontVariantNumeric = cs.fontVariantNumeric; m.style.letterSpacing = cs.letterSpacing; }
    var mw = function (t) { if (!(t in m.__w)) { m.textContent = t; m.__w[t] = m.getBoundingClientRect().width; } return m.__w[t]; };
    // ширина поля = самая длинная подсказка всех каналов: при смене Телефон/Telegram/Max текст не сдвигается (n30-popap-shire)
    var w = 0; [inp.placeholder, inp.__ph0 || '', PH.tel, PH.max, PH.tg].forEach(function (t) { w = Math.max(w, mw(t)); });
    if (inp.value) { m.textContent = inp.value; w = Math.max(w, m.getBoundingClientRect().width); }
    inp.style.setProperty('width', Math.ceil(w) + 2 + 'px', 'important');
    if (inp.__ghf) ghost(inp, inp.__ghf); /*maska-prizrak*/
  }
  var live = [];
  function refit() { if (meter) meter.__fk = ''; live = live.filter(function (i) { return i.isConnected; }); live.forEach(fitInput); }
  addEventListener('resize', refit); addEventListener('load', refit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);

  /* ---------- одна форма ---------- */
  function build(o) {
    var box = document.createElement('div'); box.innerHTML = FORM;
    var f = box.firstChild;
    var inp = f.querySelector('.fld input'), fld = f.querySelector('.fld'), st = f.querySelector('.st'), cons = f.querySelector('.cons'), chk = cons.querySelector('input'), send = f.querySelector('.send');
    // галочка своя: общий скрипт согласия (_lead.js) видит её и вторую не ставит
    f.__ccBox = chk; f.__ccLab = cons; cons.__form = f;
    f.setAttribute('data-way', 'tel');
    var store = {tel: '', max: '', tg: ''};
    f.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.way'); if (!b || !f.contains(b) || b.disabled) return;
      store[way(f)] = inp.value;
      f.querySelectorAll('.way').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var w = b.getAttribute('data-way');
      f.setAttribute('data-way', w);
      inp.type = w === 'tg' ? 'text' : 'tel';
      inp.inputMode = w === 'tg' ? 'text' : 'tel';
      inp.setAttribute('autocomplete', w === 'tg' ? 'off' : 'tel');
      inp.placeholder = PH[w];
      inp.setAttribute('aria-label', w === 'tg' ? 'Ник в Telegram' : 'Телефон');
      inp.value = store[w] || (w === 'max' ? store.tel : '') || '';
      if (w !== 'tg' && !digits(inp.value).length) inp.value = PFX; /*sajt6-pfx*/
      inp.removeAttribute('aria-invalid');
      fld.classList.remove('err'); st.textContent = ''; st.className = 'st';
      fitInput(inp); ghost(inp, f);
    });
    if (!inp.value) inp.value = PFX; /*sajt6-pfx*/
    var keep = function () { if (way(f) === 'tg' || inp.value.indexOf(PFX) !== 0) return; var a = inp.selectionStart, z = inp.selectionEnd; if (a === z && a < 4) inp.setSelectionRange(4, 4); };
    inp.addEventListener('focus', function () { if (way(f) !== 'tg' && !inp.value) inp.value = PFX; setTimeout(keep, 0); });
    ['click', 'keyup', 'select'].forEach(function (ev) { inp.addEventListener(ev, keep); });
    inp.addEventListener('keydown', function (e) {
      if (way(f) === 'tg' || e.key !== 'Backspace') return;
      var v = inp.value, a = inp.selectionStart, z = inp.selectionEnd;
      if (a !== z) return;
      var p = a;
      while (p > 0 && !/\d/.test(v[p - 1])) p--;
      if (p <= 4 && !digits(v).length) { inp.value = PFX; inp.setSelectionRange(4, 4); e.preventDefault(); return; } /*sajt6-pfx*/
      if (p <= 2) { if (v.replace(/\D/g, '').length <= 1) { inp.value = PFX; } e.preventDefault(); return; }
      e.preventDefault();
      var n = digitsBefore(v, p);
      var d = digits(v);
      d = d.slice(0, n - 1) + d.slice(n);
      inp.value = fmt(d);
      var c = caretAfter(inp.value, n - 1);
      inp.setSelectionRange(c, c);
    });
    inp.addEventListener('input', function () {
      fld.classList.remove('err'); inp.removeAttribute('aria-invalid');
      if (way(f) === 'tg') {
        var t = inp.value.replace(/\s+/g, '').replace(/^@+/, '').replace(/^(https?:\/\/)?t\.me\//i, '').replace(/^@+/, '');
        inp.value = t ? '@' + t : '';
        fitInput(inp);
        return;
      }
      var v = inp.value, pos = inp.selectionStart;
      var n = digitsBefore(v, pos);
      var d = digits(v);
      inp.value = fmt(d);
      var c = caretAfter(inp.value, Math.min(n, d.length));
      if (document.activeElement === inp) inp.setSelectionRange(c, c);
    });
    chk.addEventListener('change', function () { cons.classList.remove('err'); cons.classList.remove('cc-err'); chk.removeAttribute('aria-invalid'); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var w = way(f), v = inp.value, ok = w === 'tg' ? /^@[A-Za-z0-9_]{5,32}$/.test(v) : digits(v).length === 10;
      st.className = 'st';
      if (!ok) { fld.classList.add('err'); inp.setAttribute('aria-invalid', 'true'); st.classList.add('bad'); st.textContent = w === 'tg' ? 'Укажите ник в Telegram' : 'Укажите номер полностью'; inp.focus(); return; }
      if (!chk.checked) { cons.classList.add('err'); st.classList.add('bad'); st.textContent = 'Отметьте согласие на обработку данных'; return; }
      okAt = Date.now();
      var c = {form: f, input: inp, button: send, status: st, way: w, channel: CH[w], contact: w === 'tg' ? v : '+7' + digits(v)};
      try { (o.send || sendLead)(c, o); } catch (err) { st.classList.add('bad'); st.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз.'; }
    });
    ['input', 'keyup', 'focus', 'blur', 'change', 'paste', 'cut'].forEach(function (ev) { inp.addEventListener(ev, function () { inp.__near = true; ghost(inp, f); setTimeout(function () { ghost(inp, f); }, 0); }); }); /*maska-prizrak*/
    inp.__ghf = f; setTimeout(function () { ghost(inp, f); }, 0);
    live.push(inp);
    return f;
  }

  /* ---------- отправка по умолчанию: как submitTeamLead в help-popup.js ---------- */
  async function sendLead(c, o) {
    var region = c.form, previous = attempts.get(region), note = c.status, button = c.button;
    if ((previous && previous.pending) || button.disabled) return;
    var csp = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
    if (location.origin !== 'https://catalystrussia.ru' || (csp && csp.content.indexOf("connect-src 'none'") >= 0)) {
      note.textContent = 'Контакт принят в превью. Заявка не отправлена.'; return;
    }
    var summary = typeof o.summary === 'function' ? o.summary() : (o.summary || 'Окно «Обсудим ваше мероприятие», страница ' + location.pathname);
    var payload = {phone: /^\+7\d{10}$/.test(c.contact) ? c.contact : '', contact: c.contact, messenger: c.channel,
      comment: summary, program: o.program || 'Подбор тимбилдинга', title: o.title || 'Заявка на тимбилдинг с сайта', source: location.pathname,
      page: location.pathname, referer: location.href};
    /* n09 (09.12.2026): заявка из окна с купоном −5% помечена для менеджера, новых полей нет */
    try { if (region && ((region.querySelector && region.querySelector('.bn4')) || (region.closest && region.closest('#kv-help-pop')))) payload.comment = 'Скидка −5%: заявка через окно с купоном · ' + (payload.comment || ''); } catch (_e) {}
    var fingerprint = JSON.stringify(payload);
    var id = previous && previous.fingerprint === fingerprint ? previous.id :
      (crypto.randomUUID ? crypto.randomUUID() : 'kp-' + Date.now() + '-' + Math.random().toString(36).slice(2));
    var attempt = {id: id, fingerprint: fingerprint, pending: true};
    attempts.set(region, attempt);
    var controls = [button, c.input].concat([].slice.call(region.querySelectorAll('.way')));
    controls.forEach(function (el) { el.disabled = true; });
    note.className = 'st'; note.textContent = 'Отправляем заявку…';
    try {
      var response = await fetch('/api/lead/', {method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(Object.assign(payload, {lead_id: id})), signal: AbortSignal.timeout(15000)});
      var result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('Заявка не подтверждена');
      note.textContent = 'Спасибо! Скоро свяжемся';
      if (!result.duplicate) {
        try {
          var reachGoal = window.__ccGoal || function (name) { window.ym && window.ym(window.mainMetrikaId || 91307646, 'reachGoal', name); };
          reachGoal('lead_sent'); reachGoal(o.goal || 'form_callback');
        } catch (e) { /* сбой счётчика не меняет подтверждение заявки */ }
      }
    } catch (e) {
      note.className = 'st bad'; note.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз.';
      controls.forEach(function (el) { el.disabled = false; });
    } finally { attempt.pending = false; }
  }

  /* согласие в тело заявки: только сразу после отправки этой формы с отмеченной галочкой (на главной и /korporativ/ _lead.js нет) */
  try {
    var nf = window.fetch;
    if (typeof nf === 'function') {
      window.fetch = function (u, o) {
        try {
          if (okAt && Date.now() - okAt < WIN && o && String(o.method || '').toUpperCase() === 'POST' && typeof o.body === 'string') {
            var t = new URL((u && u.url) || u, location.href);
            if (t.origin === location.origin && /^\/api\/lead\/?$/.test(t.pathname)) {
              var d = JSON.parse(o.body);
              if (d && typeof d === 'object' && !Array.isArray(d) && !d.consent_pd) {
                d.consent_pd = 'да'; d.comment = 'Согласие ПДн: да' + (d.comment ? ' · ' + d.comment : '');
                o = Object.assign({}, o, {body: JSON.stringify(d)});
              }
            }
          }
        } catch (_e) {}
        return nf.call(this, u, o);
      };
    }
  } catch (_e) {}

  /* ---------- плашка «Посмотреть акции» не показывается вместе с окном ---------- */
  function offerHost() {
    var h = document.getElementById('catalyst-site-navigation');
    if (!h || !h.shadowRoot) return null;
    if (!h.shadowRoot.getElementById('ccv1-offer-css')) {
      var s = document.createElement('style'); s.id = 'ccv1-offer-css';
      s.textContent = ':host([data-ccv1-open]) #scroll-offer{display:none!important}';
      h.shadowRoot.appendChild(s);
    }
    return h;
  }
  function offerHide(on) { var h = offerHost(); if (h) { if (on) h.setAttribute('data-ccv1-open', ''); else h.removeAttribute('data-ccv1-open'); } }

  /* ---------- окно ---------- */
  var popEl = null, prev = null;
  function focusables() { return [].slice.call(popEl.querySelectorAll('button:not(:disabled),input:not(:disabled),a[href]')).filter(function (el) { return el.offsetParent !== null; }); }
  function onKey(e) {
    if (!popEl) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') {
      var l = focusables(); if (!l.length) return;
      var a = document.activeElement, first = l[0], last = l[l.length - 1];
      if (!popEl.contains(a)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    }
  }
  function close() {
    if (!popEl) return;
    document.removeEventListener('keydown', onKey, true);
    popEl.remove(); popEl = null; offerHide(false);
    if (prev && prev.focus && document.contains(prev)) try { prev.focus({preventScroll: true}); } catch (_e) {}
  }
  /* ---------- заголовок под страницу (n01-forma-zagolovok, 01.12.2026) ---------- */ /*n01-zag*/
  function zag(el) { /*n01-zag*/
    var l = [el, document.body, document.documentElement], n = ['data-forma-zagolovok', 'data-cc-zagolovok'];
    for (var i = 0; i < l.length; i++) for (var j = 0; j < n.length; j++) {
      var v = l[i] && l[i].getAttribute && l[i].getAttribute(n[j]);
      v = (v || '').replace(/\s+/g, ' ').trim();
      if (v && v.length <= 120) return v;
    }
    return '';
  }
  function setZag(f, el) { var z = zag(el), h = f.querySelector('h3'); if (z && h) h.textContent = z; } /*n01-zag*/
  function open(o) {
    if (popEl) return popEl;
    css(); o = opts(o); prev = document.activeElement;
    var root = document.createElement('div');
    root.id = 'kv-help-pop'; root.className = 'ccv1 ccv1-pop';
    var ov = document.createElement('div'); ov.className = 'ov';
    var pop = document.createElement('div'); pop.className = 'pop';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-labelledby', 'ccv1-h');
    pop.innerHTML = XBTN;
    var f = build(o); setZag(f, null); /*n01-zag*/ f.querySelector('h3').id = 'ccv1-h';
    try{ /* K1: купон -5% перед согласием */ if(!document.getElementById('ccv1-bonus-css')){var bs=document.createElement('style');bs.id='ccv1-bonus-css';bs.textContent="html body #kv-help-pop#kv-help-pop#kv-help-pop .bn,html body #kv-help-pop#kv-help-pop#kv-help-pop .bn *{box-sizing:border-box}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn{font-family:CCv1Roboto,Roboto,Arial,sans-serif;color:#141414;text-align:left;margin:0!important}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn .gi{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn .ic{flex:none;display:block;border-radius:50%}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn .n{font-family:CCv1TT,TTCommonsPro,Arial,sans-serif;font-weight:700;font-style:normal}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4{align-self:center;position:relative;display:flex;width:min(660px,100%);margin-top:4px!important}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .l{flex:none;width:176px;display:flex;align-items:center;justify-content:center;background:#0aba59;color:#fff;border-radius:20px 0 0 20px;font:700 52px/1 CCv1TT,TTCommonsPro,Arial,sans-serif;padding:20px 0}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .r{flex:1;display:flex;align-items:center;gap:16px;padding:16px 26px;background:#fff;border-radius:0 20px 20px 0;font:700 20px/1.25 CCv1Roboto,Roboto,Arial,sans-serif}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .r .ic{width:48px;height:48px;padding:11px;background:#e3f6ea;color:#0aba59}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .p{position:absolute;left:166px;top:14px;bottom:14px;width:3px!important;background:repeating-linear-gradient(to bottom,rgba(255,255,255,.9) 0 7px,transparent 7px 13px)!important;z-index:1}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .k{position:absolute;width:24px;height:24px;border-radius:50%;background:#ffdf4a;z-index:2}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .k1{left:164px;top:-12px}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .k2{left:164px;bottom:-12px}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .k3{left:-12px;top:50%;margin-top:-12px!important}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .k4{right:-12px;top:50%;margin-top:-12px!important}\n@media (max-width:700px){\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .l{width:118px;font-size:38px;padding:16px 0}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .p{left:108px}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .k1,html body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .k2{left:106px}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .r{gap:10px;padding:12px 14px;font-size:16px}\nhtml body #kv-help-pop#kv-help-pop#kv-help-pop .bn4 .r .ic{width:38px;height:38px;padding:8px}\n}";(document.head||document.documentElement).appendChild(bs);}var bc=f.querySelector('.cons');if(bc){var bd=document.createElement('div');bd.innerHTML="<div class=\"bn bn4\" role=\"note\"><i class=\"k k1\"></i><i class=\"k k2\"></i><i class=\"k k3\"></i><i class=\"k k4\"></i><i class=\"p\"></i><div class=\"l n\">−5%</div><div class=\"r\"><span class=\"ic\"><svg class=\"gi\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M12 8v13\"/><path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\"/><path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\"/></svg></span><span>при бронировании через эту форму</span></div></div>";bc.insertAdjacentElement('beforebegin',bd.firstChild);} }catch(e){}
    pop.appendChild(f); root.appendChild(ov); root.appendChild(pop);
    ov.addEventListener('click', close);
    pop.querySelector('.x').addEventListener('click', close);
    document.body.appendChild(root); popEl = root;
    fitInput(f.querySelector('.fld input'));
    offerHide(true);
    document.addEventListener('keydown', onKey, true);
    try { pop.querySelector('.x').focus({preventScroll: true}); } catch (_e) {}
    try { KEYS.forEach(function (k) { sessionStorage.setItem(k, '1'); }); } catch (_e) {}
    return root;
  }

  /* ---------- встроенная полоса: <div data-cc-v1-inline></div> ---------- */
  function mount(slot, o) {
    if (!slot || slot.__ccv1) return;
    css(); slot.__ccv1 = 1;
    var wrapRoot = document.createElement('div'); wrapRoot.className = 'ccv1';
    var sec = document.createElement('section'); sec.className = 'wrap';
    var f = build(opts(o)); setZag(f, slot); /*n01-zag*/ sec.appendChild(f); wrapRoot.appendChild(sec);
    slot.appendChild(wrapRoot);
    fitInput(f.querySelector('.fld input'));
  }
  function scan() { var l = document.querySelectorAll('[data-cc-v1-inline]'); for (var i = 0; i < l.length; i++) mount(l[i]); }
  var timer = 0;
  try { new MutationObserver(function () { if (!timer) timer = setTimeout(function () { timer = 0; scan(); }, 0); }).observe(document.documentElement, {childList: true, subtree: true}); } catch (_e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();

  /* ---------- свой порог показа окна (v3, 30.11.2026, n30-polomki-forma) ----------
     Раньше момент показа задавали скрипты меню, и на телефоне окно выходило только в самом низу или не выходило вовсе.
     Теперь одно правило для телефона и компьютера: прокрутили 55% страницы и остановились, раз за посещение. */
  var AT = 0.55, pauseT = 0;
  // только свой ключ: главная и /korporativ/ при загрузке ставят catalog-shown, чтобы погасить окно каталога
  function seen() { try { return !!sessionStorage.getItem(KEYS[0]); } catch (_e) { return false; } }
  function visible(el) { var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0; }
  function blocked() {
    if (document.hidden || popEl) return true;
    var a = document.activeElement; if (a && a.matches && a.matches('input,textarea,select')) return true;
    if (document.querySelector('dialog[open],.mega-menu[open],#catalyst-chat:not([hidden]),#kv-help-pop')) return true;
    var bc = document.body && document.body.classList; if (bc && (bc.contains('mobile-menu-open') || bc.contains('search-is-open') || bc.contains('menu-open'))) return true;
    var l = document.querySelectorAll('[data-cc-v1-inline],.cc-order'); for (var i = 0; i < l.length; i++) if (visible(l[i])) return true;
    return false;
  }
  function check() {
    if (seen() || document.body.hasAttribute('data-cc-no-auto')) { removeEventListener('scroll', onScroll); return; }
    var travel = document.documentElement.scrollHeight - innerHeight;
    if (travel < innerHeight * 0.5 || scrollY < travel * AT || blocked()) return;
    open(); removeEventListener('scroll', onScroll);
  }
  var maxT = 0;
  function onScroll() {
    clearTimeout(pauseT); pauseT = setTimeout(check, 320);
    /* плавная прокрутка и подгрузка картинок дают поток событий без паузы: не позже 1,5 с после порога всё равно проверяем */
    if (!maxT) maxT = setTimeout(function () { maxT = 0; check(); }, 1500);
  }
  /* n02-kontakty-popup: окно по прокрутке выключено, показ только при уходе (блок ниже) */ /*n02-uhod*/

  window.ccFormaV1 = {open: open, close: close, mount: mount, v: 4};
  // navigation.js при прокрутке вызывает __ccHelpPop вместо загрузки старого help-popup.js
  window.__ccHelpPop = function () {}; /*n02-uhod*/
})();
/*n02-uhod*/
/* n02-kontakty-popup 02.12.2026 (слово Маши): окна сами не всплывают ни по прокрутке, ни по таймеру.
   Одно окно за визит и только при попытке уйти: компьютер, курсор ушёл вверх за край окна; телефон, резкая прокрутка
   вверх или кнопка «Назад». Окно: на странице программы
   расчёт этой программы, на всех остальных страницах жёлтая форма с купоном −5% (n09-uhod-vezde, 09.12.2026). После закрытия окна один
   раз выезжает плашка «Посмотреть акции» (раньше сама через 60 с). Визит общий для всех вкладок: 12 часов (localStorage).
   Тот же код, что в превью WOW Башни (v2-exit), без таймера бездействия. Откат: deploy.py --rollback. */
(function () {
  'use strict';
  if (window.__v2Exit) return;
  var KEY = 'v2:exit-shown', LKEY = 'catalyst:exit-at', TTL = 12 * 3600 * 1000, t0 = Date.now(), done = false;
  function sg(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ss(k) { try { sessionStorage.setItem(k, '1'); } catch (e) {} }
  function lat() { try { return +localStorage.getItem(LKEY) || 0; } catch (e) { return 0; } }
  /* автопоказы гасим ключами визита: жёлтое окно (forma-v1, главная, navigation.js), плашка акций (navigation.js, 60 с),
     автоокна contact-popup (45 с на телефоне, 40 с на программах, «Новый год» 30 с, его прежнее окно ухода) */
  ['catalyst:prompts:help-pop-shown', 'catalyst:prompts:catalog-shown', 'catalyst:prompts:offer-shown', 'ccAutoPop'].forEach(function (k) { if (!sg(k)) ss(k); });
  function seen() { return !!sg(KEY) || Date.now() - lat() < TTL; }
  if (seen()) done = true;
  function busy() {
    if (document.querySelector('.ccc-ov.on,.cctg-ov,dialog[open],#kv-help-pop,#kv-modal,.t-popup_show,.mega-menu[open]')) return true;
    var bc = document.body && document.body.classList;
    if (bc && (bc.contains('mobile-menu-open') || bc.contains('search-is-open') || bc.contains('menu-open'))) return true;
    var a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return true;
    try { if (getComputedStyle(document.body).overflowY === 'hidden' || getComputedStyle(document.documentElement).overflowY === 'hidden') return true; } catch (e) {}
    return false;
  }
  function online() { var h = new Date(Date.now() + 3 * 3600 * 1000).getUTCHours(); return h >= 8 && h < 22; }
  function progName() {
    var D = window.__MV_DATA__, p = location.pathname.replace(/\/?$/, '/');
    if (D && D.programs) for (var i = 0; i < D.programs.length; i++) if (D.programs[i].url === p) return D.programs[i].name;
    return '';
  }
  function content() {
    var on = online(), path = location.pathname || '/';
    if (window.__ccIsProg === true) {
      var n = progName(), when = on ? 'за 30 минут' : 'утром, до 9:00';
      return {auto: false, hits: 'team', btn: 'Рассчитать стоимость',
        title: (n ? 'Пришлём расчёт «' + (n.length <= 24 ? n.replace(/\s+/g, ' ') : n) + '» на вашу дату ' : 'Пришлём расчёт этой программы на вашу дату ') + when,
        text: 'Сценарий и смета с ценой за гостя под вашу команду. Сразу проверим, свободна ли ваша дата.',
        topic: 'Уход со страницы программы' + (n ? ': ' + n : '') + ' · ' + path};
    }
    return null;
  }
  function offerEl() {
    var o = document.getElementById('scroll-offer'); if (o) return o;
    var all = document.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) if (all[i].shadowRoot) { o = all[i].shadowRoot.getElementById('scroll-offer'); if (o) return o; }
    return null;
  }
  /* плашка «Посмотреть акции» один раз, когда окно ухода закрыто (человек остался на сайте) */
  function offerAfter() {
    var n = 0, opened = false, t = setInterval(function () {
      n++; var open = !!document.querySelector('.ccc-ov.on,#kv-help-pop');
      if (open) opened = true;
      if ((opened && !open) || n > 1200) { clearInterval(t); if (opened && !open) { var o = offerEl(); if (o && o.hidden) o.hidden = false; } }
    }, 500);
  }
  function show(why) {
    if (done || document.body.hasAttribute('data-cc-no-auto')) return false;
    if (seen()) { done = true; return false; }
    if (busy()) return false;
    /* n09-uhod-vezde (09.12.2026, слово Маши «всплывашка −5% на всех страницах»): при уходе на любой странице, кроме страницы
       программы, открывается жёлтое окно с купоном −5% (forma-v1). Раньше (K9) оно было только там, где стоял __catalystUpdatedChrome
       (главная и ~10 страниц), на остальных окно ухода молчало. K9 снимал старое окно ухода с подбором программ, оно снято и сейчас.
       Не возвращать выключение: строка n09-uhod-vezde в docs/UTVERZHDENO.md. */
    var chrome = window.__ccIsProg !== true;
    if (chrome && !(window.ccFormaV1 && window.ccFormaV1.open)) return false;
    done = true; ss(KEY); try { localStorage.setItem(LKEY, String(Date.now())); } catch (e) {}
    window.__v2ExitWhy = why;
    if (chrome) { window.ccFormaV1.open(); offerAfter(); return true; }
    var o = content();
    function go() { if (window.CatalystContact && window.CatalystContact.open) { window.CatalystContact.open(o); offerAfter(); return true; } return false; }
    if (go()) return true;
    if (window.__ccLate) window.__ccLate();
    var t = setInterval(function () { if (go()) clearInterval(t); }, 120); setTimeout(function () { clearInterval(t); }, 12000);
    return true;
  }
  window.__v2Exit = show;
  /* старое окно ухода Тильды (t724, 83 страницы): окна подписки на сайте нет, оно только меняло адрес на #popup:subscription
     и ломало кнопку «Назад». Его программный клик гасим, настоящие клики людей не трогаем */
  window.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('.t724__opener');
    if (t && !e.isTrusted) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  var fine = !!(window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches);
  if (fine) {
    window.addEventListener('mouseout', function (e) { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - t0 > 3000) show('mouse'); }, true);
    return;
  }
  /* телефон: резкая прокрутка вверх (больше 1,2 экрана за 0,7 с, когда пролистан хотя бы один экран); обычное чтение вверх не считается */
  var hist = [];
  window.addEventListener('scroll', function () {
    if (done) return;
    var y = window.scrollY || 0, now = Date.now();
    hist.push([now, y]); while (hist.length && now - hist[0][0] > 700) hist.shift();
    var top = Math.max.apply(null, hist.map(function (p) { return p[1]; }));
    if (now - t0 > 5000 && top > innerHeight && top - y >= innerHeight * 1.2) show('scroll-up');
  }, {passive: true});
  /* кнопка «Назад»: одна запись в истории после первого касания; «Назад» показывает окно, следующий «Назад» уводит */
  /* переход по якорю внутри страницы тоже даёт popstate: уходом считаем только возврат на исходную запись */
  var armed = false, at = '';
  function arm() { if (armed || done) return; try { at = location.href; history.pushState({v2exit: 1}, '', at); armed = true; } catch (e) {} }
  ['touchstart', 'pointerdown'].forEach(function (n) { window.addEventListener(n, arm, {passive: true, capture: true, once: true}); });
  window.addEventListener('popstate', function (e) {
    if (!armed || (e.state && e.state.v2exit) || location.href !== at) return;
    armed = false;
    if (!show('back')) { try { history.back(); } catch (x) {} }
  });
})();

