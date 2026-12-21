import json,re,html,os
W=os.path.expanduser('~/noch-28/n21-prokat-kartochki-work'); R=os.path.expanduser('~/projects/prokat-seo-v56/v56/claude/result/kartochki')
L=[json.loads(l) for l in open(W+'/edits.jsonl')]
names={}
for i in range(722):
    try: names[i+1]=json.load(open(f'{W}/packs/{i+1:03d}.json'))['name']
    except: names[i+1]=''
e=html.escape
def fld(f):
    m=re.match(r'qa(\d+)\.(q|a)',f)
    if m: return f"вопрос {m.group(1)}, {'формулировка' if m.group(2)=='q' else 'ответ'}"
    m=re.match(r'text(\d+)',f)
    if m: return f'абзац {int(m.group(1))+1} в блоке советов'
    return 'заголовок блока советов'
MAN={443:'Правки готовы, но не применял: на живой странице видимые вопросы и разметка FAQ уже не совпадают. Подробнее в разделе «Отдельно».',85:'Источник даёт размер 270 × 200 без единиц и без указания, где высота. Текст не менял: нужно уточнить размеры у партнёра.',521:'В ответе 2 упомянута 16-дюймовая модель, а карточка про MacBook Pro 13. Текст не менял: нужна точная модель от партнёра.'}
RJ={'убран персонал, а в источнике он есть':'персонал в источнике есть, его оставил','цена в новом тексте':'в новом тексте появлялась цена, оставил прежний','числа без источника':'проверка не подтвердила новые числа источником, текст оставил прежним'}
RH={'убран персонал, а в источнике он есть':'хотел убрать персонал из ответа {q}, но в источнике он есть','цена в новом тексте':'в новом ответе {q} появлялась цена, а цены в ответах не меняем','числа без источника':'новые числа для ответа {q} источник не подтвердил'}
KEY=('асхожд','уточн','Уточн','расход','роверить','не сказано','не указ','Ни в одном')
def why(s,n=0,nch=0):
    if n in MAN: return MAN[n],'a'
    s=s.replace(' Блок ЗАКРЫТО не трогал.','').replace('Блок ЗАКРЫТО не трогал.','')
    s=re.sub(r'\s*\|?\s*Пропущено:.*$','',s)
    m=re.search(r'\s*\|?\s*(?:часть правок отклонена|правки отклонены) проверкой: (.*)$',s)
    rej=m.group(1) if m else ''; main=s[:m.start()].strip() if m else s.strip()
    parts=[]
    for x in rej.split('; '):
        mm=re.match(r'qa(\d+)\.[qa]: ([^:]+)',x)
        if mm:
            r=mm.group(2).strip(); parts.append(next((v for k,v in RH.items() if r.startswith(k)),r).format(q=mm.group(1)))
    grp='a'
    if rej and nch==0:
        keep=[x for x in re.split(r'(?<=[.!?])\s+',main) if any(k in x for k in KEY) and 'брал' not in x]
        out=' '.join(keep); grp='a' if keep else 'b'
        out=(out+' ' if out else '')+'Текст не менял: '+'; '.join(parts)+'.'
    else:
        out=main
        if parts: out+=' Одну правку не применил: '+'; '.join(parts)+'.'
    s=out
    s=re.sub(r'qa(\d+)\.a',lambda m:f'ответ {m.group(1)}',s); s=re.sub(r'qa(\d+)\.q',lambda m:f'вопрос {m.group(1)}',s)
    s=re.sub(r'\bqa(\d+)',lambda m:f'вопрос {m.group(1)}',s); s=s.replace('Тексты вопрос','Тексты')
    s=s.replace(', она лежит в skipped_changes','').replace(', лежит в skipped_changes','').replace(' «ДxШ: xxxyy м.»','').replace('стоит заглушка, реального размера нет','размер не заполнен').replace('заглушка','незаполненное поле').replace(' (skipped_changes)','').replace('skipped_changes','отдельно').replace('спека проекта','данные проекта').replace('спеке','данных проекта').replace('спека','данные проекта')
    s=re.sub(r'(^|[.!?]\s+)([а-яё])',lambda m:m.group(1)+m.group(2).upper(),s)
    return s.replace('—',',').replace('–','-').replace(' / ','. ').replace(' | ',' '),grp
def src(s):
    m=re.search(r'https?://[^\s;]+',s)
    if m: return f'источник: <a href="{e(m.group(0))}">{e(re.sub(r"https?://(www\.)?","",m.group(0)).split("/")[0])}</a>'
    if 'нет в источнике' in s or 'убрал' in s: return 'убрано: ни на странице, ни в источниках модели этого нет'
    return 'по характеристикам самой страницы'
