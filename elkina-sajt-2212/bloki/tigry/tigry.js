/* Блок «Голодные тигры»: один день игры на месте. Без сервера и ИИ, глобальных имён нет. */
(()=>{"use strict";
const R=document.getElementById("tigry");if(!R)return;
const q=s=>R.querySelector(s);

/* ===== Перенесено из игры дословно: продукты, корни слов, числа ===== */
const PRODUCTS=[
 {n:"Яйцо",e:"🥚",g:55,p:6.9,f:5.8,u:0.4,k:85,c:0,cat:"белок",tag:["холин"]},
 {n:"Индейка",e:"🦃",g:100,p:28,f:7,u:0,k:180,c:0,cat:"белок",tag:["гем"]},
 {n:"Курица",e:"🍗",g:100,p:31,f:3.6,u:0,k:165,c:0,cat:"белок",tag:["гем"]},
 {n:"Говядина",e:"🥩",g:100,p:26,f:15,u:0,k:250,c:0,cat:"белок",tag:["гем","красное"]},
 {n:"Скумбрия",e:"🐟",g:100,p:19,f:13,u:0,k:190,c:0,cat:"белок",tag:["омега3","витD"]},
 {n:"Сардины",e:"🐠",g:60,p:15,f:6.6,u:0,k:125,c:0,cat:"белок",tag:["омега3","кальций"]},
 {n:"Сёмга",e:"🍣",g:100,p:20,f:13,u:0,k:200,c:0,cat:"белок",tag:["омега3"]},
 {n:"Творог",e:"🥛",g:150,p:24,f:7.5,u:4.5,k:180,c:0,cat:"белок",tag:["молочка"]},
 {n:"Печень трески",e:"🫙",g:45,p:1.9,f:23.9,u:0,k:230,c:0,cat:"жир",tag:["омега3","витА-лимит"]},
 {n:"Тофу",e:"⬜",g:150,p:18,f:10.5,u:3,k:195,c:1.5,cat:"белок",tag:["соя"]},
 {n:"Эдамаме",e:"🫛",g:100,p:11,f:5,u:9,k:120,c:5,cat:"белок",tag:["соя"]},
 {n:"Чечевица",e:"🟤",g:150,p:13.5,f:0.6,u:30,k:174,c:12,cat:"белок",tag:["негем","фитаты"]},
 {n:"Нут",e:"🟡",g:150,p:10.5,f:3.9,u:33,k:210,c:9,cat:"белок",tag:["негем"]},
 {n:"Фасоль",e:"🫘",g:150,p:12,f:0.8,u:31,k:195,c:10.5,cat:"белок",tag:["негем"]},
 {n:"Пармезан",e:"🧀",g:30,p:10.5,f:8.4,u:1,k:117,c:0,cat:"жир",tag:["кальций","выдержанный"]},
 {n:"Грана падано",e:"🧀",g:30,p:9.9,f:8.4,u:0,k:116,c:0,cat:"жир",tag:["кальций","выдержанный"]},
 {n:"Авокадо",e:"🥑",g:100,p:2,f:15,u:2,k:160,c:7,cat:"жир",tag:[]},
 {n:"Оливковое масло",e:"🫒",g:10,p:0,f:10,u:0,k:88,c:0,cat:"жир",tag:[]},
 {n:"Грецкий орех",e:"🌰",g:15,p:2.3,f:9.8,u:2,k:98,c:1,cat:"жир",tag:["ала"]},
 {n:"Миндаль",e:"🥜",g:15,p:3.2,f:7.5,u:3,k:87,c:1.8,cat:"жир",tag:[]},
 {n:"Тыквенные семечки",e:"🎃",g:15,p:4.5,f:7.4,u:1.6,k:84,c:0.9,cat:"жир",tag:["цинк"]},
 {n:"Чиа",e:"⚫",g:15,p:2.6,f:4.7,u:6,k:73,c:5.1,cat:"жир",tag:["ала","объём"]},
 {n:"Квашеная капуста",e:"🥬",g:100,p:1,f:0.1,u:4,k:19,c:3,cat:"клетчатка",tag:["витС"]},
 {n:"Болгарский перец",e:"🫑",g:100,p:1,f:0.3,u:6,k:27,c:2,cat:"клетчатка",tag:["витС+"]},
 {n:"Брокколи",e:"🥦",g:100,p:2.8,f:0.4,u:7,k:35,c:3.3,cat:"клетчатка",tag:["витС+"]},
 {n:"Огурец",e:"🥒",g:100,p:0.7,f:0.1,u:3.6,k:15,c:0.5,cat:"клетчатка",tag:[]},
 {n:"Помидор",e:"🍅",g:100,p:0.9,f:0.2,u:3.9,k:18,c:1.2,cat:"клетчатка",tag:[]},
 {n:"Салат и зелень",e:"🥗",g:60,p:1.1,f:0.2,u:1.8,k:12,c:1.1,cat:"клетчатка",tag:[]},
 {n:"Шпинат",e:"🍃",g:100,p:3,f:0.4,u:3.6,k:23,c:2.5,cat:"клетчатка",tag:["негем","оксалаты"]},
 {n:"Грибы",e:"🍄",g:100,p:3,f:4,u:3,k:60,c:2,cat:"клетчатка",tag:[]},
 {n:"Кабачок",e:"🥒",g:120,p:1.4,f:4.8,u:4,k:72,c:1.3,cat:"клетчатка",tag:["впитывает"]},
 {n:"Баклажан",e:"🍆",g:100,p:1,f:4,u:6,k:70,c:3,cat:"клетчатка",tag:["впитывает"]},
 {n:"Стручковая фасоль",e:"🫛",g:100,p:1.8,f:0.2,u:7,k:31,c:3.4,cat:"клетчатка",tag:[]},
 {n:"Киноа",e:"🌾",g:150,p:6.6,f:2.9,u:33,k:180,c:4.2,cat:"углевод",tag:["полный белок"]},
 {n:"Гречка",e:"🥣",g:150,p:5.1,f:0.9,u:28,k:138,c:4,cat:"углевод",tag:["негем"]},
 {n:"Перловка",e:"🥣",g:150,p:3.5,f:0.6,u:42,k:185,c:5.7,cat:"углевод",tag:["глютен"]},
 {n:"Рис",e:"🍚",g:150,p:3.8,f:0.5,u:42,k:195,c:0.6,cat:"углевод",tag:[]},
 {n:"Паста",e:"🍝",g:150,p:8,f:1.5,u:45,k:230,c:3,cat:"углевод",tag:["глютен"]},
 {n:"Хлеб",e:"🍞",g:35,p:2.8,f:1,u:16,k:90,c:1.4,cat:"углевод",tag:["глютен"]},
 {n:"Батат",e:"🍠",g:150,p:3,f:0.2,u:30,k:135,c:5,cat:"углевод",tag:[]},
 {n:"Картофель",e:"🥔",g:150,p:3,f:0.2,u:26,k:120,c:3,cat:"углевод",tag:[]},
 {n:"Малина",e:"🫐",g:100,p:1.2,f:0.7,u:12,k:52,c:6.5,cat:"десерт",tag:[]},
 {n:"Яблоко",e:"🍎",g:150,p:0.5,f:0.3,u:20,k:78,c:3.6,cat:"десерт",tag:[]},
 {n:"Арбуз",e:"🍉",g:250,p:1.5,f:0.5,u:19,k:75,c:1,cat:"десерт",tag:[]},
 {n:"Банан",e:"🍌",g:120,p:1.3,f:0.4,u:27,k:107,c:3.1,cat:"десерт",tag:["сахар"]},
 {n:"Чернослив",e:"🟣",g:24,p:0.5,f:0.1,u:15,k:58,c:1.7,cat:"десерт",tag:["сахар"]},
 {n:"Горький шоколад",e:"🍫",g:10,p:0.8,f:4.3,u:4.6,k:57,c:1.1,cat:"десерт",tag:["сладкое"]},
 {n:"Мороженое",e:"🍨",g:100,p:3.5,f:11,u:24,k:207,c:0.7,cat:"десерт",tag:["сахар","молочка","сладкое"]},
 {n:"Зелёный чай",e:"🍵",g:200,p:0,f:0,u:0,k:0,c:0,cat:"десерт",tag:["танины","вода"]},
 {n:"Коллаген-желе",e:"🍮",g:100,p:5,f:0,u:2,k:40,c:0,cat:"десерт",tag:["неполный белок"]}
];
const SYN={
 "Яйцо":["яйц","яиц","яич","омлет","глазунь","вкрут","мешочек"],
 "Индейка":["индейк","индюш"],"Курица":["куриц","курин","грудк","бедр","цыплен"],
 "Говядина":["говядин","стейк","телятин","котлет"],
 "Скумбрия":["скумбри","макрел"],"Сардины":["сардин","килька","шпрот"],
 "Сёмга":["сёмг","семг","лосос","форел","красн рыб"],
 "Творог":["творог","творож","йогурт","скир"],
 "Печень трески":["печень трески","печень","треск"],
 "Тофу":["тофу"],"Эдамаме":["эдамам","соев боб"],
 "Чечевица":["чечевиц"],"Нут":["нут","хумус"],"Фасоль":["фасол"],
 "Пармезан":["пармезан","пармиджан","сыр"],"Грана падано":["грана","падано"],
 "Авокадо":["авокадо","гуакамол"],"Оливковое масло":["оливков масл","масл","олив"],
 "Грецкий орех":["грецк","орешк","орех"],"Миндаль":["миндал"],
 "Тыквенные семечки":["тыквен","семечк","семян"],"Чиа":["чиа","псиллиум","псилиум"],
 "Квашеная капуста":["квашен","кислая капуст","соленая капуст","солёная капуст"],
 "Болгарский перец":["болгарск","перец","паприк"],"Брокколи":["брокол","брокколи"],
 "Огурец":["огурц","огурч","огурек","огурёк","огур"],"Помидор":["помидор","томат","черри"],
 "Салат и зелень":["салат","зелен","рукол","микс","петрушк","укроп","латук"],
 "Шпинат":["шпинат"],"Грибы":["гриб","шампиньон","вешенк"],
 "Кабачок":["кабач","цукин"],"Баклажан":["баклажан"],"Стручковая фасоль":["стручков"],
 "Киноа":["киноа","кинва"],"Гречка":["гречк","гречнев"],
 "Перловка":["перловк","булгур","полб","овсян","каш"],
 "Рис":["рис"],"Паста":["паст","макарон","спагетт","лапш"],
 "Хлеб":["хлеб","тост","булк","багет","лаваш"],
 "Батат":["батат","сладк картоф"],"Картофель":["картоф","картош","пюре"],
 "Малина":["малин","черник","клубник","ягод"],"Яблоко":["яблок","груш"],
 "Арбуз":["арбуз","дын"],"Банан":["банан"],
 "Чернослив":["черносл","сушен слив","курага","финик","изюм"],
 "Горький шоколад":["шоколад","какао"],"Мороженое":["морожен","пломбир"],
 "Зелёный чай":["чай","сенч","улун","пуэр","матч","габа","кофе"],
 "Коллаген-желе":["коллаген","желе"]
};
const NUMS={"пол":.5,"половин":.5,"полторы":1.5,"полтора":1.5,"один":1,"одна":1,"одно":1,"два":2,"две":2,"пара":2,"пару":2,"парочк":2,"три":3,"трёх":3,"трех":3,"четыре":4,"четырех":4,"пять":5,"шесть":6,"семь":7,"восемь":8,"девять":9,"десять":10,"дюжин":12,"горст":1,"щепот":.3,"чуть":.5,"немног":.6,"немнож":.6,"кусоч":.6,"кусок":1,"ломт":.5,"дольк":.4,"тарелк":1.5,"миск":1.5,"порци":1,"банк":2,"ложк":.3,"стакан":1.5,"большой":1.5,"маленьк":.6};
/* ===== Перенесено из игры дословно: разбор фразы ===== */
const norm=s=>String(s).toLowerCase().replace(/ё/g,"е").replace(/[^а-яa-z0-9\s.,]/g," ").replace(/\s+/g," ").trim();
const STOP=["съела","съел","поела","поел","ела","ел","съесть","поесть","буду","хочу","сегодня","утром","днем","вечером","завтрак","обед","ужин","перекус","было","были","был","была","это","еще","немножко","чуть","штук","штуки","штука","грамм","гр","мл","маленький","маленькая","большой","большая","один","одна","одно","кусок","кусочек","кусочка","ломтик","ломтика","горсть","горстка","тарелка","тарелку","миска","миску","порция","порцию","банка","банку","полбанки","ложка","ложку","стакан","чашка","чашку","немного","половина","половину","салатик","штучка","штучки","и","с","со","на","в","по","из"];

/* Ищем ВСЕ продукты в фразе по позициям, а не по одному на кусок:
   так «два яйца сыр огурец» без запятых тоже разбирается. */
function parseMeal(text){
  const src=norm(text);
  const hits=[];
  PRODUCTS.forEach(p=>{
    const roots=SYN[p.n]||[norm(p.n)];
    roots.forEach(r=>{
      const rn=norm(r);
      let i=src.indexOf(rn);
      while(i>=0){hits.push({p,pos:i,len:rn.length,end:i+rn.length});i=src.indexOf(rn,i+1)}
    });
  });
  hits.sort((a,b)=>a.pos-b.pos||b.len-a.len);
  /* убираем перекрытия: на одном месте остаётся самое длинное совпадение */
  const clean=[];
  hits.forEach(h=>{
    const ov=clean.find(c=>h.pos<c.end&&h.end>c.pos);
    if(!ov)clean.push(h);
    else if(h.len>ov.len){clean[clean.indexOf(ov)]=h}
  });
  clean.sort((a,b)=>a.pos-b.pos);
  /* «болгарский перец» ловится двумя корнями подряд: считаем это одним продуктом */
  for(let i=clean.length-1;i>0;i--){
    if(clean[i].p===clean[i-1].p&&clean[i].pos-clean[i-1].end<=6){
      clean[i-1].end=clean[i].end;clean.splice(i,1);
    }
  }
  const found=[];let covered=[];
  clean.forEach((h,idx)=>{
    const from=idx?clean[idx-1].end:0;
    let left=src.slice(from,h.pos);             /* текст слева до предыдущего продукта */
    const cut=Math.max(left.lastIndexOf(","),left.lastIndexOf("."));
    if(cut>=0)left=left.slice(cut+1);           /* число из соседнего куска не тянем */
    left=left.slice(-16);                       /* и только вплотную к названию */
    const right=src.slice(h.end,h.end+16);      /* иногда граммы стоят справа: «сыр 30 г» */
    let qty=1;
    const gmL=left.match(/(\d+(?:[.,]\d+)?)\s*(?:г|гр|грамм|мл)\b/);
    const gmR=right.match(/^\s*(\d+(?:[.,]\d+)?)\s*(?:г|гр|грамм|мл)\b/);
    const numL=left.match(/(\d+(?:[.,]\d+)?)\s*$|(\d+(?:[.,]\d+)?)\s+\S{0,12}$/);
    const numR=null; /* «сыр 30 г» уже разобран как граммы; голое число справа игнорируем */
    let word=null;
    for(const [wd,v] of Object.entries(NUMS))if(left.includes(wd)){if(!word||wd.length>word[0].length)word=[wd,v]}
    if(gmL)qty=parseFloat(gmL[1].replace(",","."))/h.p.g;
    else if(gmR)qty=parseFloat(gmR[1].replace(",","."))/h.p.g;
    else{
      const nv=numL?parseFloat((numL[1]||numL[2]).replace(",",".")):(numR?parseFloat(numR[1].replace(",",".")):null);
      if(nv&&word&&word[1]<1)qty=nv*word[1];
      else if(nv)qty=nv;
      else if(word)qty=word[1];
    }
    qty=Math.max(.2,Math.min(8,qty));
    const ex=found.find(f=>f.prod===h.p);
    if(ex)ex.qty+=qty;else found.push({prod:h.p,qty});
    covered.push([h.pos,h.end]);
  });
  /* непонятое: слова длиннее 3 букв, которые не попали ни в один продукт и не служебные */
  const unknown=[];
  const re=/[а-яa-z0-9]+/g;let mw;
  while((mw=re.exec(src))!==null){
    const w=mw[0],pos=mw.index;
    if(w.length<4||STOP.includes(w)||/^\d+$/.test(w))continue;
    if(covered.some(([a,b])=>pos<b&&pos+w.length>a))continue;
    if(unknown.includes(w))continue;
    /* слово входит в название уже распознанного продукта: это не «не понял» */
    if(found.some(f=>norm(f.prod.n).split(/\s+/).some(part=>part.length>3&&(part.includes(w)||w.includes(part)))))continue;
    unknown.push(w);
  }
  return {found,unknown:unknown.slice(0,4)};
}

/* ===== Реплики из игры. Взяты те, что подходят любому посетителю: без «ты решила» и без обещаний про здоровье ===== */
const SAY={
 perfect:["Вот это тарелка. Даже придраться не к чему, а я старался.","Идеально. Я почти горжусь. Почти.","Так, стоп. Всё правильно? Подозрительно. Принимаю."],
 goodprot:["Белок на месте. Мышцы говорят спасибо, я молчу.","Нормально. Тигр сыт, тигр не рычит.","Вот с этого и надо было начинать."],
 lowprot:["И это всё? Я тигр, а не хомяк.","С таким белком мы в спортзале ляжем и не встанем.","Белка тут на полкотёнка. Где мясо, рыба, яйца?","Я с тобой не хищник, а какая-то гусеница."],
 catmode:["Мяу! На таком питании я скоро начну мяукать.","Ещё пара таких дней, и я буду тереться о ноги и просить еду со стола. Мяу-мяу.","Гав. Ой, простите. Гав-гав. Тигр во мне закончился где-то на втором салате."],
 fat2:["Я катаюсь как сыр в масле. Буквально.","Два жирных продукта разом. Смело. Глупо, но смело.","Жир на жире. Тяжесть придёт через час, я предупредил."],
 fat3:["Я катаюсь как сыр в масле, и это уже не комплимент.","Три жира. Это уже не тарелка, это масляная лампа.","После такой тарелки лягу я, а тяжесть будет у тебя."],
 nofib:["Овощей ноль. Буду весь день лежать, экономить силы и никого не поймаю.","Без зелени я к вечеру не догоню даже собственный хвост.","А овощи? Овощи где, в соседней комнате?","Тигр без клетчатки это тигр, который лежит и смотрит в стену.","Ни листика. Так и до состояния коврика недалеко."],
 simple:["Три продукта, всё по делу. Так и надо.","Простая тарелка, чистый счёт. Тигр доволен."],
 toomany:["Это не тарелка, это склад."],
 empty:["Пустая тарелка? Смешно. Положи что-нибудь."],
 water:["Вода пошла. Тигр отзывает претензии.","Уже лучше. Но остаток сам себя не выпьет.","Хорошо. Тигр в саванне за такую лужу дрался бы."]
};
const RANKS=[
 {min:800,e:"👑",n:"ЦАРЬ САВАННЫ",s:"Тигр сыт, доволен и подозрительно молчалив."},
 {min:600,e:"🐅",n:"МАТЁРЫЙ ХИЩНИК",s:"День закрыт как надо."},
 {min:420,e:"🐯",n:"ТИГР В ФОРМЕ",s:"Норма взята, пара тарелок просела."},
 {min:280,e:"😼",n:"ПОЛОСАТЫЙ ЛЕНТЯЙ",s:"Ел, но без энтузиазма."},
 {min:140,e:"🐈",n:"ДОМАШНИЙ КОТИК",s:"Мяу. Тигра из этого дня не вышло."},
 {min:0,e:"🙀",n:"ТОЩИЙ КОТЁНОК",s:"Так мы далеко не уйдём, завтра переигрываем."}
];
/* средние нормы кнопки «Погнали»: calcNorms() при 168 см, 65 кг, 32 годах, 1-2 тренировках */
const NZ={kcal:1900,prot:104,fat:53,carb:252,water:2100};
const LV=[["Завтрак",.25,"🍳"],["Обед",.35,"🍲"],["Перекус",.1,"🍏"],["Ужин",.3,"🌙"]];
const TRAY=["Яйцо","Творог","Курица","Говядина","Сёмга","Гречка","Рис","Паста","Хлеб","Картофель","Авокадо","Пармезан","Мороженое","Горький шоколад","Банан","Огурец","Помидор","Брокколи","Салат и зелень","Яблоко"].map(n=>PRODUCTS.find(p=>p.n===n));
const KOR={"Горький шоколад":"Шоколад","Салат и зелень":"Салат","Пармезан":"Сыр"};
const POL=[["p","🥩","Белок","prot"," г","#3ddc84"],["f","🧈","Жир","fat"," г","#ff9f1a"],["u","🍞","Углеводы","carb"," г","#a98bff"],["w","💧","Вода","water"," мл","#41c9e8"]];

const mq=matchMedia("(prefers-reduced-motion:reduce)"),tiho=()=>mq.matches;
const posl={};
const pick=k=>{const a=SAY[k];let i;do i=Math.floor(Math.random()*a.length);while(a.length>1&&i===posl[k]);posl[k]=i;return a[i]};

/* ===== Эмодзи игры крупным пикселем: готовые листы img/melk.png (клетка 24) и img/krup.png (клетка 40), по 8 в ряд ===== */
const MELK=[..."⚫⬜⭐🌙🌰🌾🍃🍄🍅🍆🍉🍌🍎🍏🍗🍚🍝🍞🍠🍣🍨🍫🍮🍲🍳🍵🎃🐅🐈🐟🐠🐯🐱👑💧😼🙀🟡🟣🟤🥑🥒🥔🥗🥚🥛🥜🥣🥦🥩🥬🦃🧀🧈🫐🫑🫒🫘🫙🫛"],KRUP=[..."🐯🐱👑🐅😼🐈🙀🍳🍲🍏🌙"];
function emo(el,e){
  if(el.dataset.st===e)return;el.dataset.st=e;el.textContent="";
  const k=el.dataset.n>39,i=(k?KRUP:MELK).indexOf(e);
  el.classList.add("tgr-spr");el.classList.toggle("tgr-krup",k);
  el.style.setProperty("--x",i%8);el.style.setProperty("--y",i>>3);
}
const mk=(e,n)=>{const s=document.createElement("span");s.className="tgr-e";s.dataset.n=n;s.setAttribute("aria-hidden","true");emo(s,e);return s};
R.querySelectorAll("[data-e]").forEach(x=>emo(x,x.dataset.e));

/* ===== Звук: синтез из игры, только после нажатия «Звук» ===== */
let AC=null,zvuk=false,vid=false;
function tone(f,d,t="sine",v=.22,w=0){if(!zvuk)return;try{const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;
  g.gain.setValueAtTime(v,AC.currentTime+w);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+w+d);
  o.connect(g).connect(AC.destination);o.start(AC.currentTime+w);o.stop(AC.currentTime+w+d)}catch(e){}}
const sPick=()=>tone(540,.07,"sine",.14),sGood=()=>{tone(660,.1);tone(880,.16,"sine",.2,.09)},
 sBad=()=>{tone(160,.12,"sawtooth",.18);tone(70,.22,"sawtooth",.16,.1)},
 sWin=()=>[523,659,784,1046].forEach((f,i)=>tone(f,.18,"sine",.22,i*.11)),
 sMeow=()=>{tone(880,.18,"triangle",.16);tone(700,.22,"triangle",.14,.16)};
const MUZ={tempo:134,vol:.05,bass:[110,110,0,110,87.3,87.3,0,87.3,130.8,130.8,0,130.8,98,98,0,98],
  arp:[440,523.3,659.3,523.3,349.2,440,523.3,440,523.3,659.3,784,659.3,392,493.9,587.3,493.9]};
let mt=0,shag=0,mg=null;
function muz(){
  const nado=zvuk&&vid&&!document.hidden;
  if(nado&&!mt){mg=AC.createGain();mg.gain.value=MUZ.vol;mg.connect(AC.destination);
    mt=setInterval(()=>{const i=shag++%16,nota=(f,type,dur,vol)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
      g.gain.setValueAtTime(vol,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+dur);o.connect(g).connect(mg);o.start();o.stop(AC.currentTime+dur)};
      if(MUZ.bass[i])nota(MUZ.bass[i],"square",.14,.9);nota(MUZ.arp[i],"triangle",.12,.5)},MUZ.tempo)}
  if(!nado&&mt){clearInterval(mt);mt=0}
}
const zk=q(".tgr-zv");
zk.onclick=()=>{
  if(!zvuk){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){return}}
  zvuk=!zvuk;zk.setAttribute("aria-pressed",zvuk);zk.querySelector("i").textContent=zvuk?"вкл":"выкл";sGood();muz();
};

