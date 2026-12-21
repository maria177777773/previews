import re,json,csv,glob,os,html,sys
SITE=os.path.expanduser('~/projects/prokat-seo-v56/v56/site')
cat={}
for r in csv.DictReader(open(os.path.expanduser('~/projects/prokat-seo-v56/v56/claude/catalog.csv'),encoding='utf-8-sig'),delimiter=';'):
    for k in ('URL','Канонический URL'):
        u=r[k].replace('https://prokat-stolitsa.ru/','').strip('/')
        if u: cat[u]=r
def tx(s): return html.unescape(re.sub(r'<[^>]+>',' ',s))
ok=True
def bad(m):
    global ok; ok=False; print('FAIL',m)
titles={};h1s={}
for f in glob.glob(SITE+'/**/index.html',recursive=True):
    s=open(f,errors='ignore').read()
    t=re.search(r'<title>(.*?)</title>',s,re.S); h=re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S)
    if t: titles.setdefault(html.unescape(t.group(1)).strip(),[]).append(f)
    if h: h1s.setdefault(tx(h.group(1)).strip(),[]).append(f)
for f in sorted(glob.glob('pages/katalog/*/index.html')):
    s=open(f).read(); n=f.split('/')[2]; print('==',n)
    t=html.unescape(re.search(r'<title>(.*?)</title>',s,re.S).group(1)).strip(); h=tx(re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S).group(1)).strip()
    if t in titles: bad(f'title duplicates {titles[t]}')
    if h in h1s: bad(f'h1 duplicates {h1s[h]}')
    print(' title',len(t),t,'| h1',h)
    ld=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',s,re.S).group(1))
    types=[x['@type'] for x in ld['@graph']]; print(' ld',types)
    il=[x for x in ld['@graph'] if x['@type']=='ItemList'][0]
    ilu=[e.get('url') or e.get('item',{}).get('url') or e.get('item') for e in il['itemListElement']]
    main=s[s.find('<main'):s.find('</main>')]
    cards=re.findall(r'<article class="product[^"]*"[^>]*>.*?href="([^"]+)"',main,re.S)
    print(' cards',len(cards),'itemlist',len(ilu))
    norm=lambda u:str(u).replace('https://prokat-stolitsa.ru/','').strip('/')
    if [norm(u) for u in ilu]!=[norm(u) for u in cards]: bad('ItemList != cards')
    # links
    for u in set(re.findall(r'href="([^"#:]+)"',main)):
        p=SITE+'/'+u.strip('/')+'/index.html' if not u.endswith('.html') else SITE+'/'+u
        if not os.path.exists(p) and not os.path.exists('pages/'+u.strip('/')+'/index.html'): bad('link missing '+u)
    # prices in table vs catalog
    for u,price in re.findall(r'<td data-l="[^"]*"><a href="([^"]+)">.*?<td data-l="Цена и срок">(.*?)</td>',main,re.S):
        r=cat.get(u.strip('/'))
        if not r: bad('no catalog '+u); continue
        st=re.sub(r'\s',' ',r['Ставка']); pr=html.unescape(price).replace(' ',' ')
        nums=lambda x:re.findall(r'\d[\d ]*\d|\d',x)
        if [a.replace(' ','') for a in nums(pr)][:1]!=[a.replace(' ','') for a in nums(st)][:1]: bad(f'price {u}: {pr} vs {st}')
    vis=tx(re.sub(r'<script.*?</script>|<style.*?</style>','',s,flags=re.S))
    for pat,name in [('—','длинное тире'),('–','среднее тире'),(r'(?i)(?<!Прокат )\bпрокат[а-яё]*','прокат'),(r'Каталист(а|у|ом|е|ов)\b','Каталист'),(r'TODO|XXX|нет данных|заглушк','служебное'),('per-01','per-01')]:
        m=re.findall(pat,vis)
        if m: print(' warn',name,len(m),set(m))
print('OK' if ok else 'HAS FAILS')
