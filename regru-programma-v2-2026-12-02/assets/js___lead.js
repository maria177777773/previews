// Перехват заявок с форм сайта -> lead-bot (Telegram менеджерам + AmoCRM). Не ломает UX Tilda.
(function(){
  var ENDPOINT='/api/lead/';  // first-party same-origin (своя функция-приёмник заявок; слэш = trailingSlash-канон, как у чат-виджета)
  function val(form,names){for(var i=0;i<names.length;i++){var el=form.querySelector('[name="'+names[i]+'"]');if(el&&el.value&&el.value.trim())return el.value.trim();}return '';}
  function program(){
    // из <title> или og:title — "WOW Пицца — ..." -> "WOW Пицца"
    var og=document.querySelector('meta[property="og:title"]');
    var t=(og&&og.content)||document.title||'';
    return t.replace(/\s*[—|].*$/,'').replace(/^🔥\s*/,'').trim().slice(0,80);
  }
  /* Метрика, счётчик 91307646. Цели, которые шлёт этот файл:
       form_proposal  541708843 — заявка с формы страницы (телефон есть)
       form_subscribe 541709840 — подписка в футере (только почта)
       lead_sent      669491754 — любая отправленная заявка с телефоном (эта форма + поп-ап «Связаться»)
       click_phone    669491751 — клик по tel: или по иконке звонка в шапке ([data-phone])
       click_max      669491752 — клик по ссылке Max
       click_telegram 669491753 — клик по личному Telegram (канал catalyst_agency не считаем)
     Сводная цель 669491758 «Обращение с сайта» = click_phone | click_max | click_telegram | lead_sent.
     Счётчик на 234 страницах подключается через setTimeout 2000 мс: до этого ym нет, и цель
     раньше молча терялась. Теперь копим в очереди и отправляем, как только счётчик появился. */
  var goalQueue=[], goalWaiting=false;
  function flushGoals(){
    if(typeof window.ym!=='function') return false;
    while(goalQueue.length){ try{ window.ym.apply(window,goalQueue.shift()); }catch(_e){} }
    return true;
  }
  function goal(name){
    goalQueue.push([91307646,'reachGoal',name]);
    if(flushGoals()||goalWaiting) return;
    goalWaiting=true;
    (function wait(left){ setTimeout(function(){
      if(flushGoals()||left<=0){ goalWaiting=false; return; }
      wait(left-1);
    },300); })(60); // ждём счётчик до 18 с
  }
  /* 28.11.2026: шапка и подвал новых страниц (#catalyst-site-navigation, #catalyst-site-footer) живут в
     shadow DOM. Для слушателя на window e.target там = хост-div, closest() ссылку не находит, и цели
     click_phone / click_max / click_telegram с этих ссылок не уходили. Ищем по composedPath. */
  function hit(e,sel){
    try{
      var p=e.composedPath&&e.composedPath();
      if(p&&p.length){
        for(var i=0;i<p.length;i++){ var n=p[i]; if(n===document||n===window) break; if(n.nodeType===1&&n.matches&&n.matches(sel)) return n; }
        return null;
      }
    }catch(_e){}
    var t=e.target; return t&&t.closest?t.closest(sel):null;
  }
  window.__ccHit=hit;
  window.__ccGoal=goal; // общий вход для chat/contact-popup.js, чтобы очередь была одна

  /* Намерение связаться: один делегированный обработчик на всю страницу, правка сотен страниц
     не нужна. Слушаем window в фазе перехвата: срабатывает раньше обработчика CTA ниже, который
     гасит событие через stopImmediatePropagation. Ловит и ссылки, созданные скриптами позже. */
  function contactGoal(el){
    if(el.hasAttribute('data-phone')) return 'click_phone';
    var h=String(el.getAttribute('href')||'').trim().toLowerCase();
    if(!h) return '';
    if(h.indexOf('tel:')===0) return 'click_phone';
    if(/^https?:\/\/([a-z0-9-]+\.)*max\.ru\//.test(h)) return 'click_max';
    if(h.indexOf('tg:')===0||/^(https?:\/\/)?([a-z0-9-]+\.)?(t\.me|telegram\.me|telegram\.dog)\//.test(h)){
      return /\/catalyst_agency(\/|\?|#|$)/.test(h)?'':'click_telegram'; // канал = подписка, не обращение
    }
    return '';
  }
  window.addEventListener('click',function(e){
    try{
      var el=hit(e,'a[href],[data-phone]'); if(!el) return;
      var g=contactGoal(el); if(g) goal(g);
      /* 29.11.2026: tel в shadow DOM (шапка и подвал нового шелла) Метрика сама не видит, автоцель
         «клик по номеру телефона» там 0. Шлём ей тот же переход по ссылке руками; в light DOM она шлёт сама, дубля нет. */
      if(g==='click_phone'&&el.getRootNode&&el.getRootNode()!==document){
        var th=String(el.getAttribute('href')||'').trim();
        if(/^tel:/i.test(th)&&typeof window.ym==='function'){ try{ window.ym(91307646,'extLink',th); }catch(_e){} }
      }
    }catch(_e){}
  },true);
  /* Идентификатор посетителя в Метрике. Без него сделку в CRM нельзя связать с визитом,
     то есть нельзя ответить, какой канал принёс деньги (а не просто клик). Берём один раз
     при загрузке: getClientID асинхронный, в момент отправки формы ждать его уже некогда. */
  var clientId='';
  /* Счётчик на страницах поднимается с задержкой, поэтому одной попытки мало:
     ждём появления ym и только тогда спрашиваем идентификатор. */
  (function ждатьСчётчик(осталось){
    try{
      if(typeof window.ym==='function'){ window.ym(91307646,'getClientID',function(id){ clientId=id||''; }); return; }
    }catch(_e){}
    if(осталось>0) setTimeout(function(){ ждатьСчётчик(осталось-1); },500);
  })(20);
  /* Метки рекламной кампании страница сохраняет в localStorage на 90 дней — берём оттуда,
     чтобы заявка с прямого захода всё равно помнила, откуда человек пришёл впервые. */
  function utm(){
    try{ var raw=localStorage.getItem('_utm_data'); if(!raw) return null;
         var d=JSON.parse(raw); return (d&&typeof d==='object')?d:null; }catch(_e){ return null; }
  }
  // Shared attribution for every form, including the delayed contact popup.
  var ATTR_KEY='cc_attribution_v1', attrs, now=Date.now(), currentUtms={};
  try { attrs=JSON.parse(localStorage.getItem(ATTR_KEY)||'null'); } catch(e) {}
  if(!attrs || !attrs.expiry || attrs.expiry<now) attrs={};
  try {
    var params=new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','yclid','gclid'].forEach(function(k){
      var v=params.get(k); if(v) currentUtms[k]=v;
    });
  } catch(e) {}
  var ref=document.referrer||'', external=false, host='';
  try { host=new URL(ref).hostname.toLowerCase(); external=!!host && host!==location.hostname && !/(^|\.)catalystrussia\.ru$/.test(host); } catch(e) {}
  var paid=!!(currentUtms.yclid||currentUtms.gclid||/^(cpc|ppc|paid|paidsearch|display|cpm)$/i.test(currentUtms.utm_medium||''));
  var channel=paid?'paid':currentUtms.utm_source?'campaign':external?(/(^|\.)(google\.[a-z.]+|yandex\.[a-z.]+|ya\.ru|bing\.com|duckduckgo\.com|search\.mail\.ru)$/.test(host)?'organic':'referral'):'direct';
  var touch={channel:channel,referrer:external?ref:'',landing:location.href,utm:currentUtms,at:new Date().toISOString()};
  if(!attrs.first) attrs.first=touch;
  if(channel!=='direct') attrs.last_non_direct=touch;
  attrs.expiry=now+90*86400000;
  try { localStorage.setItem(ATTR_KEY,JSON.stringify(attrs)); } catch(e) {}
  window.__ccAttribution=function(){ return attrs; };
  var ids={};
  function enrichLead(data){
    var last=attrs.last_non_direct||attrs.first;
    data.attribution=attrs;
    if(!data.utm || !Object.keys(data.utm).some(function(k){return k.indexOf('utm_')===0||k==='yclid'||k==='gclid';})) data.utm=Object.keys(currentUtms).length?currentUtms:(last&&last.utm)||utm();
    if(!data.clientId){
      var cookie=document.cookie.match(/(?:^|;\s*)_ym_uid=([^;]+)/);
      data.clientId=clientId||(cookie?cookie[1]:'');
    }
    if(!data.lead_id){
      var sig=JSON.stringify([data.phone||'',data.task||'',data.comment||'',data.page||'']);
      var idKey='cc_lead_id:'+sig;
      var old=ids[idKey];
      try { if(!old) old=JSON.parse(sessionStorage.getItem(idKey)||'null'); } catch(e) {}
      if(!old || Date.now()-old.at>600000){
        old={id:window.crypto&&crypto.randomUUID?crypto.randomUUID():'lead_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2),at:Date.now()};
      }
      ids[idKey]=old;
      try { sessionStorage.setItem(idKey,JSON.stringify(old)); } catch(e) {}
      data.lead_id=old.id;
    }
    return data;
  }
  /* === Код визита для Telegram и Max (22.10.2026) ===
     82% обращений с сайта уходят в мессенджеры, и сделка в amoCRM оставалась без источника.
     При клике по личному Telegram или Max посетитель получает код из 4 цифр (один на визит,
     sessionStorage), код попадает в первое сообщение, а сайт один раз присылает на /api/lead/
     ClientID Метрики и метки визита с признаком kind:'visit_code' (это не заявка: сделки и
     уведомления менеджерам нет). Менеджер вставляет код в поле сделки «Код с сайта», сервер
     по коду заполняет _ym_uid, utm_*, yclid, referrer (api/visit-code-match.cjs).
     Telegram: черновик прямо в ссылке t.me/<username>?text=… (core.telegram.org/api/links).
     Max: у ссылки на человека такого параметра нет (dev.max.ru/help/deeplinks знает только
     :share с выбором чата), поэтому текст с кодом кладём в буфер, показываем плашку и
     открываем Max. Цели Метрики не трогаем: их шлёт обработчик выше, он стоит раньше. */
  var VC={code:'',vt:'',sent:'',timer:0};
  function ssGet(k){ try{ return sessionStorage.getItem(k)||''; }catch(_e){ return ''; } }
  function ssSet(k,v){ try{ sessionStorage.setItem(k,v); }catch(_e){} }
  function rnd(n){ try{ var a=new Uint32Array(1); window.crypto.getRandomValues(a); return a[0]%n; }catch(_e){ return Math.floor(Math.random()*n); } }
  function visitCode(){
    if(!VC.code){ var c=ssGet('cc_visit_code'); if(!/^[1-9]\d{3}$/.test(c)){ c=String(1000+rnd(9000)); ssSet('cc_visit_code',c); } VC.code=c; }
    return VC.code;
  }
  function visitToken(){
    if(!VC.vt){
      var t=ssGet('cc_visit_vt');
      if(!/^[a-z0-9]{16}$/.test(t)){ t=''; for(var i=0;i<16;i++) t+='abcdefghijklmnopqrstuvwxyz0123456789'.charAt(rnd(36)); ssSet('cc_visit_vt',t); }
      VC.vt=t;
    }
    return VC.vt;
  }
  function visitText(){ return 'Здравствуйте! Хочу обсудить ивент. Код '+visitCode(); }
  // Личный Telegram → ссылка с черновиком. Канал, боты, приглашения и служебные пути не трогаем.
  var TG_SKIP=/^(catalyst_agency|share|joinchat|addstickers|addemoji|addlist|addtheme|proxy|socks|login|iv|contact|boost|setlanguage|confirmphone|invoice|giftcode|auth|web|nft|auction|call)$/i;
  /* 27.10.2026: личный Telegram заменён ботом @catalyst_chat_bot. Метрика видела только нажатие, а кто
     реально написал и откуда пришёл, не знал никто. Бот получает токен визита (start=v<vt>), пересылает
     сообщение менеджерам, первое создаёт сделку с источником (api/chat-live.js). Откат: TG_BOT=''
     вернёт черновик с кодом в личный Telegram. */
  var TG_BOT='catalyst_chat_bot';
  function tgDraftHref(href,text){
    var m=String(href||'').trim().match(/^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me|telegram\.dog)\/([A-Za-z][A-Za-z0-9_]{3,31})\/?(?:\?([^#]*))?(?:#.*)?$/i);
    if(!m||TG_SKIP.test(m[1])||/bot$/i.test(m[1])) return '';
    if(TG_BOT) return 'https://t.me/'+TG_BOT+'?start=v'+visitToken();
    var q=(m[2]||'').split('&').filter(function(p){ return p && !/^text(=|$)/i.test(p); });
    if(q.some(function(p){ return /^(start|startgroup|startapp|startchannel|direct|profile|voicechat|videochat|livestream)(=|$)/i.test(p); })) return '';
    q.push('text='+encodeURIComponent(text));
    return 'https://t.me/'+m[1]+'?'+q.join('&');
  }
  function isMaxUser(href){ return /^https?:\/\/(www\.)?max\.ru\/u\/[A-Za-z0-9_-]{8,}/i.test(String(href||'').trim()); }
  function sendVisitCode(messenger){
    var cookie=document.cookie.match(/(?:^|;\s*)_ym_uid=([^;]+)/);
    var cid=clientId||(cookie?cookie[1]:'');
    var sig=visitCode()+'|'+(cid?'cid':'');
    if(VC.sent===sig||ssGet('cc_visit_code_sent')===sig) return; // один раз на визит (повтор, только если ClientID появился позже)
    VC.sent=sig;
    var last=attrs.last_non_direct||attrs.first;
    var data={kind:'visit_code',code:visitCode(),vt:visitToken(),messenger:messenger,clientId:cid,
      page:location.pathname,referer:location.href,attribution:attrs,
      utm:Object.keys(currentUtms).length?currentUtms:(last&&last.utm)||utm()};
    try{
      fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),keepalive:true})
        .then(function(r){ return r.ok?r.json():null; })
        .then(function(d){ if(d&&d.ok===true) ssSet('cc_visit_code_sent',sig); else VC.sent=''; })
        .catch(function(){ VC.sent=''; });
    }catch(_e){ VC.sent=''; }
  }
  function copyFallback(t){
    var ta=document.createElement('textarea'), ok=false;
    ta.value=t; ta.setAttribute('readonly',''); ta.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
    document.body.appendChild(ta);
    try{ ta.select(); ta.setSelectionRange(0,t.length); ok=document.execCommand('copy'); }catch(_e){}
    document.body.removeChild(ta);
    return ok;
  }
  function plaque(code,copied){
    if(!document.getElementById('cc-visit-css')){
      var st=document.createElement('style'); st.id='cc-visit-css';
      st.textContent='#cc-visit-plaque{position:fixed;left:50%;bottom:calc(32px + env(safe-area-inset-bottom,0px));transform:translate(-50%,16px);z-index:2147483646;box-sizing:border-box;width:max-content;max-width:calc(100vw - 32px);padding:18px 28px;border-radius:16px;background:#0a0a0a;color:#fff;font-family:Roboto,Arial,sans-serif;font-weight:500;font-size:20px;line-height:1.35;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}'
        +'#cc-visit-plaque.on{opacity:1;transform:translate(-50%,0);pointer-events:auto;cursor:pointer}'
        +'#cc-visit-plaque b{color:#0aba59;font-weight:700;letter-spacing:.04em;white-space:nowrap}'
        +'@media (max-width:600px){#cc-visit-plaque{width:calc(100vw - 32px);bottom:calc(24px + env(safe-area-inset-bottom,0px));padding:16px 20px;font-size:18px}#cc-visit-plaque .cc-vl{display:block}}';
      document.head.appendChild(st);
    }
    var el=document.getElementById('cc-visit-plaque');
    if(!el){
      el=document.createElement('div'); el.id='cc-visit-plaque'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite');
      el.addEventListener('click',function(){ el.className=''; });
      document.body.appendChild(el);
    }
    el.innerHTML=copied?'Код <b>'+code+'</b> скопирован,<span class="cc-vl"> вставьте в сообщение</span>':'Напишите в сообщении код <b>'+code+'</b>';
    void el.offsetWidth; el.className='on';
    clearTimeout(VC.timer); VC.timer=setTimeout(function(){ el.className=''; },9000);
  }
  function copyVisitText(){
    var t=visitText(), code=visitCode(), sync=false;
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext){
        navigator.clipboard.writeText(t).catch(function(){ if(!copyFallback(t)) plaque(code,false); });
        sync=true;
      }
    }catch(_e){}
    if(!sync) sync=copyFallback(t);
    plaque(code,sync);
  }
  function tgPrepare(a){
    var h=tgDraftHref(a.getAttribute('href'),visitText());
    if(h){ a.setAttribute('href',h); return true; }
    var cur=a.getAttribute('href')||'';
    return (/[?&]text=/.test(cur)||(TG_BOT&&cur.indexOf('https://t.me/'+TG_BOT+'?start=v')===0))&&contactGoal(a)==='click_telegram';
  }
  // До клика (нажатие, фокус, долгое касание): ссылка уже с черновиком, если её копируют или открывают колёсиком.
  ['pointerdown','focusin','contextmenu'].forEach(function(n){
    window.addEventListener(n,function(e){
      try{ var a=hit(e,'a[href]'); if(a&&contactGoal(a)==='click_telegram') tgPrepare(a); }catch(_e){}
    },true);
  });
  window.addEventListener('auxclick',function(e){
    try{ var a=hit(e,'a[href]'); if(a&&contactGoal(a)==='click_telegram'&&tgPrepare(a)) sendVisitCode('telegram'); }catch(_e){}
  },true);
  window.addEventListener('click',function(e){
    try{
      var a=hit(e,'a[href]'); if(!a) return;
      var g=contactGoal(a);
      if(g==='click_telegram'){ if(tgPrepare(a)) sendVisitCode('telegram'); return; }
      if(g!=='click_max'||!isMaxUser(a.getAttribute('href'))||e.defaultPrevented) return;
      var url=a.href, blank=a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey;
      e.preventDefault();
      copyVisitText();
      sendVisitCode('max');
      // пауза, чтобы плашку успели прочитать; 700 мс укладываются в окно разрешения браузера на открытие вкладки
      setTimeout(function(){
        if(typeof window.__ccOpenMax==='function') return window.__ccOpenMax(url,blank); // крючок для headless-проверки
        var w=null;
        if(blank){ try{ w=window.open(url,'_blank'); if(w) w.opener=null; }catch(_e){} }
        if(!w) location.href=url;
      },700);
    }catch(_e){}
  },true);
  window.__ccVisit={code:visitCode,text:visitText,tgHref:tgDraftHref,isMaxUser:isMaxUser};

  var seen={};
  function once(sig){ if(seen[sig])return false; seen[sig]=1; return true; } // одна заявка = одно событие
  function report(name,phone,email,where){
    // ключ без «откуда»: если форма и отдаст submit, и уйдёт XHR-ом — заявка всё равно одна
    if(!once(name+'|'+phone+'|'+email)) return;
    if(phone&&phone.replace(/\D/g,'').length>=7){
      var data={name:(email?(name?name+' ':'')+'('+email+')':name)||'Заявка с сайта',phone:phone,program:program(),
                source:location.pathname||'site',comment:'Заявка с формы сайта ('+where+')',
                page:location.pathname,referer:location.href,title:document.title,
                clientId:clientId,utm:utm()};
      try{ fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),keepalive:true,mode:'cors'})
        .then(function(r){ return r.ok?r.json():null; })
        .then(function(d){
          if(d && d.ok===true){ if(!d.duplicate){ goal('form_proposal'); goal('lead_sent'); } }
          else delete seen[name+'|'+phone+'|'+email];
        }).catch(function(){ delete seen[name+'|'+phone+'|'+email]; });
      }catch(_e){ delete seen[name+'|'+phone+'|'+email]; }
    } else if(email){ goal('form_subscribe'); } // футерная подписка: телефона нет, заявку не заводим
  }

  // Обычный путь: форма отдаёт DOM-событие submit.
  document.addEventListener('submit',function(e){
    try{
      var f=e.target; if(!f||f.tagName!=='FORM')return;
      // 28.11.2026: форма шлёт заявку сама (#ti-lead-form «Поможем с выбором» = telegram-invite.js). Второй отправкой были 2 сделки.
      if(f.matches&&f.matches('#ti-lead-form,[data-lead-self]'))return;
      var phone=val(f,['Phone','phone','tel','Телефон']);
      if(!phone||phone.replace(/\D/g,'').length<7)return; // только формы-заявки с телефоном
      report(val(f,['Name','name','Имя','ФИО']),phone,val(f,['Email','email','E-mail']),'submit:'+(f.id||f.name||'form'));
    }catch(_){}
  },true);

  /* Второй путь — главный. Формы прежнего экспорта (js-form-proccess) отправляются XHR-ом на
     forms.tildaapi.com/procces/ и НЕ дают события submit: слушатель выше их не видел вовсе.
     Улика (живой прогон 02.08.2026, форма 639747257 на /teambuilding/vse-programmy/formula-1/):
     событий submit — ноль, XHR POST с Phone — есть; в Метрике цель form_proposal 0 достижений
     при 1252 визитах за 15 дней. Поэтому ловим саму отправку данных. */
  function fields(body){
    var o={};
    if(body&&typeof body.forEach==='function'&&typeof body.append==='function'){ // FormData
      try{ body.forEach(function(v,k){ if(!(k in o)&&v) o[k]=String(v); }); }catch(_e){}
      return o;
    }
    String(body||'').split('&').forEach(function(p){
      var i=p.indexOf('='); if(i<0)return;
      try{
        var k=decodeURIComponent(p.slice(0,i).replace(/\+/g,' '));
        var v=decodeURIComponent(p.slice(i+1).replace(/\+/g,' '));
        if(!(k in o)&&v) o[k]=v; // первое непустое значение поля
      }catch(_e){}
    });
    return o;
  }
  function pick(o,names){
    for(var i=0;i<names.length;i++){ for(var k in o){ if(k.toLowerCase()===names[i].toLowerCase()&&o[k]) return String(o[k]).trim(); } }
    return '';
  }
  function sniff(url,body){
    if(!/\/procces\/?(\?|$)/.test(String(url))) return; // приёмник форм прежнего экспорта
    var o=fields(body);
    report(pick(o,['Name','Имя','ФИО']),pick(o,['Phone','tel','Телефон']),pick(o,['Email','E-mail']),'xhr:'+(o['tildaspec-formid']||'form'));
  }
  try{
    var xopen=XMLHttpRequest.prototype.open, xsend=XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open=function(m,u){ this.__leadPost=(String(m||'').toUpperCase()==='POST')?String(u||''):''; return xopen.apply(this,arguments); };
    XMLHttpRequest.prototype.send=function(b){ try{ if(this.__leadPost) sniff(this.__leadPost,b); }catch(_e){} return xsend.apply(this,arguments); };
    var nfetch=window.fetch;
    if(typeof nfetch==='function'){
      window.fetch=function(u,o){
        try{ if(o&&String(o.method||'').toUpperCase()==='POST') sniff((u&&u.url)||u,o.body); }catch(_e){}
        var args=arguments;
        try{
          var target=new URL((u&&u.url)||u,location.href);
          if(target.origin===location.origin && /^\/api\/lead\/?$/.test(target.pathname) && o && String(o.method||'').toUpperCase()==='POST' && typeof o.body==='string'){
            var payload=JSON.parse(o.body);
            if(payload && typeof payload==='object' && !Array.isArray(payload) && payload.kind!=='visit_code'){
              o=Object.assign({},o,{body:JSON.stringify(enrichLead(payload))});
              return nfetch.call(this,u,o);
            }
          }
        }catch(e){}
        return nfetch.apply(this,args);
      };
    }
  }catch(_){}
})();

