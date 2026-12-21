#!/usr/bin/env python3
"""Собирает /katalog/generatory/ и /katalog/karaoke/ на шаблоне barnye-stoyki.
Карточки вырезаются из действующих разделов, цены и сроки берутся из catalog.csv.
python3 make_pages.py --site ../../../../site --out ../pages"""
import re, json, csv, html, argparse, os
ap=argparse.ArgumentParser(); ap.add_argument('--site',required=True); ap.add_argument('--out',required=True); a=ap.parse_args()
SITE=a.site; D='https://prokat-stolitsa.ru/'
CAT={r[0].replace(D,''):r for r in csv.reader(open(os.path.join(SITE,'../claude/catalog.csv'),encoding='utf-8-sig'),delimiter=';')}
tpl=open(f'{SITE}/katalog/barnye-stoyki/index.html').read()
E=html.escape
ARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>'

def arts(section, slugs):
    s=open(f'{SITE}/katalog/{section}/index.html').read()
    got={}
    for x in re.findall(r'<article class="product".*?</article>',s,re.S):
        h=re.search(r'href="([^"]+)"',x).group(1)
        if h in slugs: got[h]=x
    miss=[u for u in slugs if u not in got]; assert not miss, miss
    return [got[u] for u in slugs]

def price(u): return CAT[u][3]
def name(u): return CAT[u][2]

STYLE='''<style>.pick21 .text21{max-width:760px}.pick21 .text21 p,.pick21 .text21 li{font-size:17px;line-height:1.55;margin:0 0 12px}.pick21 .text21 ol{padding-left:22px;margin:20px 0 12px}.pick21 h2{margin-bottom:24px}.pick21 h3{font-size:20px;margin:28px 0 10px}.pick21 .text21 h3{font-size:20px;margin:24px 0 10px}.pick21 .rateScroll{overflow-x:auto;margin:8px 0 12px}.pick21 table{border-collapse:collapse;width:100%;min-width:560px;font-size:16px}.pick21 th,.pick21 td{text-align:left;padding:10px 12px;border-bottom:1px solid #e4e4e4;vertical-align:top}.pick21 thead th{font-weight:600;background:#f6f6f6}.pick21 td a{text-decoration:underline}.pick21 .note21{font-size:15px;color:#555}.links21{display:flex;flex-wrap:wrap;gap:10px;list-style:none;padding:0;margin:24px 0 0}.links21 a{display:inline-block;padding:10px 16px;border:1px solid #d8d8d8;border-radius:999px;font-size:16px}@media (max-width:700px){.pick21 table{min-width:0}.pick21 thead{display:none}.pick21 tr{display:block;border:1px solid #e4e4e4;border-radius:16px;padding:12px 14px;margin:0 0 10px}.pick21 td{display:flex;gap:12px;justify-content:space-between;border:0;padding:4px 0}.pick21 td:empty{display:none}.pick21 td::before{content:attr(data-l);color:#666;flex:none}.pick21 td:first-child{display:block;font-weight:600;padding-bottom:6px}.pick21 td:first-child::before{content:none}.pick21 td:not(:first-child){text-align:right}}</style>'''

def pf(x,P):
    for a,b in P.get('price_fix',[]): x=x.replace(a,b)
    return x