/* ===== Состояние дня ===== */
let S,ekran="zast",pech=0,skor=0,rekord=0;
const ochkov=n=>n+" "+(n%10===1&&n%100!==11?"очко":n%10>1&&n%10<5&&(n%100<12||n%100>14)?"очка":"очков");
const nov=()=>S={day:{p:0,f:0,u:0,k:0,c:0,w:0},plate:[],lv:0,score:0,koty:false,fin:false};
nov();
const E={tigr:q(".tgr-tigr"),rech:q(".tgr-rech"),pods:q(".tgr-pods"),status:q("[role=status]"),pol:q(".tgr-pol"),eda:q(".tgr-eda"),tar:q(".tgr-tar"),
  korm:q(".tgr-korm"),itog:q(".tgr-itog"),voda:q(".tgr-voda"),ban:q(".tgr-ban"),sc:q(".tgr-sc"),inp:q(".tgr-fraza input"),ochk:q(".tgr-och b"),ur:q(".tgr-ur"),menu:q(".tgr-menu"),zt:q(".tgr-zt")};
const EKR={zast:q(".tgr-zast"),pole:q(".tgr-pole"),fin:q(".tgr-fin")};

function skazhi(t,p="",srazu){
  clearInterval(pech);E.pods.textContent=p;E.status.textContent=t+" "+p;
  if(srazu||tiho()){E.rech.textContent=t;return}
  /* невидимый хвост держит переносы, строки не прыгают */
  let i=0;const a=document.createElement("span"),b=document.createElement("span");b.style.visibility="hidden";b.textContent=t;E.rech.replaceChildren(a,b);
  pech=setInterval(()=>{i++;a.textContent=t.slice(0,i);b.textContent=t.slice(i);if(i>=t.length)clearInterval(pech)},24);
}
const summa=()=>S.plate.reduce((a,x)=>{for(const k of "pfukc")a[k]+=x.prod[k]*x.qty;return a},{p:0,f:0,u:0,k:0,c:0});
const cel=()=>({kcal:Math.round(NZ.kcal*LV[S.lv][1]),prot:Math.round(NZ.prot*LV[S.lv][1])});

