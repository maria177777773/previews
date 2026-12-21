import re,html,json,sys
def t(s): return html.unescape(re.sub(r'<[^>]+>','',s)).strip()
def parse(h):
    r={}
    m=re.search(r'<dl class="facts17">(.*?)</dl>',h,re.S)
    r['facts']=[[t(a),t(b)] for a,b in re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>',m.group(1))] if m else None
    m=re.search(r'<section class="guide15"[^>]*>(.*?)</section>',h,re.S)
    if m:
        g=m.group(1); h2=re.search(r'<h2>(.*?)</h2>',g)
        ps=[]
        for attrs,inner in re.findall(r'<p((?:\s[^>]*)?)>(.*?)</p>',g,re.S):
            if 'data-more39' in attrs:
                mm=re.match(r'<strong>(.*?)</strong>\s*(.*)',inner,re.S)
                ps.append({'q':t(mm.group(1)),'a':t(mm.group(2))} if mm else {'p':t(inner)})
            else: ps.append({'p':t(inner)})
        r['guide']={'h2':t(h2.group(1)) if h2 else None,'p':ps}
    else: r['guide']=None
    m=re.search(r'<section class="block questions15"[^>]*>(.*?)</section>',h,re.S)
    r['faq']=[{'q':t(q),'a':t(a)} for q,a in re.findall(r'<summary><span>(.*?)</span>.*?<div class="answerBody"><p>(.*?)</p>',m.group(1),re.S)]
    for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        j=json.loads(s)
        for n in j.get('@graph',[j]):
            if n.get('@type')=='FAQPage':
                r['faqpage']=[{'q':x['name'],'a':x['acceptedAnswer']['text']} for x in n['mainEntity']]
    r['h1']=t(re.search(r'<h1>(.*?)</h1>',h,re.S).group(1))
    return r
if __name__=='__main__':
    print(json.dumps(parse(open(sys.argv[1]).read()),ensure_ascii=False,indent=1))
