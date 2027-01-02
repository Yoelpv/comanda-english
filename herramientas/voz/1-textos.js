const {chromium}=require('playwright');const http=require('http'),fs=require('fs');
(async()=>{const root='/home/user/comanda-english';const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';fs.readFile(root+p,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':'text/html'});r.end(d)})}).listen(8093);
const b=await chromium.launch();const out=new Set(),tok=new Set();
for(const gen of ['m','f']){const c=await b.newContext();const pg=await c.newPage();await pg.addInitScript(g=>localStorage.setItem('comanda.v1',JSON.stringify({cards:{},meta:{name:'T',gen:g,zero:0}})),gen);await pg.goto('http://localhost:8093/');
const r=await pg.evaluate(()=>{const S=new Set(),T=new Set();const add=x=>{if(x)S.add(String(x).trim())};const all=()=>{CARDS.forEach(c=>{add(c.en);add(c.q)});CLASSES.forEach((c,k)=>{const s=sceneFor(k);s&&s.L.forEach(l=>add(l[1]))});SCENES.concat(SERIE).forEach(s=>s.L.forEach(l=>{if(l[0]!=='N')add(l[1])}))};
all();const base=new Set(S);
/* tocar una palabra suelta */
[...S].forEach(t=>t.split(/\s+/).forEach(w=>{const q=w.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g,'');if(q)T.add(q.toLowerCase())}));
for(let j=0;j<PJOB.length;j++){M.pf={job:j,ctry:1,city:'',yrs:5};buildCards();all()}for(let j=0;j<PCTRY.length;j++){M.pf={job:0,ctry:j,city:'',yrs:5};buildCards();all()}for(let y=1;y<=20;y++){M.pf={job:0,ctry:1,city:'',yrs:y};buildCards();all()}
const city=['Barcelona','Valencia','Seville','Sevilla','Málaga','Bilbao','Zaragoza','Alicante','Palma','Murcia'];
WGL.forEach(w=>{add(w.en);add(w.x)});GRAM.forEach(g=>g.q.forEach(q=>add(grFull(q))));TV.forEach(t=>t.x.forEach(x=>add(x[0])));VOC.forEach(v=>v[1].forEach(x=>add(x[0])));
TENSES.forEach(t=>t[4].forEach(x=>add(x[0])));add("Hi, I'm Emma. Ready when you are.");add("Hey, I'm Jake. Ready when you are.");
try{SND&&0}catch(e){}
return{s:[...S],t:[...T]}});r.s.forEach(x=>out.add(x));r.t.forEach(x=>tok.add(x));await c.close()}
fs.writeFileSync('todo.json',JSON.stringify([...out]));fs.writeFileSync('tok.json',JSON.stringify([...tok].filter(x=>!out.has(x))));console.log(out.size,tok.size);await b.close();s.close()})()
