#!/usr/bin/env python3
"""Применяет sections.csv к КОПИИ сайта и кладёт новые страницы.
python3 apply.py --site <копия> --out <папка вывода> [--dry]
Меняет: <title>, meta description, og:title, og:description, name/description в JSON-LD (где совпадают со старыми), H1.
ItemList.name со словом «напрокат» приводит к новому H1. Пишет только изменённые файлы. Sitemap, меню, формы не трогает."""
import argparse,csv,html,json,os,re,shutil,sys
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE); D='https://prokat-stolitsa.ru/'
ap=argparse.ArgumentParser();ap.add_argument('--site',required=True);ap.add_argument('--out',required=True);ap.add_argument('--dry',action='store_true');A=ap.parse_args()
SUF=' | Прокат Столица'
def jesc(s): return json.dumps(s,ensure_ascii=False)[1:-1]
rows=list(csv.DictReader(open(os.path.join(ROOT,'sections.csv'),encoding='utf-8-sig'),delimiter=';'))
changed=0;report=[]
for r in rows:
    rel=r['URL'].replace(D,'')+'index.html'; src=os.path.join(A.site,rel)
    s0=s=open(src,encoding='utf-8').read()
    ot=html.unescape(re.search(r'<title>(.*?)</title>',s,re.S).group(1)); ot_core=ot[:-len(SUF)] if ot.endswith(SUF) else ot
    nt=r['Title новый']; nt_full=nt if nt.endswith(SUF) else nt+SUF
    od=html.unescape(re.search(r'<meta name="description" content="([^"]*)"',s).group(1)); nd=r['Description новый']
    oh=r['H1 сейчас']; nh=r['H1 новый']; n=0
    s,k=re.subn(r'<title>.*?</title>',f'<title>{html.escape(nt_full,False)}</title>',s,1,flags=re.S);n+=k
    for pat,val in [(r'(<meta name="description" content=")[^"]*(")',nd),(r'(<meta property="og:description" content=")[^"]*(")',nd),(r'(<meta property="og:title" content=")[^"]*(")',nt)]:
        s,k=re.subn(pat,lambda m:m.group(1)+html.escape(val)+m.group(2),s,1);n+=k
    def fixld(m):
        t=m.group(0)
        for o,v in [(ot_core,nt),(ot,nt),(od,nd)]:
            if o and o!=v: t=t.replace('"'+jesc(o)+'"','"'+jesc(v)+'"')
        if 'напрокат' in oh: t=t.replace('"name":"'+jesc(oh)+'"','"name":"'+jesc(nh)+'"')
        return t
    s=re.sub(r'<script type="application/ld\+json">.*?</script>',fixld,s,flags=re.S)
    if oh!=nh:
        s,k=re.subn(r'(<h1[^>]*>)'+re.escape(html.escape(oh,False))+r'(</h1>)',lambda m:m.group(1)+html.escape(nh,False)+m.group(2),s,1)
        if not k: print('!! H1 не найден',rel,oh,file=sys.stderr)
    # json-ld валиден
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s,re.S): json.loads(b)
    if s!=s0:
        changed+=1;report.append(rel)
        if not A.dry:
            dst=os.path.join(A.out,rel);os.makedirs(os.path.dirname(dst),exist_ok=True);open(dst,'w',encoding='utf-8').write(s)
for p in ['katalog/generatory/index.html','katalog/karaoke/index.html']:
    report.append(p+' (новая)')
    if not A.dry:
        dst=os.path.join(A.out,p);os.makedirs(os.path.dirname(dst),exist_ok=True);shutil.copy(os.path.join(ROOT,'pages',p),dst)
print(f'разделов изменено {changed} из {len(rows)}');print('\n'.join(report))