def build(P):
    s=tpl
    url=D+P['path']
    # head
    s=re.sub(r'<title>.*?</title>',f'<title>{E(P["title"])} | Прокат Столица</title>',s,1)
    s=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{E(P["desc"])}">',s,1)
    s=s.replace(D+'katalog/barnye-stoyki/',url)
    s=re.sub(r'<meta property="og:title" content="[^"]*">',f'<meta property="og:title" content="{E(P["title"])}">',s,1)
    s=re.sub(r'<meta property="og:description" content="[^"]*">',f'<meta property="og:description" content="{E(P["desc"])}">',s,1)
    s=re.sub(r'<meta property="og:image" content="[^"]*">',f'<meta property="og:image" content="{D}{P["img"]}">',s,1)
    s=s.replace('</head>',STYLE+'</head>',1)
    # JSON-LD
    org={"@type":["Organization","LocalBusiness"],"@id":D+"#organization","name":"Прокат Столица","url":D,"logo":D+"assets/l0.svg","telephone":"+79911501001","email":"zakaz@prokat-stolitsa.ru","areaServed":["Москва","Московская область"],"sameAs":[D]}
    old=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',s,re.S).group(1))
    org=old['@graph'][0]
    g=[org,
     {"@type":"WebPage","@id":url+"#page","url":url,"name":P["title"],"description":P["desc"],"inLanguage":"ru","image":D+P["img"],"publisher":{"@id":D+"#organization"},"mainEntity":{"@id":url+"#service"}},
     {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Главная","item":D},{"@type":"ListItem","position":2,"name":"Каталог проката","item":D+"katalog/"},{"@type":"ListItem","position":3,"name":P["crumb"],"item":url}]},
     {"@type":"ItemList","name":P["h1"],"numberOfItems":len(P["models"]),"itemListElement":[{"@type":"ListItem","position":i+1,"name":name(u),"url":D+u} for i,(u,*_) in enumerate(P["models"])]},
     {"@type":"Service","name":P["title"],"image":D+P["img"],"@id":url+"#service","url":url,"description":P["desc"],"provider":{"@id":D+"#organization"},"areaServed":["Москва","Московская область"]},
     {"@type":"FAQPage","@id":url+"#questions","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":re.sub('<[^>]+>','',t)}} for q,t,_ in P["faq"]]}]
    s=re.sub(r'<script type="application/ld\+json">.*?</script>','<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False,separators=(',',':'))+'</script>',s,1,flags=re.S)
    # main
    i=s.find('<main'); j=s.find('</main>')+7
    m=s[i:j]
    crumbs=re.search(r'<nav class="crumbs".*?</nav>',m,re.S).group(0).replace('<span>Барные стойки</span>',f'<span>{E(P["crumb"])}</span>')
    head=re.search(r'<div class="barHead20">.*?<h1>',m,re.S).group(0)+E(P["h1"])+f'</h1><p>{P["lead"]}</p></div>'
    cards=''.join(arts(P["section"],[u for u,*_ in P["models"]]))
    lst=f'<section class="barList20"><div class="title"><h2>Все модели</h2></div><div class="grid goodsGrid">{cards}</div></section>'
    H=P["cols"]
    rows=''.join('<tr>'+f'<td data-l="{H[0]}"><a href="{u}">{E(name(u))}</a></td>'+''.join(f'<td data-l="{H[i+1]}">{E(c)}</td>' for i,c in enumerate(cols) if c or True)+f'<td data-l="{H[-1]}">{E(pf(price(u),P))}</td></tr>' for u,*cols in P["models"])
    table=f'<h3>{P["table_h"]}</h3><div class="rateScroll"><table><thead><tr>'+''.join(f'<th>{h}</th>' for h in P["cols"])+f'</tr></thead><tbody>{rows}</tbody></table></div><p class="note21">{P["table_note"]}</p>'
    guide=f'<section class="block pick21" id="guide"><h2>{P["guide_h"]}</h2><div class="text21">{P["guide"]}</div>{table}</section>'
    rel='<section class="block pick21" id="related"><h2>'+P["rel_h"]+'</h2><ul class="links21">'+''.join(f'<li><a href="{h}">{E(t)}</a></li>' for h,t in P["related"])+'</ul></section>'
    services=re.search(r'<section class="block services21".*?</section>',m,re.S).group(0)
    def det(q,t,links):
        nav=('<nav>'+''.join(f'<a href="{h}" class="">{E(x)} {ARR}</a>' for h,x in links)+'</nav>') if links else ''
        return f'<details><summary><span>{E(q)}</span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></i></summary><div class="answerBody"><p>{t}</p>{nav}</div></details>'
    half=(len(P["faq"])+1)//2
    qa='<section class="block questions15" id="questions"><div class="title"><h2>Частые вопросы</h2></div><div class="qaGrid" data-qa39><div class="qaColumn">'+''.join(det(*f) for f in P["faq"][:half])+'</div><div class="qaColumn">'+''.join(det(*f) for f in P["faq"][half:])+'</div></div></section>'
    # i-иконка в summary: берём из шаблона как есть
    ico=re.search(r'<summary><span>.*?</span>(<i>.*?</i>)</summary>',m,re.S).group(1)
    qa=re.sub(r'<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></i>',lambda _:ico,qa)
    navico=re.search(r'<nav><a href="[^"]+" class="">[^<]*(<svg.*?</svg>)</a>',m,re.S).group(1)
    qa=qa.replace(ARR,navico)
    order=re.search(r'<section id="order".*?</section>',m,re.S).group(0).replace('Подберём барную стойку',P["order_h"])
    main=f'<main class="wrap seatMain merch17" data-topic="{E(P["crumb"])}">'+crumbs+head+lst+guide+rel+services+qa+order+'</main>'
    s=s[:i]+main+s[j:]
    assert 'барн' not in re.sub(r'<header.*?</header>|<footer.*?</footer>','',s,flags=re.S).lower(), 'остался текст шаблона'
    os.makedirs(f'{a.out}/{P["path"]}',exist_ok=True)
    open(f'{a.out}/{P["path"]}index.html','w').write(s)
    return s

G='katalog/stseny/'
GEN=dict(path='katalog/generatory/',section='stseny',crumb='Генераторы',img='media/studio18/ps-4984762a.webp',
 title='Аренда генератора в Москве для мероприятий: дизельные и бензиновые',
 h1='Аренда генераторов',
 desc='Дизельные и бензиновые генераторы от 4 до 30 кВт для выездной площадки, сцены и уличного праздника. Цены и сроки аренды по каждой модели.',
 lead='Генераторы от 4 до 30 кВт для площадки без стационарного питания. У каждой модели свой срок аренды: сутки, смена или 6 часов. Доставку и монтаж рассчитаем отдельно.',
 models=[(G+'dizel-nyy-generator-4-kvt/','дизельный','4 кВт'),
         (G+'benzinovyy-generator-patriot-srge-6500-5-kvt/','бензиновый','5 кВт'),
         (G+'dizel-nyy-generator-8-kvt/','дизельный','8 кВт'),
         (G+'dizel-nyy-generator-16-kvt-dca-25s/','дизельный','16 кВт'),
         (G+'dizel-nyy-generator-20-kvt-dca-30s/','дизельный','20 кВт'),
         (G+'dizel-nyy-generator-30-kvt-dca-45s/','дизельный','30 кВт')],
 cols=['Модель','Топливо','Мощность','Цена и срок'],
 price_fix=[('за штуку в сутки','за сутки')],
 table_h='Модели, мощность и цены',
 table_note='Цены указаны за разный срок: сутки, смену или 6 часов. DCA 45S сдаём на 6 часов, длительность смены для DCA 25S и DCA 30S назовёт менеджер. Сравнивайте модели с одинаковым сроком.',
 guide_h='Как выбрать генератор',
 guide='<ol><li><b>Составьте список потребителей.</b> Запишите всё, что подключите к генератору: свет, звук, экраны, оборудование кухни. Отметьте, что будет работать одновременно и сколько часов.</li><li><b>Передайте список техническому специалисту.</b> Мощность по списку рассчитает специалист. Подбирать генератор «на глаз» по самой мощной колонке не стоит.</li><li><b>Выберите срок.</b> Генераторы 4, 5 и 8 кВт сдаём на сутки, DCA 25S и DCA 30S на смену, DCA 45S на 6 часов. Если событие идёт два дня, обсудите, остаётся ли генератор на месте или его нужно переставить.</li><li><b>Отметьте место на плане.</b> Укажите, где встанет генератор и как к нему подъехать. Если на второй день план меняется, покажите оба плана.</li></ol>',
 rel_h='Что ещё понадобится на выездной площадке',
 related=[('katalog/stseny/','Аренда сцен и подиумов'),('katalog/svet/','Аренда света'),('katalog/zvuk/','Аренда звука'),('katalog/shatry/','Аренда шатров'),('personal/','Персонал на мероприятие')],
 faq=[('Сколько стоит аренда генератора?','Дизельный генератор 4 кВт стоит от 10 000 ₽ за сутки, 8 кВт от 15 000 ₽ за сутки. Бензиновый PATRIOT 5 кВт стоит от 11 000 ₽ за сутки. Модели DCA сдаём на смену или на 6 часов: от 2 600 ₽, от 4 900 ₽ и от 6 500 ₽. Доставку и монтаж рассчитаем отдельно.',[(G+'dizel-nyy-generator-4-kvt/','Дизельный генератор 4 кВт')]),
      ('Какой мощности нужен генератор?','Составьте с техническим специалистом список потребителей и время их одновременной работы. Отдельно укажите свет, звук и оборудование кухни. Расчёт мощности поручите специалисту.',[]),
      ('Сколько длится смена?','Длительность смены для DCA 25S и DCA 30S уточните у менеджера при заказе. DCA 45S сдаём на 6 часов.',[(G+'dizel-nyy-generator-16-kvt-dca-25s/','DCA 25S, 16 кВт'),(G+'dizel-nyy-generator-30-kvt-dca-45s/','DCA 45S, 30 кВт')]),
      ('Сколько весит бензиновый генератор?','PATRIOT SRGE 6500 мощностью 5 кВт весит 77 кг. Размеры 0,55 × 0,69 × 0,53 м.',[(G+'benzinovyy-generator-patriot-srge-6500-5-kvt/','PATRIOT SRGE 6500')]),
      ('Где генераторы снега, пены и пузырей?','Это спецэффекты, а не источники питания. Они в разделе света вместе с дым-машинами и лазерами.',[('katalog/svet/','Аренда света')])],
 order_h='Подберём генератор')

Z='katalog/zvuk/'
KAR=dict(path='katalog/karaoke/',section='zvuk',crumb='Караоке',img='media/studio18/'+'{img}',
 title='Аренда караоке в Москве: караоке-машина и комплекты с ТВ и колонкой',
 h1='Аренда караоке',
 desc='Караоке-машина от 2 часов и комплекты с экраном 50 или 65 дюймов и колонкой 1,5 или 3 кВт. Цены и сроки аренды по каждой модели.',
 lead='Караоке для корпоратива, дня рождения или вечера дома. Караоке-машину арендуют на 2, 4 или 6 часов, комплекты с экраном и колонкой на сутки.',
 models=[(Z+'karaoke-mashina/','караоке-машина'),
         (Z+'karaoke-s-tv-50-i-kolonkoy-1-5-kvt/','ТВ 50″, колонка 1,5 кВт'),
         (Z+'karaoke-s-plazmoy-50-i-kolonkoy-1-5-kvt/','плазма 50″, колонка 1,5 кВт'),
         (Z+'karaoke-s-tv-50-dyuymov-i-kolonka-1-5-kvt/','ТВ 50″, колонка 1,5 кВт'),
         (Z+'karaoke-s-tv-65-i-kolonkoy-1-5-kvt/','ТВ 65″, колонка 1,5 кВт'),
         (Z+'karaoke-s-plazmoy-50-i-kolonkoy-3-kvt/','плазма 50″, колонка 3 кВт'),
         (Z+'karaoke-s-plazmoy-65-i-kolonkoy-1-5-kvt/','плазма 65″, колонка 1,5 кВт'),
         (Z+'karaoke-s-plazmoy-65-i-kolonkoy-3-kvt/','плазма 65″, колонка 3 кВт'),
         (Z+'karaoke-s-tv-50-dyuymov-i-kolonka-3-kvt/','ТВ 50″, колонка 3 кВт'),
         (Z+'karaoke-s-tv-65-dyuymov-i-kolonka-1-5-kvt/','ТВ 65″, колонка 1,5 кВт'),
         (Z+'karaoke-s-tv-65-dyuymov-i-kolonka-3-kvt/','ТВ 65″, колонка 3 кВт')],
 cols=['Модель','Комплект','Цена и срок'],
 price_fix=[('за штуку в сутки','за комплект в сутки')],
 table_h='Модели и цены',
 table_note='Караоке-машину сдаём на 2, 4 или 6 часов, в таблице цена за 2 часа. Комплекты с экраном сдаём на сутки. Доставку рассчитаем отдельно.',
 guide_h='Как выбрать караоке',
 guide='<ol><li><b>Экран.</b> Комплекты бывают с экраном 50 или 65 дюймов. Перед заказом представьте самое дальнее место, с которого будут петь: текст должен читаться без наклона к экрану. Если тянет наклониться, перенесите точку выступления ближе или возьмите 65 дюймов.</li><li><b>Колонка.</b> В комплектах колонка 1,5 или 3 кВт. Для большого зала уточните у менеджера, какой мощности хватит.</li><li><b>Микрофоны.</b> Уточните, сколько микрофонов входит в комплект. Если поют дуэтом, а ведущий объявляет результаты, удобнее выделить ему третий микрофон.</li><li><b>Срок.</b> Караоке-машина подойдёт на короткий вечер: 2, 4 или 6 часов. Комплект с экраном берут на сутки.</li></ol><h3>Караоке на корпоратив</h3><p>Для конкурса договоритесь об одинаковой длине номера, например куплет и припев. Соберите заявки заранее, по одной песне от гостя, и попросите ведущего объявлять следующего исполнителя.</p>',
 rel_h='Что взять вместе с караоке',
 related=[('katalog/zvuk/','Аренда звука'),('katalog/ekrany/','Аренда экранов и проекторов'),('katalog/stseny/','Аренда сцен и подиумов'),('personal/veduschiy/','Ведущий на корпоратив'),('ploshchadki/','Подбор площадки')],
 faq=[('Сколько стоит аренда караоке?','Караоке-машина стоит от 13 000 ₽ за 2 часа. Комплекты с экраном и колонкой стоят от 26 000 до 32 000 ₽ за сутки, цена зависит от экрана и мощности колонки.',[(Z+'karaoke-mashina/','Караоке-машина')]),
      ('Чем караоке-машина отличается от комплекта?','Караоке-машину сдаём на 2, 4 или 6 часов. Комплект с телевизором или плазмой и колонкой сдаём на сутки.',[]),
      ('Сколько микрофонов в комплекте?','Уточните у менеджера при заказе. Для дуэтов и ведущего удобно три микрофона.',[]),
      ('Нужен ведущий для караоке на корпоратив?','Ведущий держит очередь песен и объявляет участников. Ведущий стоит от 14 000 ₽ за услугу.',[('personal/veduschiy/','Ведущий')]),
      ('Ищете зал с караоке?','На этой странице оборудование в аренду, его привезут на вашу площадку. Если нужен зал, подберём площадку по вашим параметрам.',[('ploshchadki/','Подбор площадки')])],
 order_h='Подберём караоке')

if __name__=='__main__':
    # фото для og:image караоке: первая картинка студийной съёмки из карточки
    zv=open(f'{SITE}/katalog/zvuk/index.html').read()
    x=[x for x in re.findall(r'<article class="product".*?</article>',zv,re.S) if 'karaoke-s-plazmoy-50-i-kolonkoy-3-kvt/' in x][0]
    KAR['img']=re.search(r'src="(media/[^"]+)"',x).group(1)
    for P in (GEN,KAR):
        out=build(P); print(P['path'],len(out),len(P['title']),len(P['desc']))
