/* Страница акций: выбор карточки, чип в форме, каналы связи. Телефон и отправку ведёт shared/app.js. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var cards=$$('.ak[data-ak]'),chip=$('[data-chip]'),form=$('#akForm'),hid=form&&$('input[name=akciya]',form),panel=$('.ak-form');
var TEL='+79911501001',PHONE='+7 991 150-10-01',cur=cards[0];
function pick(c,scroll){
 cur=c;
 cards.forEach(function(x){var on=x===c,b=$('[data-pick]',x);x.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'Выбрано':'Выбрать акцию';});
 chip.textContent=c.dataset.name;if(hid)hid.value=c.dataset.name;
 if(scroll&&matchMedia('(max-width:1180px)').matches&&panel){var r=panel.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)panel.scrollIntoView({behavior:'smooth',block:'start'});}
}
function text(){return 'Здравствуйте! Хочу акцию: '+cur.dataset.name+'.';}
function copy(t){try{if(navigator.clipboard){navigator.clipboard.writeText(t).catch(function(){});return;}}catch(e){}}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('[data-pick]');if(b){pick(b.closest('.ak'),true);return;}
 var ch=e.target.closest&&e.target.closest('[data-ch]');if(!ch)return;
 var k=ch.dataset.ch;
 if(k==='ph'){var inp=$('input[type=tel]',form);if(inp)inp.focus();return;}
 copy(text());
 if(k==='tg'){window.open('https://t.me/'+TEL,'_blank','noopener');if(window.PS)PS.toast('Текст скопирован. Вставьте его в чат Telegram.');}
 else if(window.PS)PS.toast('Текст скопирован. Вставьте его в чат Max на номер '+PHONE+'.');
});
var h=location.hash.replace('#','');if(h){var t=$('.ak[data-ak="'+h+'"]');if(t)pick(t,false);}
})();
