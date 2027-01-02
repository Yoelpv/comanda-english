import json,os,shutil,hashlib,sys
R='/home/user/comanda-english/audio/v/'
M32=0xffffffff
def imul(a,b):return (a*b)&M32
def vhash(s):
    u=s.encode('utf-16-le');a,b=0xdeadbeef,0x41c6ce57
    for i in range(0,len(u),2):
        c=u[i]|u[i+1]<<8;a=imul(a^c,2654435761);b=imul(b^c,1597334677)
    a=imul(a^(a>>16),2246822507)^imul(b^(b>>13),3266489909);b=imul(b^(b>>16),2246822507)^imul(a^(a>>13),3266489909)
    n=4294967296*(2097151&b)+a;o=''
    while n:n,r=divmod(n,36);o='0123456789abcdefghijklmnopqrstuvwxyz'[r]+o
    return o or '0'
if __name__=='__main__':
    T=json.load(open('/tmp/w/todo.json'))+json.load(open('/tmp/w/tok.json'));L={};miss=0;tot=0
    shutil.rmtree(R,ignore_errors=True)
    for v in 'ej':os.makedirs(R+v)
    for t in T:
        h=hashlib.sha1(t.encode()).hexdigest()[:10];f=[f'/tmp/w/out/{v}/{h}.mp3' for v in 'ej']
        if not all(map(os.path.exists,f)):miss+=1;continue
        k=vhash(t)
        if k in L and L[k]!=t:sys.exit('choque '+t)
        L[k]=t
        for v,p in zip('ej',f):shutil.copyfile(p,R+v+'/'+k+'.mp3');tot+=os.path.getsize(p)
    open(R+'lista.txt','w').write(' '.join(sorted(L)));open(R+'LICENCIA.txt','w').write('Voces generadas con Kokoro-82M v1.0 (hexgrad), licencia Apache 2.0.\nEmma: af_heart (carpeta e). Jake: am_michael (carpeta j). Son voces sintéticas: ninguna es la grabación de una persona concreta.\nLos textos son de esta app.\n')
    print('ok',len(L),'faltan',miss,'MB',tot/1e6)
