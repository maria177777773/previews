"""Применяет edits.jsonl к копии живых страниц. Каждое изменение: field, before, after.
Поля: qa{k}.q / qa{k}.a (k — номер в FAQPage с 1), text{j} (обычный абзац guide15, j — позиция <p> с 0), guide.h2 (заголовок guide15, если он не вопрос из FAQPage).
before сверяется с текстом узла; не совпало и after тоже нет = конфликт."""
import re,html,json,sys,os,shutil
from ext_live import parse
N=lambda s: re.sub(r'[\s  ]+',' ',s or '').strip()
U=lambda s: html.unescape(s)
E=lambda s: html.escape(s,quote=True)
def sec(h,pat):
    m=re.search(pat,h,re.S); return (m.start(1),m.end(1)) if m else None
def guide_nodes(h):
    """список узлов guide15: ('h2',start,end) и ('p',start,end,is_more)"""
    s=sec(h,r'<section class="guide15"[^>]*>(.*?)</section>')
    if not s: return []
    out=[]; g=h[s[0]:s[1]]
    m=re.search(r'<h2>(.*?)</h2>',g); out.append(('h2',s[0]+m.start(1),s[0]+m.end(1)))
    for m in re.finditer(r'<p((?:\s[^>]*)?)>(.*?)</p>',g,re.S):
        out.append(('p',s[0]+m.start(2),s[0]+m.end(2),'data-more39' in m.group(1)))
    return out
def faq_nodes(h):
    s=sec(h,r'<section class="block questions15"[^>]*>(.*?)</section>'); g=h[s[0]:s[1]]; out=[]
    for d in re.finditer(r'<details>(.*?)</details>',g,re.S):
        b=s[0]+d.start(1); dd=d.group(1)
        q=re.search(r'<summary><span>(.*?)</span>',dd); a=re.search(r'<div class="answerBody"><p>(.*?)</p>',dd,re.S)
        out.append(((b+q.start(1),b+q.end(1)),(b+a.start(1),b+a.end(1)) if a else None))
    return out
def schema_map(h):
    """k(1..) -> (q_span,a_span) в видимой части; учитывает, входит ли guide в FAQPage"""
    L=parse(h); G=[]; gn=guide_nodes(h)
    if L['guide']:
        ps=L['guide']['p']; G.append((N(L['guide']['h2']),N(ps[0].get('p'))))
        G+=[(N(x['q']),N(x['a'])) for x in ps[1:] if 'q' in x]
    fp=[(N(x['q']),N(x['a'])) for x in L['faqpage']]; F=[(N(x['q']),N(x['a'])) for x in L['faq']]
    vis=[]
    if G and fp==G+F:
        h2=gn[0]; ps=[n for n in gn[1:]]
        vis.append(((h2[1],h2[2]),(ps[0][1],ps[0][2]),'plain'))
        for n in ps[1:]:
            if n[3]: vis.append(((n[1],n[2]),(n[1],n[2]),'more'))
        inschema_guide=True
    elif fp==F: inschema_guide=False
    else: return None,None
    for q,a in faq_nodes(h): vis.append((q,a,'faq'))
    return vis,inschema_guide
def more_split(inner):
    m=re.match(r'<strong>(.*?)</strong>(\s*)(.*)$',inner,re.S); return m
def get_text(h,node,part):
    qs,as_,kind=node
    if kind=='more':
        m=more_split(h[qs[0]:qs[1]]); return U(m.group(1) if part=='q' else m.group(3))
    sp=qs if part=='q' else as_
    return U(h[sp[0]:sp[1]])
def set_text(h,node,part,new):
    qs,as_,kind=node
    if kind=='more':
        inner=h[qs[0]:qs[1]]; m=more_split(inner)
        ni=f'<strong>{E(new)}</strong>{m.group(2)}{m.group(3)}' if part=='q' else f'<strong>{m.group(1)}</strong>{m.group(2)}{E(new)}'
        return h[:qs[0]]+ni+h[qs[1]:]
    sp=qs if part=='q' else as_
    return h[:sp[0]]+E(new)+h[sp[1]:]