/* suggest() из игры */
function suggest(kind,need){
  const god=p=>kind==="p"?p.p>=8&&p.cat==="белок":p.c>=2;
  const schit=(pool,ot)=>pool.filter(god).map(p=>{const portions=need/(kind==="p"?p.p:p.c);return {p,portions,g:Math.round(p.g*portions)}})
    .filter(x=>x.portions>=ot&&x.portions<=1.8&&x.g<=350).sort((a,b)=>a.g-b.g).slice(0,3);
  /* сначала то, что лежит на плитках */
  const blizko=schit(TRAY,.1),scored=blizko.length?blizko:schit(PRODUCTS,.3);
  return scored.map(x=>`${x.p.n.toLowerCase()} ${x.g} г`).join(", ");
}
/* advice() из игры */
function sovet(){
  const sum=summa(),need=Math.round(cel().prot-sum.p),tips=[];
  const fats=S.plate.filter(x=>x.prod.f*x.qty>=5).length;
  if(need>3){const s=suggest("p",need);tips.push(`Белка не хватает ${need} г.`+(s?` Добавь: ${s}.`:""))}
  else if(sum.c<3){const s=suggest("c",3);if(s)tips.push(`Клетчатки мало. Добавь: ${s}.`)}
  else if(fats>=2)tips.push("Два жировых продукта. Убери один, и приём сразу дороже на 30 очков.");
  return tips[0]||"Состав хороший. Жми «Накормить», посмотрим на очки.";
}

