import re,html,hashlib,os
KW=re.compile(r'оператор|персонал|ведущ|аниматор|инструктор|монтаж|площад|кВт|розетк|220|улиц|помещени|рост|возраст|вес[ау]? |кг|участник|человек|габарит|размер|м²|высот|ширин|длин|глубин|диаметр|сборк|установк|подключ|электрич|питани|генератор|ветер|дожд|кол-во|количеств|вместим|одновременно|мин\b|минут|час|ограничен|противопоказ|беремен|дет(и|ей|ям)|взросл|печат|фото|видео|камер|экран|принтер|интернет|wi-?fi',re.I)
JUNK=re.compile(r'cookie|персональных данных|Заказать звонок|корзин|Получить расчёт|скидк|Отзыв|Читать далее|Спасибо|ответим|перезвон|Нажимая|var |function|\{|\}|Артикул|акци|промокод|купон|Telegram|WhatsApp',re.I)
def text_lines(h):
    h=re.sub(r'<(script|style|noscript|svg)[^>]*>.*?</\1>',' ',h,flags=re.S|re.I)
    h=re.sub(r'<(br|/p|/li|/div|/h\d|/tr|/td|/dt|/dd)[^>]*>','\n',h,flags=re.I)
    t=html.unescape(re.sub(r'<[^>]+>',' ',h))
    out=[]
    for l in t.split('\n'):
        l=re.sub(r'\s+',' ',l).strip()
        if 12<=len(l)<=400: out.append(l)
    return out
STOP=re.compile(r'^(Ещё из категории|Наша площадка|Отзывы|Похожие|Также подходит|С этим (также )?заказывают|Часто задаваемые вопросы|Вы смотрели|Рекомендуем|Наши клиенты|Наши проекты|Смотрите также|Другие (товары|фотозоны|аттракционы)|Популярные|Нужна площадка)',re.I)
def main_lines(h):
    m=re.search(r'<h1|class="section-title"',h)
    if m: h=h[m.start():]
    out=[]
    for l in text_lines(h):
        if STOP.search(l) and len(out)>3: break
        out.append(l)
    return out
def facts(url,limit=45):
    f='src/'+hashlib.md5(url.encode()).hexdigest()+'.html'
    if not os.path.exists(f): return []
    seen=set(); out=[]
    for l in main_lines(open(f,errors='ignore').read()):
        if JUNK.search(l) or not KW.search(l): continue
        l=re.sub(r'[^.;]*\d[\d\s]*(₽|руб)[^.;]*','[цена убрана]',l)
        k=l.lower()
        if k in seen: continue
        seen.add(k); out.append(l)
        if len(out)>=limit: break
    return out
TAB=re.compile(r'^(Все )?(Персонал|Брендирование|Дополнительно|Оформление|Основные услуги)\b|\+\s?\d')
def has_word(url,rx):
    f='src/'+hashlib.md5(url.encode()).hexdigest()+'.html'
    if not os.path.exists(f): return False
    return any(re.search(rx,l,re.I) and not JUNK.search(l) and not TAB.search(l) for l in main_lines(open(f,errors='ignore').read()))
