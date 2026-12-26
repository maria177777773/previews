// Loaded by the parent only for ?tvik=1. The URL holds just the differences.
export function mount(hero,frame,align){
  const api=frame.contentWindow.planeta;
  const defaults=api.settings(),state={...defaults};
  const panel=document.createElement('aside');
  panel.className='pfm-editor';panel.setAttribute('aria-label','Настройки Planet FM');
  const style=document.createElement('style');
  style.textContent=`
    .pfm-main:has(.pfm-editor){grid-template-columns:minmax(0,1fr) 350px}
    .pfm-editor{display:block;margin:100px 20px 18px 0;min-width:0}
    .pfm-main:has(.pfm-editor.closed){grid-template-columns:minmax(0,1fr)}
    .pfm-editor.closed{position:absolute;right:20px;bottom:10px;margin:0}
    @media(max-width:1250px){
      .pfm-main:has(.pfm-editor){grid-template-columns:minmax(0,1fr);align-content:start}
      .pfm-main:has(.pfm-editor:not(.closed)) iframe{height:max(600px,calc(100svh - 158px),var(--content,0px))}
      .pfm-editor{margin:0 12px 10px}
      .pfm-main:has(.pfm-editor.closed) iframe{height:max(620px,calc(100svh - 70px),var(--content,0px))}
      .pfm-editor.closed{position:static;justify-self:end;margin:0 12px 8px}
    }`;
  document.head.append(style);
  const dom=panel.attachShadow({mode:'open'});
  dom.innerHTML=`
    <style>
      *{box-sizing:border-box}
      :host{font:400 18px/1.2 Geologica,system-ui,sans-serif;color:white}
      section{display:flex;flex-direction:column;background:#130f42f7;border:1px solid #ffffff40;border-radius:24px;max-height:calc(100svh - 126px);box-shadow:0 14px 38px #08042c40}
      header{display:flex;align-items:center;justify-content:space-between;padding:6px 10px 6px 18px;font-weight:550;font-size:20px}
      .controls{overflow:auto;overscroll-behavior:contain;padding:0 14px 14px;scrollbar-width:thin;scrollbar-color:#8279c3 transparent}
      button,select,input{font:inherit;color:inherit;cursor:pointer}
      button,select{border-radius:24px;border:1px solid #ffffff40;min-height:44px;background:#29245e;padding:5px 9px;letter-spacing:-.025em}
      button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #ffda38;outline-offset:1px}
      header button{width:44px;font-size:25px;line-height:1}
      header .restore{display:none}
      label,.title{display:flex;align-items:center;justify-content:space-between;margin:15px 0 8px}
      .group{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:5px}
      .group button[aria-pressed=true]{background:white;color:#140c56}
      .group button:hover{border-color:white}
      input{display:block;width:100%;height:26px;accent-color:#ffda38;margin:0}
      output{color:#ffda38;font-variant-numeric:tabular-nums}
      .range{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:8px}
      .range label{margin:8px 0}
      .range output{display:none}
      .color button{display:flex;justify-content:center;align-items:center}
      .color span{width:26px;height:26px;border:1px solid #806440;border-radius:50%}
      .group[data-key="trail"] button{padding-inline:3px}
      .reset{width:100%;margin-top:20px}
      [hidden],select{display:none}
      :host(.closed) section{border-radius:32px}
      :host(.closed) header{padding:3px}
      :host(.closed) header span,:host(.closed) .controls{display:none}
      :host(.closed) header button{width:auto;padding:6px 18px;font-size:18px}
      @media(min-width:1251px){
        article:nth-child(4):before{content:"Огоньки";display:block;margin:14px 0 6px;font-weight:600}
        .title{font-weight:550;margin:5px 0 3px}
        header{padding-block:3px}
        .group button{padding:3px;min-height:42px}
        .range label{margin:3px 0}
        .reset{display:none}
        header button[aria-expanded]{order:2}
        :host(:not(.closed)) header .restore{display:block;width:auto;margin:0 8px 0 auto;font-size:18px;font-weight:400;padding-inline:12px}
        article:nth-child(4):before{margin:6px 0 0}
        .range label{color:#dfdaff}
        .controls{padding-bottom:8px}
      }
      @media(max-width:1250px){
        section{height:148px;max-height:none}
        header{padding:5px 9px 5px 12px;gap:8px}
        select{display:block;min-width:0;flex:1;font-size:18px}
        header span{display:none}
        .controls{padding:0 12px 8px}
        article:not(.active){display:none}
        .title{display:none}
        .range{grid-template-columns:135px 1fr}
        .range label{margin:0;min-height:27px}
        .range output{display:inline;font-size:18px}
        :host(.closed) section{height:auto}
        :host(.closed) select{display:none}
        .reset{margin:0}
        .group button{min-height:52px}
        .group{margin-top:10px}
        input{height:26px}
      }
    </style>
    <section><header><span>Planet FM</span><select aria-label="Что настроить"></select>
    <button type="button" aria-expanded="true" aria-label="Свернуть настройки">−</button>
    <button type="button" class="restore">Сбросить</button></header><div class="controls"></div></section>`;
  const $=s=>dom.querySelector(s),menu=$('select'),wrap=$('.controls');
  const url=new URL(location.href),sync=[];
  let article;
  function group(title){
    menu.add(new Option(title,menu.length));
    article=document.createElement('article');wrap.append(article);
  }
  function apply(){
    for(const fn of sync)fn();
    frame.style.removeProperty("--content");
    for(const [key,value] of Object.entries(state)){
      const param='pf-'+key;
      if(value===defaults[key])url.searchParams.delete(param);else url.searchParams.set(param,value);
    }
    history.replaceState(history.state,'',url);
    api.configure(state);
  }
  function choice(key,title,items){
    const name=document.createElement('div');name.className='title';name.textContent=title;
    const row=document.createElement('div');row.dataset.key=key;row.className='group '+key;
    row.setAttribute('role','group');row.setAttribute('aria-label',title);
    for(const [value,label] of items){
      if(url.searchParams.get('pf-'+key)===String(value))state[key]=value;
      const btn=document.createElement('button');btn.type='button';btn.value=value;btn.textContent=label;
      if(key==='color'){
        btn.title=label;btn.setAttribute('aria-label',label);
        const swatch=document.createElement('span');swatch.style.background=value;btn.replaceChildren(swatch);
      }
      btn.onclick=()=>{state[key]=value;apply()};
      sync.push(()=>btn.setAttribute('aria-pressed',state[key]===value));row.append(btn);
    }
    article.append(name,row);
  }
  function range(key,title,min,max){
    const line=document.createElement('div');line.className='range';
    line.innerHTML=`<label for="${key}">${title}<output></output></label><input id="${key}" type="range" min="${min}" max="${max}" step="5">`;
    const slider=line.lastElementChild,out=line.querySelector('output');
    const raw=url.searchParams.get('pf-'+key),n=Number(raw)*100;
    if(raw!==null&&n>=min&&n<=max)state[key]=Math.round(n/5)/20;
    slider.oninput=()=>{state[key]=+slider.value/100;apply()};
    sync.push(()=>{slider.value=Math.round(state[key]*100);out.textContent=slider.value});article.append(line);
  }
  group('Композиция');choice('v','Композиция',[[1,'1'],[2,'2'],[6,'6']]);
  group('Планета');choice('real','Планета',[[false,'Нынешняя'],[true,'Реалистичная № 1']]);
  group('Свет и облака');range('light','Яркость',60,150);range('blue','Голубизна',60,150);range('cloud','Облака',0,150);
  group('Огоньки');range('size','Размер',65,180);range('glow','Яркость',45,160);
  group('Цвет огоньков');choice('color','Цвет огоньков',[['#ffda38','Солнечный'],['#ffb82b','Янтарный'],['#fff16a','Лимонный']]);
  group('След');choice('trail','След', [['thin','Тонкий'],['wide','Широкий'],['comet','Комета']]);
  group('Города');choice('cities','Города',[[false,'Без фото'],[true,'С фото']]);
  group('Текст');choice('text','Текст',[['short','О радио'],['invite','Короткий'],['long','Начни утро']]);
  group('Кнопки');choice('buttons','Кнопки',[['white','Белая'],['sun','Жёлтая'],['line','Контур']]);
  group('Сброс');const reset=document.createElement('button');reset.className='reset';reset.textContent='Вернуть исходный вид';
  reset.onclick=()=>{Object.assign(state,defaults);apply();menu.selectedIndex=0;menu.onchange();wrap.scrollTop=0};article.append(reset);
  $('.restore').onclick=reset.onclick;
  menu.onchange=()=>{[...wrap.children].forEach((a,i)=>a.classList.toggle('active',menu.selectedIndex===i));wrap.scrollTop=0};
  menu.onchange();
  $('header button').onclick=e=>{
    frame.style.removeProperty('--content');
    const closed=panel.classList.toggle('closed'),button=e.currentTarget;
    button.setAttribute('aria-expanded',!closed);button.textContent=closed?'Настройки':'−';
    button.setAttribute('aria-label',closed?'Развернуть настройки':'Свернуть настройки');
  };
  hero.append(panel);apply();align();
}