EX=[1,560,537,586,650,213,353,412,275,547,552,602,624,248,696]
ex=''
for n in EX:
    d=L[n-1]
    for c in d['changes'][:1]:
        ex+=f'''<article class="ex"><h3>№{n} · <a href="{e(d["url"])}">{e(names[n])}</a></h3><p class="meta">{fld(c["field"])} · {src(c["source"])}</p>
<div class="ba"><div class="b"><span>Было</span>{e(c["before"])}</div><div class="a"><span>Стало</span>{e(c["after"])}</div></div></article>'''
ua='';ub='';ca=cb=0
for i,d in enumerate(L):
    if d['status']!='нужно уточнить': continue
    n=i+1; w,g=why(d.get("notes",""),n,len(d["changes"]))
    row=f'<tr><td>№{n}</td><td><a href="{e(d["url"])}">{e(names[n] or d["url"])}</a><div class="why">{e(w)}</div></td></tr>'
    if g=='a': ua+=row; ca+=1
    else: ub+=row; cb+=1
page=f'''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Карточки проката: факты и повторы</title><style>
body{{margin:0;font:17px/1.55 -apple-system,Roboto,Arial,sans-serif;color:#111;background:#fff}}main{{max-width:960px;margin:0 auto;padding:32px 20px 80px}}
h1{{font-size:34px;line-height:1.2;margin:0 0 12px}}h2{{font-size:26px;margin:56px 0 16px}}h3{{font-size:19px;margin:0 0 4px}}a{{color:#08924a}}
.lead{{font-size:19px}}.kpi{{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:24px 0}}.kpi div{{border:1px solid #ddd;border-radius:12px;padding:16px}}.kpi b{{display:block;font-size:32px;color:#0aba59}}
table{{width:100%;border-collapse:collapse}}td{{border-top:1px solid #e5e5e5;padding:12px 8px;vertical-align:top}}td:first-child{{white-space:nowrap;color:#555;width:60px}}.why{{font-size:15px;color:#444;margin-top:4px}}
.ex{{border:1px solid #e5e5e5;border-radius:12px;padding:18px;margin:0 0 16px}}.meta{{font-size:14px;color:#555;margin:0 0 12px}}.ba{{display:grid;grid-template-columns:1fr 1fr;gap:12px}}.ba div{{padding:12px;border-radius:8px;font-size:16px}}.b{{background:#f6f6f6}}.a{{background:#eafaf1}}.ba span{{display:block;font-weight:700;font-size:13px;text-transform:uppercase;margin-bottom:4px}}
@media(max-width:640px){{.ba{{grid-template-columns:1fr}}h1{{font-size:28px}}}}
</style></head><body><main>
<h1>Карточки проката: проверка фактов и повторов</h1>
<p class="lead">Проверил все 722 карточки prokat-stolitsa.ru. Тексты сверены с источниками по точной модели. На сайт ничего не выложено: правки лежат готовым файлом.</p>
<div class="kpi"><div><b>722</b>карточки проверены</div><div><b>347</b>карточек с правками</div><div><b>461</b>исправленный текст</div><div><b>63</b>нужно уточнить или проверить</div></div>
<h2>Что исправлено</h2>
<p>321 правка: добавлен факт из источника по точной модели: размеры, мощность, вместимость, состав комплекта, ограничения.<br>117 правок: убрано то, чего у модели нет: оператор, ведущий, монтажники, логотип, лишние предметы.<br>23 правки по характеристикам самой страницы: пересчёт, грамматика.</p>
<p>Цены, фото, схемы, адреса страниц и характеристики не менялись. Фраза «в аренду в Москве от … ₽» сохранена дословно.</p>
<h2>Было и стало: 15 примеров</h2>{ex}
<h2>Нужно уточнить у партнёра: {ca}</h2>
<p>Страница и источники расходятся по размеру, мощности или типу. Спорные цифры не трогал. Решит менеджер проката, сверив с партнёром.</p>
<table>{ua}</table>
<h2>Предлагал правку, но не применил: {cb}</h2>
<p>Проверка остановила правку, текст на странице остался прежним. Партнёр не нужен, достаточно перечитать.</p>
<table>{ub}</table>
<h2>Отдельно</h2><p>№443 «Командный плот»: на живой странице видимые вопросы и разметка FAQ уже не совпадают. Правку не применял, разметку стоит поправить отдельно.</p>
</main></body></html>'''
open(R+'/index.html','w').write(page)
print(len(page))
