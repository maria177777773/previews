import csv,re,html,os,sys
sys.path.insert(0,os.path.dirname(__file__)); from sections_data import S
SITE=os.path.expanduser('~/projects/prokat-seo-v56/v56/site')
OUT=os.path.join(os.path.dirname(__file__),'..','sections.csv')
def cur(u):
    s=open(SITE+u+'index.html',encoding='utf-8').read()
    g=lambda r:html.unescape(re.search(r,s,re.S).group(1)) if re.search(r,s,re.S) else ''
    return g(r'<title>(.*?)</title>'),g(r'<h1[^>]*>(.*?)</h1>'),g(r'<meta name="description" content="([^"]*)"')
with open(OUT,'w',newline='',encoding='utf-8-sig') as f:
    w=csv.writer(f,delimiter=';')
    w.writerow(['URL','Основной запрос','Частота в месяц (Вордстат, Москва 213, 21.12.2026)','Хвосты и оговорки','Title сейчас','Title новый','Длина title','H1 сейчас','H1 новый','Description сейчас','Description новый','Длина description','Цена в title: обоснование'])
    for u,q,fr,note,t,h,d,pr in S:
        ct,ch,cd=cur(u)
        w.writerow(['https://prokat-stolitsa.ru'+u,q,fr,note,ct,t,len(t),ch,h,cd,d,len(d),pr])
print('ok',len(S))
