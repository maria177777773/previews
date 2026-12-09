/* kontakty.js: единственный источник контактов проката. Собирается шагом t_okno_kontakty.py из pr/tools/kontakty.json, руками не править. */
window.PROKAT_KONTAKT={"tel_text":"","tel_href":"","tg":"https://telegram.me/irek_stn"};
(function(){var K=window.PROKAT_KONTAKT;if(K.tel_text)return;
 document.documentElement.classList.add('no-tel'); /* CSS прячет фразы про звонок (.nb-call) */
 /* номера нет: убираем «или позвоните» и двоеточие перед скрытой ссылкой, ссылки скрыты в shell.css */
 function go(){[].slice.call(document.querySelectorAll('a[href="tel:"]')).forEach(function(a){
  var p=a.previousSibling,n=a.nextSibling;if(!p||p.nodeType!==3)return;
  var t=p.nodeValue.replace(/\s*(или\s+)?позвоните[,:]?\s*$/i,'').replace(/[:]\s*$/,'');
  if(t!==p.nodeValue){p.nodeValue=t;if(n&&n.nodeType===3)n.nodeValue=n.nodeValue.replace(/^\./,'');if(!/[.!?]\s*$/.test(t)&&n&&n.nodeType===3&&n.nodeValue.trim()===''){p.nodeValue=t+'.';}}
 });}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
