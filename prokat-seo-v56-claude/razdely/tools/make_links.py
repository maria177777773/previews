#!/usr/bin/env python3
"""links.csv: откуда ставить ссылки на новые разделы. Источник существует в копии сайта, иначе строка отбрасывается и печатается."""
import csv,os,re,sys
SITE=os.path.expanduser('~/projects/prokat-seo-v56/v56/site'); D='https://prokat-stolitsa.ru/'
G=D+'katalog/generatory/'; K=D+'katalog/karaoke/'
R=[]
def a(src,dst,anchor,place,typ,why): R.append((src,dst,anchor,place,typ,why))
# генераторы
gen_cards=['dizel-nyy-generator-4-kvt','benzinovyy-generator-patriot-srge-6500-5-kvt','dizel-nyy-generator-8-kvt','dizel-nyy-generator-16-kvt-dca-25s','dizel-nyy-generator-20-kvt-dca-30s','dizel-nyy-generator-30-kvt-dca-45s']
a('katalog/stseny/',G,'Аренда генераторов','блок подразделов над сеткой карточек','входящая из родителя','все 6 генераторов лежат в «Сценах»')
for c in gen_cards: a(f'katalog/stseny/{c}/',G,'Все генераторы и цены','рядом с ценой, строка «Сравнить модели»','входящая из карточки','карточка модели из таблицы страницы')
a('katalog/zvuk/',G,'Генераторы для питания звука','абзац или кнопки связанных разделов','связанный раздел','звук на улице без розетки')
a('katalog/svet/',G,'Генераторы для питания света','абзац или кнопки связанных разделов','связанный раздел','свет на улице без розетки; генераторы снега, пены и пузырей остаются в «Свете»')
a('katalog/ekrany/',G,'Генератор для экрана на улице','кнопки связанных разделов','связанный раздел','экран на улице требует питания')
a('katalog/shatry/',G,'Генераторы для шатра','кнопки связанных разделов','связанный раздел','шатёр в поле без розетки')
a('katalog/kejtering/',G,'Генератор для выездной кухни','кнопки связанных разделов','связанный раздел','оборудование кухни на выезде')
for p,w in [('prazdnik-na-ulice','праздник на улице'),('koncert-festival','концерт и фестиваль'),('den-goroda-moskvy','день города'),('den-kompanii','день компании на природе'),('sportivnoe-meropriyatie','спортивное мероприятие'),('maslenitsa','Масленица на улице'),('vypusknoj','выпускной на открытой площадке'),('timbilding','тимбилдинг на природе')]:
    a(p+'/',G,'Аренда генератора','в списке оборудования повода, где упомянут генератор','повод',w)
# караоке
kar=['karaoke-mashina','karaoke-s-tv-50-i-kolonkoy-1-5-kvt','karaoke-s-tv-65-i-kolonkoy-1-5-kvt','karaoke-s-plazmoy-50-i-kolonkoy-1-5-kvt','karaoke-s-plazmoy-50-i-kolonkoy-3-kvt','karaoke-s-plazmoy-65-i-kolonkoy-1-5-kvt','karaoke-s-plazmoy-65-i-kolonkoy-3-kvt','karaoke-s-tv-50-dyuymov-i-kolonka-1-5-kvt','karaoke-s-tv-50-dyuymov-i-kolonka-3-kvt','karaoke-s-tv-65-dyuymov-i-kolonka-1-5-kvt','karaoke-s-tv-65-dyuymov-i-kolonka-3-kvt']
a('katalog/zvuk/',K,'Аренда караоке','блок подразделов над сеткой карточек','входящая из родителя','все 11 комплектов лежат в «Звуке»')
for c in kar: a(f'katalog/zvuk/{c}/',K,'Все комплекты караоке','рядом с ценой, строка «Сравнить комплекты»','входящая из карточки','карточка из таблицы страницы')
a('katalog/ekrany/',K,'Караоке с телевизором','кнопки связанных разделов','связанный раздел','ТВ 50 и 65 дюймов в комплектах')
a('katalog/pufy/',K,'Караоке для зоны отдыха','кнопки связанных разделов','связанный раздел','карточки караоке уже помечены разделом «Пуфы»')
a('katalog/mebel/',K,'Караоке для зоны отдыха','кнопки связанных разделов','связанный раздел','карточка караоке уже помечена разделом «Мебель»')
a('personal/veduschiy/',K,'Аренда караоке','абзац про программу вечера','связанный раздел','ведущий проводит караоке-блок')
a('gotovye-nabory/',K,'Караоке в наборе','в описании наборов, где есть караоке','набор','на странице наборов уже есть слово «караоке»')
for p,w in [('korporativ','корпоратив'),('novyj-god','новогодний корпоратив'),('den-rozhdeniya','день рождения'),('tatyanin-den','Татьянин день'),('8-marta','8 Марта'),('23-fevralya','23 Февраля'),('vypusknoj','выпускной')]:
    a(p+'/',K,'Аренда караоке','в списке оборудования повода','повод',w)
# перекрёстные
a('katalog/karaoke/',G,'Генератор для караоке на улице','кнопки связанных разделов','связанный раздел','колонка 3 кВт на выезде без розетки')
out=[];miss=[]
for r in R:
    f=os.path.join(SITE,r[0],'index.html')
    if r[0].startswith('katalog/karaoke') or os.path.exists(f):
        txt=open(f,encoding='utf-8').read() if os.path.exists(f) else ''
        has=('да' if re.search('генератор' if r[1]==G else 'караоке',re.sub('<[^>]+>',' ',txt),re.I) else 'нет') if txt else 'новая страница'
        r=list(r)
        if r[0]=='katalog/svet/' and r[1]==G: has='нет: в разделе только генераторы снега, пены и пузырей'
        if has=='нет' and r[4]=='повод': r[3]='в списке оборудования повода вместе с одной строкой о караоке (сейчас слова нет на странице)'
        out.append((D+r[0],)+tuple(r[1:])+(has,))
    else: miss.append(r[0])
with open(os.path.join(os.path.dirname(__file__),'..','links.csv'),'w',encoding='utf-8-sig',newline='') as fh:
    w=csv.writer(fh,delimiter=';');w.writerow(['Откуда','Куда','Анкор','Где на странице','Тип','Почему','Тема уже упомянута на странице-источнике'])
    w.writerows(out)
print('строк',len(out),'нет в копии:',miss)