/* === Онлайн-консультант Каталист (чат-виджет с ИИ Haiku) ===
   Один загрузчик на всех страницах (этот файл подключён везде). Монтирует новый плавающий
   виджет и переводит старые CTA «Рассчитать стоимость» (a[href="#catalyst-chatbot"]) на него,
   не трогая 1600+ инлайн-копий старого попапа (они остаются, но их модалка больше не открывается). */
(function(){
  if (window.__ccWidgetLoaded) return; window.__ccWidgetLoaded = true;
  // 06.10.2026: страница программы. На ней свой мягкий автопоп-ап про программу (chat/contact-popup.js),
  // Telegram-поп-ап (chat/tg-popup.js) там не показывается. Флаг ставим до подгрузки обоих скриптов.
  window.__ccIsProg = /^\/teambuilding\/vse-programmy\/(?!c\/)[^/]+\/?$|^\/startap_business_game\/?$|^\/programmy\/ecoferma\/?$/.test(location.pathname);
  // Правка Маши 09.07 (чат 33): старые плавающие TG/Max-кружки (Tilda t898) убираем ВЕЗДЕ,
  // где монтируется бот-консультант — он их заменяет («чат-бот должен быть, как везде»).
  var killOld = function(){ document.querySelectorAll('.t898').forEach(function(el){ el.style.display='none'; }); };
  killOld(); document.addEventListener('DOMContentLoaded', killOld);
  function inject(){
    // прячем старую плавающую кнопку-мессенджер Tilda (t898, Telegram+Max в углу) —
    // её заменил чат-бот; зелёный лаунчер бота остаётся единственным в правом нижнем углу
    if (!document.getElementById('cc-hide-t898')) {
      var st = document.createElement('style');
      st.id = 'cc-hide-t898';
      st.textContent = '.t898,.t898__btn,[class*="t898"]{display:none!important;visibility:hidden!important;}';
      document.head.appendChild(st);
    }
    if (!document.querySelector('link[data-ccmf]')) {
      var mf = document.createElement('link');
      mf.rel = 'stylesheet'; mf.href = '/previews/regru-programma-v2-2026-12-02/assets/mobile-fixes.css'; mf.setAttribute('data-ccmf','1');
      document.head.appendChild(mf);
    }
  }
  // 07.10.2026 скорость (ТЗ маркетолога 07.10, п. 3): поп-ап «Связаться» и лента отзывов грузятся после первого действия
  // (касание, прокрутка, клавиша, мышь) или через 4 с простоя после загрузки, а не вместе со страницей: на телефоне их
  // разбор и стили стоили до 3 с работы процессора до первого касания. Нажатие CTA раньше этого само зовёт late().
  var lateDone = false;
  function late(){
    if (lateDone) return; lateDone = true;
    // Маша 28.07: чат-бота ПОКА убрали (переусложнили). Вместо него — простой контакт-поп-ап
    // (плавающая кнопка «Связаться» → форма телефон/Telegram → /api/lead/). consultant.js НЕ грузим.
    if (!window.__catalystUpdatedChrome && !document.querySelector('script[data-ccc]')) {
      var s = document.createElement('script');
      s.src = '/previews/regru-programma-v2-2026-12-02/assets/js__chat__contact-popup.js'; s.setAttribute('data-ccc','1'); s.defer = true;
      document.body.appendChild(s);
    }
    // поп-ап «Подпишись на Telegram» V1 (Маша 28.07). 07.10.2026 (Маша): на уход с сайта теперь «Не нашли вариант? Давайте мы
    // вам позвоним» (chat/contact-popup.js), Telegram-поп-ап сам не показывается: грузим его только для просмотра по ?tg=1
    if (/[?&](tg|telegram)=1(?:&|$)/.test(location.search) && !document.querySelector('script[data-cctg]')) {
      var tg = document.createElement('script');
      tg.src = '/previews/regru-programma-v2-2026-12-02/assets/js__chat__tg-popup.js'; tg.setAttribute('data-cctg','1'); tg.defer = true;
      document.body.appendChild(tg);
    }
    // exit-попап «Футболка» ОТКЛЮЧЁН (Маша 28.07: везде только Telegram-поп-ап)
    // Единый блок отзывов (Маша 27.07): reviews.js унифицирует старый Tilda-слайдер и otzyv-галерею
    if (!document.querySelector('script[data-crv]')) {
      var rv = document.createElement('script');
      rv.src = '/previews/regru-programma-v2-2026-12-02/assets/js__reviews.js'; rv.setAttribute('data-crv','1'); rv.defer = true;
      document.body.appendChild(rv);
    }
  }
  window.__ccLate = late;
  var LATE_EV = ['pointerdown','touchstart','keydown','scroll','wheel','mousemove'];
  function onAct(){ LATE_EV.forEach(function(n){ window.removeEventListener(n, onAct, true); }); late(); }
  LATE_EV.forEach(function(n){ window.addEventListener(n, onAct, {capture: true, passive: true}); });
  function idleLate(){ setTimeout(function(){ (window.requestIdleCallback || setTimeout)(late, {timeout: 3000}); }, 4000); }
  if (document.readyState === 'complete') idleLate(); else window.addEventListener('load', idleLate);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();


  // 06.10.2026: время последнего нажатия кнопки, открывающей поп-ап. chat/contact-popup.js по нему
  // отличает нажатие (поп-ап сразу) от автопоказа (мягко: один за визит, в паузе прокрутки).
  if (typeof window.__ccCtaAt !== 'number') window.__ccCtaAt = 0;
  // Маша 30.07: чат-бот убран, но по сайту остались кнопки onclick="window.ccOpen&&ccOpen('calc')".
  // Определяем ccOpen как мост к контакт-поп-апу — все такие кнопки начинают работать разом.
  window.ccOpen = function(){
    window.__ccCtaAt = Date.now();
    function go(){ if (window.CatalystContact && window.CatalystContact.open){ window.CatalystContact.open({kind:'calc'}); return true; } return false; }
    if (go()) return;
    if (window.__ccLate) window.__ccLate(); // поп-ап ещё не загружен (грузится после первого действия)
    var t = setInterval(function(){ if (go()) clearInterval(t); }, 120);
    setTimeout(function(){ clearInterval(t); }, 12000);
  };
  // Перехват CTA в БОТ (не квиз, правка Маши 08.07): «Рассчитать стоимость/смету» → расчёт;
  // «Получить/Заказать КП» → сценарий заявки на КП; старый #catalyst-chatbot → расчёт.
  // Квиз Маше не нравится. Capture + stopImmediatePropagation гасят старый попап и _cta.js (загрузчик раньше _cta.js).
  var CALC_TXT = /рассчита(ть|йте|й|ем)\s*(стоимост|смет|кп|цен)|узнать\s*за\s*\d+\s*минут|сколько\s*стоит/i;
  var KP_TXT   = /(получить|получи|получите|заказать|запросить)\s*(кп|коммерческ)|кп\s*за\s*\d+|получить\s*предложени/i;
  var LEAD_TXT = /остав(ить|ьте)\s*заявк|заказать\s*звонок|отправить\s*заявк/i;
  document.addEventListener('click', function(e){
    if (!e.target || !e.target.closest) return;
    if (e.target.closest('.cc-root')) return; // клики ВНУТРИ самого бота не трогаем
    var el = e.target.closest('a[href="#catalyst-chatbot"], [data-catalyst-chatbot], a[href="#kviz"], a, button, [role="button"], .t-btn, [class*="btn"]');
    if (!el) return;
    // 28.11.2026: кнопка отправки настоящей формы-заявки (в форме есть поле телефона) отправляет форму.
    // Раньше надпись «Отправить заявку» уводила клик в поп-ап, и форма «Поможем с выбором» не отправлялась.
    if (el.form && /^(submit|image)$/i.test(el.type || '') && el.form.querySelector('input[type="tel"],input[name="phone" i],input[name="tel" i],input[name="Телефон"]')) return;
    // 04.10.2026: кнопка со своим поп-апом (data-cc-title) открывает его при любом тексте («Удивите нас»)
    var isChatAnchor = el.matches && el.matches('a[href="#catalyst-chatbot"], [data-catalyst-chatbot], [data-cc-title], [data-cc-preset]');
    var isKvizAnchor = el.matches && el.matches('a[href="#kviz"]'); // 08.07н: квиз УБРАН СОВСЕМ, все входы в него → бот
    var txt = (el.textContent || el.value || '').replace(/\s+/g, ' ').trim();
    var isKP = KP_TXT.test(txt);
    var isLead = LEAD_TXT.test(txt);
    var isCalc = isChatAnchor || CALC_TXT.test(txt);
    if (!isKP && !isCalc && !isLead && !isKvizAnchor) return; // прочие клики не трогаем
    e.preventDefault(); e.stopImmediatePropagation();
    // Маша 28.07: чат убран — CTA-кнопки («Рассчитать», «Получить КП») открывают контакт-поп-ап.
    // 04.10.2026: кнопка может передать свой заголовок и тему (data-cc-title/text/btn/topic)
    var ds = el.dataset || {};
    // 06.10.2026: у кнопки без data-cc-* передаём её тип и надпись: поп-ап соберёт свой заголовок и тему
    var opts = ds.ccPreset ? {preset: ds.ccPreset} : (ds.ccTitle || ds.ccTopic) ? {title: ds.ccTitle, text: ds.ccText, btn: ds.ccBtn, topic: ds.ccTopic}
      : {kind: isKP ? 'kp' : (isLead && !isCalc) ? 'lead' : 'calc', src: txt.slice(0, 60)};
    window.__ccCtaAt = Date.now();
    function go(){ if (window.CatalystContact && window.CatalystContact.open){ window.CatalystContact.open(opts); return true; } return false; }
    if (go()) return;
    if (window.__ccLate) window.__ccLate();
    var t = setInterval(function(){ if (go()) clearInterval(t); }, 120);
    setTimeout(function(){ clearInterval(t); }, 12000); // виджет ещё грузится, подождём (на медленной сети дольше 4 с)
  }, true);
})();