E.pol.innerHTML=POL.map(([k,ic,n,,,c])=>`<div class="tgr-po" data-k="${k}"><span><span class="tgr-e" data-n="24" data-i="${ic}" aria-hidden="true"></span>${n}</span><span class="tgr-shk" style="--c:${c}"><i></i><i></i></span><span></span></div>`).join("");
E.pol.querySelectorAll("[data-i]").forEach(x=>emo(x,x.dataset.i));
function polosy(){
  const s=summa(),tea=S.plate.some(x=>x.prod.tag.includes("вода"))?200:0;
  POL.forEach(([k,,,nk,u])=>{
    const el=E.pol.querySelector(`[data-k=${k}]`),est=S.day[k],bud=est+(k==="w"?tea:s[k]),max=NZ[nk],[a,b]=el.querySelectorAll("i");
    a.style.setProperty("--v",Math.min(1,bud/max));b.style.setProperty("--v",Math.min(1,est/max));
    el.classList.toggle("tgr-mnogo",k==="f"&&bud>max);
    el.lastElementChild.textContent=`${Math.round(bud)} / ${max}${u}`;
  });
}
const plitki=TRAY.map((p,i)=>{
  const b=document.createElement("button");b.type="button";b.className="tgr-pl";b.tabIndex=i?-1:0;
  const t=document.createElement("span"),u=document.createElement("u");t.textContent=KOR[p.n]||p.n;u.hidden=true;b.append(mk(p.e,22),t,u);
  b.onclick=()=>{plitki.forEach(x=>x.b.tabIndex=x.b===b?0:-1);polozhi(p,1,b)};
  E.eda.append(b);return {b,p,u};
});
E.eda.addEventListener("keydown",e=>{
  const i=plitki.findIndex(x=>x.b===document.activeElement);if(i<0)return;
  const kol=getComputedStyle(E.eda).gridTemplateColumns.split(" ").length;
  const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:kol,ArrowUp:-kol}[e.key];if(!d)return;
  e.preventDefault();const j=i+d;if(j<0||j>=plitki.length)return;
  plitki[i].b.tabIndex=-1;plitki[j].b.tabIndex=0;plitki[j].b.focus();
});
function tarelka(){
  plitki.forEach(({b,p,u})=>{const x=S.plate.find(y=>y.prod===p);b.classList.toggle("tgr-vz",!!x);u.hidden=!x;
    if(x)u.textContent="×"+(Math.round(x.qty*10)/10+"").replace(".",",")});
  E.tar.replaceChildren(...S.plate.map(x=>{const b=document.createElement("button");b.type="button";b.className="tgr-ch";
    const g=Math.round(x.prod.g*x.qty),t=document.createElement("span"),s=document.createElement("s");t.textContent=`${x.prod.n} ${g} г`;s.textContent="×";s.setAttribute("aria-hidden","true");
    b.setAttribute("aria-label",`Убрать: ${x.prod.n}, ${g} г`);b.append(mk(x.prod.e,20),t,s);
    b.onclick=()=>{const i=S.plate.indexOf(x);S.plate.splice(i,1);sPick();vse();
      const o=E.tar.querySelectorAll("button");(o[Math.min(i,o.length-1)]||plitki.find(z=>z.b.tabIndex===0).b).focus({preventScroll:true});
      S.plate.length?skazhi("Перед тем как есть",sovet(),true):skazhi(pick("empty"))};return b}));
  if(!S.plate.length){const d=document.createElement("span");d.className="tgr-pust";d.textContent=S.fin?"День съеден. Осталось узнать звание.":"Тарелка пуста. Жми на еду.";E.tar.append(d)}
}
function knopki(){
  E.korm.setAttribute("aria-disabled",S.fin);
  E.itog.setAttribute("aria-disabled",S.score<=0&&!S.lv);
  E.ur.textContent=ekran==="pole"?`Ур. ${S.lv+1}/4`+(matchMedia("(max-width:860px)").matches?"":" "+LV[S.lv][0]):ekran==="fin"?"Итог дня":"Трекер питания";
}
function vse(){polosy();tarelka();knopki()}
function schet(){
  const ot=skor,k=S.score,t0=performance.now();
  const sh=t=>{const p=tiho()?1:Math.min(1,(t-t0)/550);skor=Math.round(ot+(k-ot)*p);E.ochk.textContent=String(skor).padStart(4,"0");if(p<1&&k===S.score)requestAnimationFrame(sh)};sh(t0);
  E.tigr.style.scale=.86+Math.min(.28,S.score/800*.28);
}

