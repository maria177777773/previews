(function(){
var TPL='+7 (___) ___-__-__';
var inp=document.querySelector('input[data-tel]');
function digs(v){var d=v.replace(/\D/g,'');if(/^\s*\+7/.test(v))d=d.slice(1);else if(d.length>=11&&/^[78]/.test(d))d=d.slice(1);else if(d.length===11)d=d.slice(1);return d.slice(0,10);}
var prev='';
function draw(d){var s='',k=0;for(var i=0;i<TPL.length;i++){var c=TPL[i];if(c==='_'){s+=k<d.length?d[k]:'_';k++;}else s+=c;}inp.value=s;
 var pos=s.indexOf('_');if(pos<0)pos=s.length;try{if(document.activeElement===inp)inp.setSelectionRange(pos,pos)}catch(_){}}
inp.addEventListener('input',function(e){var d=digs(inp.value);
 if(e&&e.inputType&&e.inputType.indexOf('delete')===0&&d===prev&&d.length)d=d.slice(0,-1);
 prev=d;draw(d);});
inp.addEventListener('paste',function(e){var t=e.clipboardData||window.clipboardData;if(!t)return;var v=t.getData('text');if(!v)return;e.preventDefault();
 var d=v.replace(/\D/g,'');if(d.length>=11&&/^[78]/.test(d))d=d.slice(1);d=(d.length>=10?d:prev+d).slice(0,10);prev=d;draw(d);});
inp.addEventListener('focus',function(){draw(prev);});
inp.addEventListener('click',function(){var p=inp.value.indexOf('_');if(p>=0)try{inp.setSelectionRange(p,p)}catch(_){}});
inp.addEventListener('blur',function(){if(!prev)inp.value='';});
if(inp.value){prev=digs(inp.value);draw(prev);}
var form=document.getElementById('lead'),msg=document.getElementById('fmsg');
function uid(){return 'ru-'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);}
form.addEventListener('submit',function(e){e.preventDefault();
 if(prev.length<10){inp.focus();msg.textContent='Введите номер телефона полностью.';return;}
 var btn=form.querySelector('button[type=submit]');
 if(location.origin!=='https://catalystrussia.ru'){msg.textContent='Это превью: заявка не отправляется.';return;}
 btn.disabled=true;msg.textContent='Отправляем...';
 var phone='+7'+prev;
 fetch('/api/lead/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  phone:phone,contact:phone,messenger:'phone',comment:document.getElementById('cm').value,program:'',title:document.title,
  source:'ru-page',page:location.href,referer:document.referrer,lead_id:uid()})})
 .then(function(r){if(!r.ok)throw 0;msg.textContent='Спасибо. Позвоним в течение 10 минут.';btn.textContent='Отправлено';})
 .catch(function(){btn.disabled=false;msg.textContent='Не получилось отправить. Напишите нам в Telegram или позвоните: +7 991 150-10-01.';});
});
})();
