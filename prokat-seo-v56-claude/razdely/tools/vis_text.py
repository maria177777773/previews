import re,html,sys
s=open(sys.argv[1]).read()
m=s[s.find('<main'):s.find('id="order"')]
m=re.sub(r'<script.*?</script>|<style.*?</style>|<article.*?</article>','',m,flags=re.S)
m=re.sub(r'</(p|li|h\d|summary|tr|div|td)>','\n',m)
t=html.unescape(re.sub(r'<[^>]+>',' ',m))
print('\n'.join(re.sub(r'[ \t]+',' ',l).strip() for l in t.split('\n') if l.strip()))