/* еда летит в тигра */
const am=el=>{el.classList.remove("tgr-am");void el.offsetWidth;el.classList.add("tgr-am")};
function leti(e,ot,kuda){
  if(tiho()||!R.animate)return;
  const r=R.getBoundingClientRect(),a=ot.getBoundingClientRect?ot.getBoundingClientRect():ot,b=kuda.getBoundingClientRect(),m=mk(e,24);
  m.classList.add("tgr-let");R.append(m);const w=m.offsetWidth/2;
  const x0=a.left+a.width/2-r.left-w,y0=a.top+a.height/2-r.top-w,x1=b.left+b.width/2-r.left-w,y1=b.top+b.height*.62-r.top-w;
  m.animate([{transform:`translate(${x0}px,${y0}px)`},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-70}px) rotate(180deg)`,offset:.5},{transform:`translate(${x1}px,${y1}px) rotate(360deg) scale(.4)`}],{duration:460,easing:"linear"})
   .finished.then(()=>{m.remove();am(kuda)},()=>m.remove());
}
function polozhi(p,qty,ot,molcha){
  if(S.fin){skazhi("Тигр сыт. Жми «Итог дня».","",true);return}
  const x=S.plate.find(y=>y.prod===p);
  if(x)x.qty=Math.min(8,x.qty+qty);else S.plate.push({prod:p,qty});
  leti(p.e,ot,E.tigr);sPick();
  if(!molcha){vse();E.tar.scrollLeft=1e5;skazhi("Перед тем как есть",sovet(),true)}
}
q(".tgr-fraza").addEventListener("submit",e=>{
  e.preventDefault();
  if(S.fin){skazhi("Тигр сыт. Жми «Итог дня».","",true);return}
  let t=E.inp.value.trim();if(!t)t=E.inp.placeholder;
  /* вода в полосу; «омлет из трёх яиц» = три яйца, а не омлет плюс три */
  let voda=false;
  t=t.replace(/((стакан|кружк|чашк|бутылк)[а-яё]*\s+)?вод(а|ы|у|ой|ичка|ички|ичку)(?![а-яё])/gi,()=>{voda=true;return " "});
  t=t.replace(/(омлет|яичниц|глазунь)[а-яё]*\s+из\s+(?=(\S+\s+)?яи)/gi,"");
  /* «из двух яиц»: в списке чисел игры таких форм нет */
  [["двух",2],["тр[её]х",3],["четыр[её]х",4],["пяти",5],["шести",6]].forEach(([w,n])=>t=t.replace(new RegExp("(^|\\s)"+w+"(?=\\s)","gi"),"$1"+n));
  const {found,unknown:neyasno}=parseMeal(t),chisla=Object.keys(NUMS).map(norm);
  const unknown=neyasno.filter(w=>!chisla.some(c=>w.startsWith(c)));  /* «трёх» это число, а не еда */
  found.forEach(f=>polozhi(f.prod,f.qty,E.inp,true));
  if(voda)popil(300,true);
  vse();E.tar.scrollLeft=0;
  if(found.length||voda)E.inp.value="";
  const nz=unknown.length?`Не понял: ${unknown.join(", ")}. Добавь из списка.`:"";
  if(found.length)skazhi(`Разобрал ${found.length} шт.`,nz||sovet(),true);
  else if(voda)skazhi(S.day.w>=NZ.water?"Норма выпита. Тигр доволен и молчит.":pick("water"),nz,true);
  else skazhi(nz||pick("empty"),"",true);
});

/* addWater() из игры, глоток 300 мл */
function popil(ml,molcha){
  if(S.day.w>=NZ.water){skazhi("Норма выпита. Тигр доволен и молчит.","Сверх нормы пить не обязательно.");return}
  S.day.w+=ml;S.score+=Math.min(10,Math.round(ml/100));leti("💧",E.voda,E.tigr);sGood();schet();
  if(molcha)return;
  vse();const o=Math.max(0,NZ.water-S.day.w);
  skazhi(o?pick("water"):"Норма выпита. Тигр доволен и молчит.",o?`Осталось ${o} мл до нормы дня.`:"Сверх нормы пить не обязательно.");
}
E.voda.onclick=()=>popil(300);

/* feedTiger() из игры: те же очки и тот же порядок реплик */
E.korm.onclick=()=>{
  if(S.fin)return;
  if(!S.plate.length){skazhi(pick("empty"));sBad();return}
  const tg=cel(),sum=summa(),fats=S.plate.filter(x=>x.prod.f*x.qty>=5).length,tags=new Set(S.plate.flatMap(x=>x.prod.tag));
  const pr=Math.min(1,sum.p/Math.max(1,tg.prot));
  let pts=Math.round(80*pr)+(fats===0?30:fats===1?40:fats===2?10:0)+(sum.c>=3?40:sum.c>=1?20:0);
  if((tags.has("витС")||tags.has("витС+"))&&tags.has("негем"))pts+=20;
  if(S.plate.length>=2&&S.plate.length<=4)pts+=10;
  if(Math.abs(sum.k-tg.kcal)/Math.max(1,tg.kcal)<=.3)pts+=10;
  pts=Math.max(0,Math.min(200,pts));
  let said,kot=false;
  if(pts>=195)said=pick("perfect");
  else if(pr<.35){said=pick("catmode");kot=true;sMeow()}
  else if(fats>=3)said=pick("fat3");
  else if(fats===2)said=pick("fat2");
  else if(sum.c<1)said=pick("nofib");
  else if(pr<.6)said=pick("lowprot");
  else if(S.plate.length>6)said=pick("toomany");
  else if(pr>=.9)said=pick("goodprot");
  else said=S.plate.length===3?SAY.simple[0]:SAY.simple[1];
  if(!kot)pts>=150?sGood():sBad();
  for(const k of "pfukc")S.day[k]+=sum[k];
  if(tags.has("вода"))S.day.w+=200;
  S.score+=pts;S.plate=[];
  emo(E.tigr,kot?"🐱":"🐯");am(E.tigr);
  const pl=document.createElement("span");pl.className="tgr-plus";pl.textContent="+"+pts;E.sc.querySelector(".tgr-plus")?.remove();E.sc.append(pl);
  if(!tiho())pl.animate([{transform:"translateY(30px)",opacity:0},{transform:"none",opacity:1}],{duration:260,easing:"steps(5)"});
  setTimeout(()=>pl.remove(),2200);
  if(S.lv<3){S.lv++;baner()}else S.fin=true;
  schet();vse();skazhi(said,pts<200?`До 200 не хватило ${ochkov(200-pts)}.`:"");
  if(S.fin)E.itog.focus({preventScroll:true});
};
let bt=0;
function baner(){
  E.ban.innerHTML=`<span>Уровень ${S.lv+1} из 4</span><b>${LV[S.lv][0]}</b>`;E.ban.prepend(mk(LV[S.lv][2],40));E.ban.hidden=false;clearTimeout(bt);
  if(!tiho())E.ban.animate([{clipPath:"inset(50% 0)"},{clipPath:"inset(0)"}],{duration:200,easing:"steps(6)"});
  bt=setTimeout(()=>E.ban.hidden=true,900);
}

/* finish() из игры */
E.itog.onclick=()=>{
  if(E.itog.getAttribute("aria-disabled")==="true"){skazhi("Пусто. Сначала накорми тигра.","",true);return}
  if(S.plate.length)S.plate=[];
  const r=RANKS.find(x=>S.score>=x.min),d=S.day,tips=[];
  emo(q(".tgr-re"),r.e);q(".tgr-fl").textContent=`Итог дня: ${ochkov(S.score)}`+(!rekord?"":S.score>rekord?". Новый рекорд!":`. Рекорд: ${rekord}`);rekord=Math.max(rekord,S.score);
  q(".tgr-zvan").textContent=r.n;q(".tgr-zs").textContent=r.s;
  if(d.p<NZ.prot*.9){const n=Math.round(NZ.prot-d.p);tips.push(`Белка не хватило ${n} г. Завтра добери: ${suggest("p",n)||"белковый продукт на выбор"}.`)}
  if(d.f>NZ.fat)tips.push(`Жира на ${Math.round(d.f-NZ.fat)} г больше нормы. Один жировой продукт на тарелку, и всё сходится.`);
  if(d.w<NZ.water*.8)tips.push(`Воды ${Math.round(d.w)} из ${NZ.water} мл. Чай считается, отговорок нет.`);
  if(!tips.length)tips.push("Все нормы закрыты. Тигр официально не имеет претензий, и это редкость.");
  q(".tgr-fin ul").replaceChildren(...tips.slice(0,2).map(t=>{const l=document.createElement("li");l.textContent=t;return l}));
  pokazhi("fin");q(".tgr-zvan").focus({preventScroll:true});
  if(S.score>=420){sWin();salyut()}else if(S.score<280)sMeow();else sGood();
};
function salyut(){
  if(tiho())return;const g=q(".tgr-re"),b=g.getBoundingClientRect(),r=R.getBoundingClientRect(),x=b.left-r.left+b.width/2,y=b.top-r.top+b.height/2;
  for(let i=0;i<18;i++){const m=mk(["🍗","🥑","🍎","⭐","🥚"][i%5],24);m.classList.add("tgr-let");R.append(m);const a=i/18*6.283,s=b.width*(.6+Math.random()*.5);
    m.animate([{transform:`translate(${x}px,${y}px) scale(.4)`,opacity:1},{transform:`translate(${x+Math.cos(a)*s}px,${y+Math.sin(a)*s}px)`,opacity:1,offset:.6},{transform:`translate(${x+Math.cos(a)*s*1.15}px,${y+Math.sin(a)*s+140}px)`,opacity:0}],{duration:1300,easing:"steps(26)"}).finished.then(()=>m.remove(),()=>m.remove())}
}

function pokazhi(k){
  ekran=k;for(const n in EKR){EKR[n].classList.toggle("tgr-on",n===k);EKR[n].inert=n!==k}
  E.menu.hidden=k==="zast";knopki();zhuj();
  const r=R.getBoundingClientRect();if(k!=="zast"&&(r.top<-2||r.top>innerHeight*.25))R.scrollIntoView({block:"start",behavior:tiho()?"auto":"smooth"});
}
function start(){
  nov();skor=0;E.sc.querySelector(".tgr-plus")?.remove();emo(E.tigr,"🐯");schet();E.inp.value="";E.ban.hidden=true;pokazhi("pole");vse();sWin();
  skazhi("Пусто. Начнём с завтрака?","Тигр съест ровно то, что положишь на тарелку.");
  plitki.forEach((x,i)=>x.b.tabIndex=i?-1:0);plitki[0].b.focus({preventScroll:true});
}
q(".tgr-start").onclick=start;q(".tgr-esche").onclick=start;
E.menu.onclick=()=>{pokazhi("zast");q(".tgr-start").focus({preventScroll:true})};

/* заставка: тигр сам ловит еду, пока игра не начата и блок на экране */
let zt=0;
function zhuj(){
  const nado=vid&&ekran==="zast"&&!document.hidden&&!tiho();
  if(nado&&!zt)zt=setInterval(()=>{const v=q(".tgr-vitr").getBoundingClientRect(),l=Math.random()<.5;
    leti(["🍗","🥑","🥚","🍣","🍎","🥦"][Math.floor(Math.random()*6)],{getBoundingClientRect:()=>({left:l?v.left:v.right,width:0,top:v.top+v.height*(.15+Math.random()*.4),height:0})},E.zt)},1300);
  if(!nado&&zt){clearInterval(zt);zt=0}
}
const smena=()=>{R.classList.toggle("tgr-vid",vid&&!document.hidden);muz();zhuj()};
new IntersectionObserver(a=>{vid=a[a.length-1].isIntersecting;smena()},{threshold:.08}).observe(R);
/* игра ушла с экрана: отпускаем фокус, чтобы клавиши снова листали страницу; поле ввода не трогаем */
new IntersectionObserver(z=>{const a=document.activeElement;if(!z[z.length-1].isIntersecting&&R.contains(a)&&a.tagName!=="INPUT")a.blur();}).observe(R);
document.addEventListener("visibilitychange",smena);mq.addEventListener?.("change",smena);
vse();
})();
