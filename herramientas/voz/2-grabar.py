import sys,os,json,hashlib,time
import numpy as np,lameenc,onnxruntime as ort
from kokoro_onnx import Kokoro
# uso: gen.py lista.json i n  ->  textos [..]; salida /tmp/w/out/{e,j}/hash.mp3
lst,i,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
so=ort.SessionOptions();so.intra_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession("/tmp/m/kokoro.onnx",so,providers=["CPUExecutionProvider"]),"/tmp/m/voices.bin")
V={"e":"af_heart","j":"am_michael"}
def h(t):return hashlib.sha1(t.encode()).hexdigest()[:10]
T=json.load(open(lst));t0=time.time();dur=0;c=0
for v in V:os.makedirs("/tmp/w/out/"+v,exist_ok=True)
for t in T[i::n]:
  for v in V:
    f=f"/tmp/w/out/{v}/{h(t)}.mp3"
    if os.path.exists(f):continue
    try:a,s=k.create(t,voice=V[v],speed=0.95 if len(t.split())>1 else 0.85,lang="en-us")
    except Exception as e:print("FALLO",v,repr(t),e,flush=True);continue
    a=np.asarray(a,dtype=np.float32);r=np.sqrt(np.mean(a[np.abs(a)>.01]**2)) if (np.abs(a)>.01).any() else 1
    a=a*(0.11/max(r,1e-4));p=np.abs(a).max();a=a*(.95/p) if p>.95 else a
    a=np.concatenate([np.zeros(int(s*.04)),a,np.zeros(int(s*.12))])
    e=lameenc.Encoder();e.set_bit_rate(40);e.set_in_sample_rate(s);e.set_channels(1);e.set_quality(2);e.silence()
    b=e.encode((a*32767).astype(np.int16).tobytes())+e.flush()
    open(f+".t","wb").write(b);os.replace(f+".t",f);dur+=len(a)/s;c+=1
    if c%50==0:print(c,round(dur),round(time.time()-t0),flush=True)
print("FIN",c,round(dur),round(time.time()-t0),flush=True)
