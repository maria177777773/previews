"""validate.py out.jsonl a b accepted.jsonl rejected.jsonl — проверка ответа агента по партии a..b"""
import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from card_txt import blocks,fn_of,N
from src_facts import facts,has_word
STAFF=re.compile(r'оператор|инструктор|ведущ|аниматор|персонал',re.I)
PRICE=re.compile(r'[^.!?]*в аренду в Москве от [\d\s  ]+₽ за [^.!?]+\.?')
NUM=lambda s: set(re.findall(r'\d+(?:[.,]\d+)?',N(s).replace(' 000','000').replace(' ','')))
STAMP=re.compile(r'незабываем|уникальн|идеальн|широкий выбор|высок\w* качеств|профессионал\w* подход|в кратчайшие|по доступн|яркие эмоци|станет отличн|настоящ\w* украшени',re.I)
def src_text(p):
    t=' '.join(N(json.dumps(s,ensure_ascii=False))+' '+' '.join(facts(s['url'])) for s in p.get('sources') or [])
    t+=' '+N(json.dumps(p['live'].get('facts'),ensure_ascii=False))+' '+N(json.dumps(p.get('catalog'),ensure_ascii=False))+' '+N(json.dumps(p.get('spec'),ensure_ascii=False))
    return t
def check(rec,p):
    errs=[]; h=open('live/'+fn_of(p['url'])).read(); B={b:(t,l) for b,t,l in blocks(h)}
    if rec.get('status') not in ('исправить','оставить','нужно уточнить'): errs.append('status')
    ch=rec.get('changes') or []
    if rec.get('status')=='оставить' and ch: errs.append('changes при статусе не «исправить»')
    if rec.get('status')=='исправить' and not ch: errs.append('нет changes')
    seen=set(); good=[]; pagetxt=' '.join(N(t) for t,_ in B.values()); st=src_text(p)
    for c in ch:
        f=c.get('field'); e=[]
        if f not in B: errs.append(f'{f}: нет такого блока'); continue
        if f in seen: errs.append(f'{f}: дубль поля'); continue
        seen.add(f); raw,lock=B[f]
        if lock: errs.append(f'{f}: закрытый блок'); continue
        if N(c.get('before'))!=N(raw): errs.append(f'{f}: before не совпал'); continue
        a=N(c.get('after'))
        if not a or a==N(raw): e.append('after пуст или равен before')
        if re.search('[—–]',a): e.append('длинное тире')
        if re.search(r'Каталист(а|у|ом|е|ов)\b',a): e.append('склонение Каталист')
        if STAMP.search(a) and not STAMP.search(N(raw)): e.append('штамп: '+STAMP.search(a).group(0))
        if f.endswith('.q') or f=='guide.h2':
            if f.endswith('.q') and not a.endswith('?'): e.append('вопрос без «?»')
        pm=PRICE.search(raw)
        if pm:
            ph=N(pm.group(0)).strip()
            if ph not in a: e.append('потеряна фраза с ценой')
            else: a=a.replace(ph,pm.group(0).strip())
            rest=a.replace(pm.group(0).strip(),'')
        else: rest=a
        if re.search(r'₽|руб',rest): e.append('цена в новом тексте')
        new_nums=NUM(rest)-NUM(raw)-NUM(st)
        if new_nums: e.append('числа без источника: '+','.join(sorted(new_nums)))
        if not c.get('source'): e.append('нет source')
        if STAFF.search(raw) and not STAFF.search(a) and any(has_word(s['url'],STAFF.pattern) for s in p.get('sources') or []): e.append('убран персонал, а в источнике он есть')
        if re.search(r'\d[.,]?\d*\s?[xхXХ]\s?\d',re.sub(r'«[^»]*»','',rest)) and not re.search(r'\d[.,]?\d*\s?[xхXХ]\s?\d',raw): e.append('размер через x: пиши «3 × 3 м»')
        others=[N(t) for b,(t,_) in B.items() if b!=f]
        if a in others: e.append('повтор другого блока')
        if e: errs.append(f'{f}: '+'; '.join(e)); continue
        # before — сырой текст страницы, after — с сохранёнными неразрывными пробелами фразы цены
        good.append({'field':f,'before':raw,'after':a if pm else N(c['after']),'source':c['source']})
    return errs,good
if __name__=='__main__':
    out,a,b,acc,rej=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5]
    packs={json.load(open(f'packs/{n:03d}.json'))['url']:json.load(open(f'packs/{n:03d}.json')) for n in range(a,b+1)}
    recs={}
    for line in open(out):
        if line.strip(): r=json.loads(line); recs[r['url']]=r
    A=open(acc,'a'); R=open(rej,'a'); n_ok=n_bad=0
    for url,p in packs.items():
        r=recs.get(url)
        if not r: R.write(json.dumps({'n':p['n'],'url':url,'errs':['нет записи']},ensure_ascii=False)+'\n'); n_bad+=1; continue
        errs,good=check(r,p)
        rec={'n':p['n'],'url':url,'status':r['status'],'changes':good,'notes':r.get('notes','')}
        if r['status']=='исправить' and not good: rec['status']='нужно уточнить'; rec['notes']=(rec['notes']+' | правки отклонены проверкой: '+'; '.join(errs)).strip(' |')
        A.write(json.dumps(rec,ensure_ascii=False)+'\n')
        if errs: R.write(json.dumps({'n':p['n'],'url':url,'errs':errs},ensure_ascii=False)+'\n'); n_bad+=1
        else: n_ok+=1
    print('чистых',n_ok,'с отказами',n_bad,'записей',len(recs))