def ld_replace(h,k,part,before,after):
    m=re.search(r'"@type":"FAQPage".*?"mainEntity":\[',h); st=m.end()
    qs=[x.start() for x in re.finditer(r'\{"@type":"Question"',h[st:])]
    a=st+qs[k-1]; b=st+qs[k] if k<len(qs) else h.find(']}',a)
    seg=h[a:b]; key='"name":' if part=='q' else '"text":'
    sp=lambda s: re.sub('[\u00a0\u202f]',' ',s)
    for bb,aa in ((before,after),(sp(before),sp(after))):
        jb=key+json.dumps(bb,ensure_ascii=False); ja=key+json.dumps(aa,ensure_ascii=False)
        if seg.count(jb)==1: return h[:a]+seg.replace(jb,ja)+h[b:],'ok'
        if seg.count(ja)==1: return h,'already'
    return h,'conflict'
def apply_page(h,changes):
    log=[]
    for ch in changes:
        f,bef,aft=ch['field'],ch['before'],ch['after']
        m=re.fullmatch(r'qa(\d+)\.([qa])',f)
        if m:
            k=int(m.group(1)); part=m.group(2); vis,_=schema_map(h)
            if vis is None or k>len(vis) or (part=='a' and vis[k-1][1] is None): log.append((f,'conflict','нет узла')); continue
            cur=get_text(h,vis[k-1],part)
            if cur==bef:
                _,st=ld_replace(h,k,part,bef,aft)
                if st!='ok': log.append((f,'conflict','FAQPage не совпал')); continue
                h,_=ld_replace(set_text(h,vis[k-1],part,aft),k,part,bef,aft); log.append((f,'ok',''))
            elif cur==aft:
                h2,st=ld_replace(h,k,part,bef,aft)
                if st=='ok': h=h2
                log.append((f,'already','' if st!='conflict' else 'FAQPage без after'))
            else: log.append((f,'conflict','before не совпал'))
            continue
        gn=guide_nodes(h); m=re.fullmatch(r'text(\d+)',f)
        node=None
        if f=='guide.h2' and gn: node=(gn[0][1],gn[0][2])
        elif m and gn and int(m.group(1))+1<len(gn) and not gn[int(m.group(1))+1][3]: node=(gn[int(m.group(1))+1][1],gn[int(m.group(1))+1][2])
        if not node: log.append((f,'conflict','нет узла')); continue
        cur=U(h[node[0]:node[1]])
        if cur==bef: h=h[:node[0]]+E(aft)+h[node[1]:]; log.append((f,'ok',''))
        elif cur==aft: log.append((f,'already',''))
        else: log.append((f,'conflict','before не совпал'))
    return h,log
def strip_blocks(h):
    h=re.sub(r'<section class="guide15".*?</section>','',h,flags=re.S)
    h=re.sub(r'<section class="block questions15".*?</section>','',h,flags=re.S)
    return re.sub(r'"@type":"FAQPage".*?"mainEntity":\[.*?\]\}','',h,flags=re.S)
if __name__=='__main__':
    edits,src,dst,logf=sys.argv[1:5]
    os.makedirs(dst,exist_ok=True); out=open(logf,'w')
    for line in open(edits):
        e=json.loads(line)
        if not e['changes']: continue
        fn=e['url'].split('prokat-stolitsa.ru/')[1].strip('/').replace('/','__')+'.html'
        base=os.path.join(dst,fn) if os.path.exists(os.path.join(dst,fn)) else os.path.join(src,fn)
        h0=open(base).read(); h,log=apply_page(h0,e['changes'])
        # проверки
        errs=[]
        for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
            try: json.loads(s)
            except Exception as ex: errs.append('JSON-LD: '+str(ex))
        if strip_blocks(h)!=strip_blocks(open(os.path.join(src,fn)).read()): errs.append('изменения вне блоков')
        vis,_=schema_map(h)
        if vis is None: errs.append('видимые вопросы и FAQPage разошлись')
        if errs: log.append(('page','error','; '.join(errs)))
        else: open(os.path.join(dst,fn),'w').write(h)
        for f,st,why in log: out.write(json.dumps({'url':e['url'],'field':f,'status':st,'why':why},ensure_ascii=False)+'\n')
