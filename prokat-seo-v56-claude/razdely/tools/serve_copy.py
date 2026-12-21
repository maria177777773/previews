#!/usr/bin/env python3
"""Локальная копия: файлы из --out поверх --site, отсутствующее (media/, assets/) берём с боевого сайта только на чтение."""
import http.server, os, sys, urllib.request, argparse, mimetypes
ap=argparse.ArgumentParser(); ap.add_argument('--site'); ap.add_argument('--out'); ap.add_argument('--port',type=int,default=8766); a=ap.parse_args()
CACHE=os.path.expanduser('~/tmp/prokat-media-cache')
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self,*x): pass
    def do_GET(self):
        p=self.path.split('?')[0].lstrip('/')
        if p=='' or p.endswith('/'): p+='index.html'
        for root in (a.out,a.site,CACHE):
            f=os.path.join(root,p)
            if os.path.isfile(f): return self.send(open(f,'rb').read(),p)
        try:
            d=urllib.request.urlopen(urllib.request.Request('https://prokat-stolitsa.ru/'+p,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read()
            os.makedirs(os.path.dirname(os.path.join(CACHE,p)),exist_ok=True); open(os.path.join(CACHE,p),'wb').write(d)
            return self.send(d,p)
        except Exception as e:
            self.send_response(404); self.end_headers()
    def send(self,d,p):
        self.send_response(200); self.send_header('Content-Type',mimetypes.guess_type(p)[0] or 'text/html; charset=utf-8'); self.send_header('Content-Length',str(len(d))); self.end_headers(); self.wfile.write(d)
http.server.ThreadingHTTPServer(('127.0.0.1',a.port),H).serve_forever()
