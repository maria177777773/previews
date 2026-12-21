import json,re,os,sys,collections,csv
from card_txt import blocks,fn_of,N
rows=[r for r in csv.reader(open(os.path.expanduser('~/projects/prokat-seo-v56/v56/claude/queue.csv'),encoding='utf-8-sig'),delimiter=';')][1:]
def sents(t): return [s.strip() for s in re.split(r'(?<=[.!?])\s+',N(t)) if len(s.strip())>25]
def key(s): return re.sub(r'[^\wа-яё ]','',s.lower().replace('ё','е'))
cnt=collections.Counter(); pages={}
PRICE=re.compile(r'в аренду в Москве от')
for r in rows:
    n=int(r[0]); h=open('live/'+fn_of(r[2])).read()
    bl=[(b,t,l) for b,t,l in blocks(h) if b.endswith('.a') or b.startswith('text')]
    pages[n]=bl
    seen=set()
    for b,t,l in bl:
        for s in sents(t):
            if PRICE.search(s): continue
            k=key(s)
            if k not in seen: seen.add(k); cnt[k]+=1
TH=int(sys.argv[1]) if len(sys.argv)>1 else 4
flag={}
for n,bl in pages.items():
    f=[]
    for b,t,l in bl:
        if l: continue
        rep=[s for s in sents(t) if not PRICE.search(s) and cnt[key(s)]>=TH]
        if rep: f.append({'id':b,'rep':[(s,cnt[key(s)]) for s in rep]})
    flag[n]=f
json.dump(flag,open('repeats.json','w'),ensure_ascii=False)
R=range(263,723)
print('страниц с повторами',sum(1 for n in R if flag[n]),'блоков',sum(len(flag[n]) for n in R))
print('топ фраз:')
for k,c in cnt.most_common(15): print(c,k[:120])
