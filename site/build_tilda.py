import re,sys
src='/home/claude/repo/site/'
css=re.sub(r'/\*.*?\*/','',open(src+'css/styles.css').read(),flags=re.S)
def pre(sel):
    out=[]
    for s in sel.split(','):
        s=s.strip()
        if s in(':root','body'): out.append('#ld')
        elif s=='html': out.append('html')
        elif s=='*': out.append('#ld,#ld *')
        else: out.append('#ld '+s)
    return ','.join(out)
def walk(t):
    res='';i=0
    while True:
        j=t.find('{',i)
        if j<0: break
        sel=t[i:j].strip();d=1;k=j+1
        while d:
            d+= {'{':1,'}':-1}.get(t[k],0);k+=1
        body=t[j+1:k-1]
        res+= (sel+'{'+walk(body)+'}\n') if sel.startswith('@') else (pre(sel)+'{'+body+'}\n')
        i=k
    return res
html=open(src+'index.html').read()
font=re.search(r'<link href="https://fonts.googleapis.com/css2[^>]+>',html).group(0)
body=html.split('<body>')[1].split('<script')[0]
js=open(src+'js/main.js').read()
assert 'location' not in js+body
snip='<!-- Lead Delivery Agency: главный экран. Вставлять в блок T123 «HTML-код» -->\n'+font+'\n<style>\n'+walk(css)+'</style>\n<div id="ld">'+body+'</div>\n<script>\n'+js+'</script>\n'
for p in ['/mnt/project-files/agency-site/tilda-hero-T123.html','/mnt/project-files/agency-site/tilda-hero-T123-kod.txt']: open(p,'w').write(snip)
open('/tmp/tilda-test.html','w').write('<!DOCTYPE html><html><head><meta name=viewport content="width=device-width"><style>body{margin:0;font-family:Arial}</style></head><body>'+snip+'</body></html>')
print('ok',len(snip))