/* === Согласие на обработку персональных данных (26.11.2026, 152-ФЗ; решение Маши) ===
   Под каждой формой заявки с телефоном или контактом стоит галочка «Соглашаюсь на обработку данных»
   (слово «данных» ведёт на /politika-confidencialnosti/), по умолчанию отмечена.
   - Снята: отправка гасится в фазе перехвата (клик по кнопке и событие submit) раньше обработчиков Tilda
     и наших форм; галочка подсвечивается красным. Запросы на /procces/ и /api/lead/ не уходят.
   - Отмечена: форма Tilda (поле «Согласие ПДн» = «да» входит в её запрос) и все заявки на /api/lead/ получают
     consent_pd:'да' и строку «Согласие ПДн: да» в начале комментария (она попадает в примечание amoCRM и в Telegram).
     Значение берётся только из состояния галочки формы, которую нажали, не ставится «по умолчанию».
   - Формы появляются и пересоздаются скриптами позже (попапы, квиз, чат): наблюдатель добавляет галочку сам.
   - Не трогаем: подписка на рассылку (только почта), форма «Скачать заявку» (данные не уходят на сервер).
   Откат: убрать этот блок целиком (до закрывающего комментария «конец согласия ПДн»). */
(function(){
  if(window.__ccConsent) return;
  var POLICY='/politika-confidencialnosti/', FIELD='Согласие ПДн', VAL='да', WINDOW_MS=30000;
  var IN='input[type="tel"],input[name="phone"],input[name="Phone"],input[name="Телефон"],input[name="contact"],input[data-phonemask-id]';
  var uid=0, lastOk=0;
  window.__ccConsent={last:function(){ return lastOk; }};
  function css(){
    if(document.getElementById('cc-consent-css')) return;
    var s=document.createElement('style'); s.id='cc-consent-css';
    s.textContent='.cc-consent{display:flex!important;align-items:flex-start;gap:8px;box-sizing:border-box;width:100%;max-width:100%;margin:10px 0 0!important;padding:0!important;'
      +'font-family:inherit!important;font-size:12px!important;line-height:1.35!important;font-weight:400!important;letter-spacing:0!important;text-transform:none!important;'
      +'text-align:left!important;color:inherit;cursor:pointer;grid-column:1/-1;flex:0 0 100%;order:9999}'
      +'.cc-consent>span{opacity:.72}'
      +'.cc-consent input{-webkit-appearance:checkbox;appearance:auto;accent-color:#0aba59;flex:none;width:16px!important;height:16px!important;min-width:16px;margin:0!important;padding:0!important;'
      +'border-radius:3px;cursor:pointer;box-shadow:none!important;position:static!important;opacity:1!important;display:inline-block!important}'
      +'.cc-consent a{color:inherit!important;text-decoration:underline!important;text-underline-offset:2px}'
      +'.qz-f:has(.cc-consent) .qz-legal{display:none}'
      +'.cc-consent.cc-err>span{opacity:1;color:#d93025}'
      +'.cc-consent.cc-err input{outline:2px solid #d93025;outline-offset:2px}'
      +'@media (prefers-reduced-motion:no-preference){.cc-consent.cc-err{animation:cc-shake .35s}}'
      +'@keyframes cc-shake{20%{transform:translateX(-4px)}50%{transform:translateX(4px)}80%{transform:translateX(-2px)}}';
    (document.head||document.documentElement).appendChild(s);
  }
  function skip(form){
    if(!form) return true;
    if(form.id==='brief-form'||form.id==='mailForm'||/footer-newsletter|mail-form/.test(form.className||'')) return true;
    return false;
  }
  function submitBtn(form){
    var b=form.querySelector('button[type="submit"],input[type="submit"],.t-submit');
    if(!b&&form.id) b=document.querySelector('[form="'+form.id+'"]');
    if(!b){ var all=form.querySelectorAll('button:not([type="button"])'); b=all[all.length-1]||null; }
    if(!b){ var al2=form.querySelectorAll('button'); b=al2[al2.length-1]||null; }
    return b;
  }
  function build(form){
    var lab=document.createElement('label'), box=document.createElement('input'), sp=document.createElement('span'), a=document.createElement('a');
    lab.className='cc-consent'; lab.setAttribute('data-cc-consent','1');
    box.type='checkbox'; box.checked=true; box.id='cc-consent-'+(++uid); box.setAttribute('aria-required','true');
    lab.htmlFor=box.id;
    a.href=POLICY; a.target='_blank'; a.rel='noopener'; a.textContent='данных';
    sp.appendChild(document.createTextNode('Соглашаюсь на обработку ')); sp.appendChild(a);
    lab.appendChild(box); lab.appendChild(sp);
    box.addEventListener('change',function(){ lab.classList.remove('cc-err'); box.removeAttribute('aria-invalid'); sync(form,box); });
    lab.__form=form; form.__ccBox=box; form.__ccLab=lab;
    return lab;
  }
  // Форма Tilda собирает запрос из полей внутри формы: даём ей поле «Согласие ПДн». У остальных форм тело запроса
  // собирают их скрипты, значение добавляет обёртка fetch ниже.
  function sync(form,box){
    if(!form.classList.contains('t-form')) return;
    var h=form.querySelector('input[data-cc-field]');
    if(box.checked){
      if(!h){ h=document.createElement('input'); h.type='hidden'; h.name=FIELD; h.value=VAL; h.setAttribute('data-cc-field','1'); form.appendChild(h); }
    } else if(h) h.parentNode.removeChild(h);
  }
  function only(el){ var n=0,c=el.children; for(var i=0;i<c.length;i++){ if(!/^(STYLE|SCRIPT)$/.test(c[i].tagName)) n++; } return n===1; }
  // Галочка стоит внутри формы сразу под кнопкой: скрыли форму, скрылась и галочка.
  function place(form){
    var lab=build(form), btn=submitBtn(form), at=btn&&form.contains(btn)?btn:null;
    var d=''; try{ d=getComputedStyle(form).display; }catch(_e){}
    // форма-ряд (flex/grid): галочка внутри сломала бы раскладку полей, ставим её сразу после формы
    if(form.tagName==='FORM'&&/flex|grid/.test(d)&&form.parentNode) form.parentNode.insertBefore(lab,form.nextSibling);
    else if(at){ while(at.parentNode!==form&&only(at.parentNode)) at=at.parentNode; at.parentNode.insertBefore(lab,at.nextSibling); }
    else form.appendChild(lab);
    sync(form,form.__ccBox);
  }
  // квиз и подобные блоки без <form>: «формой» считаем ближайшего предка поля, внутри которого есть кнопка
  function holder(inp){
    if(inp.form) return inp.form;
    var n=inp.parentElement;
    while(n&&n!==document.body&&n!==document.documentElement){ if(n.querySelector('button')) return n; n=n.parentElement; }
    return null;
  }
  function boxHolder(el){ for(var n=el;n&&n!==document;n=n.parentNode){ if(n.__ccBox) return n; } return null; }
  var timer=0;
  function scan(){
    timer=0;
    try{
      // сироты: форму пересоздали, а наша галочка осталась рядом
      var old=document.querySelectorAll('.cc-consent');
      for(var k=0;k<old.length;k++){ var f0=old[k].__form; if(!f0||!f0.isConnected) old[k].parentNode.removeChild(old[k]); }
      var ins=document.querySelectorAll(IN);
      for(var i=0;i<ins.length;i++){
        var form=holder(ins[i]); if(!form||form.__ccBox||skip(form)) continue;
        css(); place(form);
      }
    }catch(e){}
  }
  function later(){ if(!timer) timer=setTimeout(scan,80); }
  function boxOf(form){ return form&&form.__ccBox&&form.__ccBox.isConnected?form.__ccBox:null; }
  function block(e,form){
    var box=form.__ccBox, lab=form.__ccLab;
    e.preventDefault(); e.stopImmediatePropagation();
    if(lab){ lab.classList.remove('cc-err'); void lab.offsetWidth; lab.classList.add('cc-err'); }
    box.setAttribute('aria-invalid','true');
    try{ box.focus(); }catch(_e){}
    return false;
  }
  function check(e,form){
    var box=boxOf(form); if(!box) return true;
    if(!box.checked){ block(e,form); return false; }
    lastOk=Date.now(); return true;
  }
  window.addEventListener('click',function(e){
    var t=e.target; if(!t||!t.closest) return;
    var b=t.closest('button,input[type="submit"],input[type="image"]');
    if(!b||b.type==='reset') return;
    if(b.form){ if(b.type==='button') return; check(e,b.form); }
    else { var h=boxHolder(b); if(h&&!h.matches('form')&&h.contains(b)) check(e,h); }
  },true);
  window.addEventListener('submit',function(e){
    var f=e.target; if(!f||f.tagName!=='FORM') return;
    check(e,f);
  },true);
  // значение — в заявку на /api/lead/ (только если свежая отправка прошла с отмеченной галочкой)
  try{
    var nf=window.fetch;
    if(typeof nf==='function'){
      window.fetch=function(u,o){
        try{
          if(lastOk&&Date.now()-lastOk<WINDOW_MS&&o&&String(o.method||'').toUpperCase()==='POST'&&typeof o.body==='string'){
            var target=new URL((u&&u.url)||u,location.href);
            if(target.origin===location.origin&&/^\/api\/chat-live\/?$/.test(target.pathname)){
              var c=JSON.parse(o.body);
              if(c&&c.a==='contact'&&!c.consent_pd){ c.consent_pd=VAL; o=Object.assign({},o,{body:JSON.stringify(c)}); }
            }else if(target.origin===location.origin&&/^\/api\/lead\/?$/.test(target.pathname)){
              var d=JSON.parse(o.body);
              if(d&&typeof d==='object'&&!Array.isArray(d)&&d.kind!=='visit_code'&&!d.consent_pd){
                d.consent_pd=VAL;
                d.comment=FIELD+': '+VAL+(d.comment?' · '+d.comment:'');
                o=Object.assign({},o,{body:JSON.stringify(d)});
              }
            }
          }
        }catch(_e){}
        return nf.call(this,u,o);
      };
    }
  }catch(_e){}
  try{ new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true}); }catch(_e){}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',scan); else scan();
  setTimeout(scan,1500);
})();
/* конец согласия ПДн */
