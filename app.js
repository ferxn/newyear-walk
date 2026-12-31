{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),bg=document.createElement('canvas'),b=bg.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,db=DB_URL.trim().replace(/\/+$/,'');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('ny70-'+k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('ny70-'+k,JSON.stringify(v))}catch{}};
const R=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const FIRE=['#ffd166','#ff6b6b','#7fd6c8','#fff3d1','#ff9ecb'];
let W=0,H=0,S=3,Y=0,G=0,vw=0,vh=0,wide=false,stars=[],rockets=[],sparks=[],next=1,walkers=[],talk=null,talkAt=0;

/* ---------- ฉาก ---------- */
function prang(cx,base,h,w,far){for(let y=0;y<h;y++){const t=y/h;let q=t<.12?1:t<.55?1+(t-.12)*w*.42:t<.72?w*.3:t<.86?w*.42:w*.56;if(t>.12&&y%5==0)q+=1;q=Math.round(q);const yy=base-h+y;
  R(b,cx-q,yy,q*2+1,1,far?'#a8566b':y%5==0?'#fff0b8':'#f2b45c');R(b,cx+Math.ceil(q*.25),yy,q-Math.ceil(q*.25)+1,1,far?'#7d3d5f':y%5==0?'#d98a4a':'#b65f45');
  if(!far&&t>.3&&y%5==2)for(let x=-q+2;x<q;x+=4)R(b,cx+x,yy,1,2,x<0?'#d98a4a':'#7d3d4d')}}
function size(){
  const w=innerWidth,h=innerHeight;if(w<40||h<40||(w==vw&&h==vh))return;
  if(w==vw&&/INPUT|TEXTAREA/.test(document.activeElement?.tagName)&&h<vh)return; // คีย์บอร์ดเด้งขึ้น ไม่ต้องจัดฉากใหม่
  const oldW=W;vw=w;vh=h;wide=w/h>=1.15;S=Math.min(4,Math.max(2,Math.round(Math.min(w/130,h/170))));
  W=cv.width=bg.width=Math.ceil(w/S);H=cv.height=bg.height=Math.ceil(h/S);cv.style.width=W*S+'px';cv.style.height=H*S+'px';
  Y=Math.round(H*.66);G=Math.round(H*.77);rockets=[];sparks=[];
  const sky=['#0b2036','#10304a','#17455c','#2b5f6d','#6d6b78','#b8706f','#ef8f68'],D=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let y=0;y<Y;y++){const p=y/Y*6,i=Math.floor(p),f=p-i;for(let x=0;x<W;x++){b.fillStyle=sky[Math.min(6,i+(f>D[(y%4)*4+x%4]/32+.25?1:0))];b.fillRect(x,y,1,1)}}
  stars=Array.from({length:W*H/500|0},(_,i)=>[Math.random()*W|0,Math.random()*Y*.6|0,i]);
  for(let x=0,i=0;x<W;i++){const bw=8+(i*7)%9,bh=Y*(.08+((i*37)%11)/80);R(b,x,Y-bh,bw,bh,'#8a4a66');R(b,x+bw-3,Y-bh,3,bh,'#6e3a5c');for(let k=3;k<bh-3;k+=4)for(let j=2;j<bw-3;j+=3)if((i*5+k*3+j)%4)R(b,x+j,Y-bh+k,1,2,'#ffc27a');x+=bw+1}
  const c=wide?W*.8|0:W>>1,h1=Math.round(wide?Math.min(Y*.75,W*.26):Math.min(Y*.55,W*.62));
  prang(c-h1*.62,Y-3,h1*.5,h1*.17,1);prang(c+h1*.62,Y-3,h1*.5,h1*.17,1);prang(c-h1*.36,Y-3,h1*.55,h1*.2);prang(c+h1*.36,Y-3,h1*.55,h1*.2);prang(c,Y-3,h1,h1*.42);
  for(let x=0;x<W;x+=9)R(b,x,Y-5-(x*7)%3,9,8,'#1f4a48');R(b,0,Y-2,W,2,'#4a2140');
  // ทางเดินริมน้ำ
  R(b,0,G,W,H-G,'#c9826a');R(b,0,G,W,2,'#ffd9a0');R(b,0,G+2,W,2,'#8a4a5a');
  for(let y=G+4,i=0;y<H;y+=7+i,i++){R(b,0,y,W,1,'#a9634f');for(let x=(i%2)*9;x<W;x+=18+i*2)R(b,x,y,1,7+i,'#a9634f')}
  for(const v of walkers){v.x=v.x/(oldW||W)*W;v.tx=v.x;if(!v.drop)v.y=lane(v.z)}
  $('title').width=0;title();layout();trim()}
const lane=z=>G+9+z*Math.max(4,H-G-12);
function title(){ // วาดตัวหนังสือจิ๋วแล้วตัดขอบให้เป็นพิกเซล
  const c=$('title'),px=vh<460?1.5:Math.min(3,Math.max(2,vw/200)),f=vh<460?22:24,s='สุขสันต์วันปีใหม่ 2570',font=`600 ${f}px Kanit,"Noto Sans Thai",sans-serif`;let q=c.getContext('2d');
  q.font=font;const w=Math.ceil(q.measureText(s).width)+8,h=Math.round(f*1.75),k=Math.min(px,(vw-20)/w);c.width=w;c.height=h;c.style.width=w*k+'px';c.style.height=h*k+'px';
  const t=document.createElement('canvas');t.width=w;t.height=h;const z=t.getContext('2d');z.font=font;z.fillStyle='#fff3d1';z.fillText(s,3,f*1.25);const d=z.getImageData(0,0,w,h);for(let i=3;i<d.data.length;i+=4)d.data[i]=d.data[i]>110?255:0;z.putImageData(d,0,0);
  q=c.getContext('2d');q.drawImage(t,1,2);q.drawImage(t,2,2);q.drawImage(t,2,1);q.globalCompositeOperation='source-in';q.fillStyle=INK;q.fillRect(0,0,w,h);q.globalCompositeOperation='source-over';q.drawImage(t,0,0)}
function layout(){document.documentElement.style.setProperty('--top',Math.ceil($('title').getBoundingClientRect().bottom+10)+'px')}
function launch(x=W*(.1+Math.random()*.8),y=Y*(.08+Math.random()*.4)){if(rockets.length<10)rockets.push({x,y:Y,ty:Math.min(y,Y*.8),c:FIRE[Math.random()*5|0]})}
function burst(x,y,c,n=44,p=34){for(let i=0;i<n;i++){const a=i/n*6.283,v=p*(.3+.7*Math.random());sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:i%3?c:'#fff3d1'})}if(sparks.length>700)sparks.splice(0,sparks.length-700)}

/* ---------- คนเดิน ---------- */
const wishes=new Map(),mine=new Set(load('mine',[]));
const cap=()=>Math.max(8,Math.min(26,W/11|0));
function spawn(id,v,drop){const e=document.createElement('div');e.className='tag'+(mine.has(id)?' mine':'');const p=document.createElement('p'),n=document.createElement('b');p.textContent=v.w;n.textContent=v.n;e.append(p,n);$('tags').append(e);
  const z=mine.has(id)&&drop?.65+Math.random()*.35:Math.random(),x=drop?W*(.3+Math.random()*.4):W*(.06+Math.random()*.88);
  walkers.push({id,o:decode(v.o),e,z,x,tx:x,y:drop?-5:lane(z),drop:!!drop,dir:Math.random()<.5?-1:1,wait:drop?1.2:Math.random()*3,sp:7+Math.random()*7,ph:Math.random()*9,mine:mine.has(id)});trim();
  if(drop){talk=walkers.find(w=>w.id==id)||talk;talkAt=performance.now()/1000+7}}
function drop1(w){w.e.remove();walkers.splice(walkers.indexOf(w),1);if(talk==w)talk=null}
function trim(){while(W&&walkers.length>cap())drop1(walkers.find(w=>!w.mine)||walkers[0])}
function add(id,v,drop){if(!v||typeof v.n!='string'||typeof v.w!='string'||wishes.has(id))return;v={n:v.n.slice(0,20),w:v.w.slice(0,100),o:v.o};wishes.set(id,v);spawn(id,v,drop);$('all').textContent=`คำอธิษฐาน (${wishes.size})`}
function gone(id){wishes.delete(id);const w=walkers.find(w=>w.id==id);if(w)drop1(w)}
function step(w,dt,t){
  let f=0;const mv=()=>calm?0:1+(t*6+w.ph|0)%2;
  if(w.drop){w.y+=dt*(calm?400:H*.3);const L=lane(w.z);if(w.y>=L){w.y=L;w.drop=false;burst(w.x,L-20,FIRE[Math.random()*5|0],calm?0:36,30)}}
  else if(w.wait>0){w.wait-=dt;if(w.wait<=0)w.tx=W*(.07+Math.random()*.86)}
  else if(Math.abs(w.tx-w.x)<1)w.wait=1+Math.random()*4;
  else if(!calm){w.dir=w.tx>w.x?1:-1;w.x+=w.dir*w.sp*dt;f=mv()}
  const x=Math.round(w.x),y=Math.round(w.y)+(f==1?-1:0),s=sprite(w.o,f||(w.o.hold==1?(t*5|0)%2:0)&&0);
  if(!w.drop){g.globalAlpha=.3;R(g,x-8,w.y-1,16,2,INK);g.globalAlpha=1}
  else{const u=y-62;for(const[i,c]of[[-9,'#ff6b6b'],[-1,'#ffd166'],[7,'#7fd6c8']]){R(g,x+i,u+(i==-1?-4:0),7,9,c);R(g,x+i+1,u+(i==-1?-3:1),2,2,'#fff');for(let k=0;k<12;k++)R(g,x+i+3-(i+3)*k/12,u+9+k,1,1,'#fff3d1')}}
  if(w.o.pet&&!w.drop){const pf=f&&!calm?(t*7|0)%2:0;g.save();g.translate(x-w.dir*20,Math.round(w.y)-15);g.scale(w.dir,1);g.drawImage(petSprite(w.o.pet,pf),-9,0);g.restore()}
  g.save();g.translate(x,y-42);g.scale(w.dir,1);g.drawImage(s,-17,0);g.restore();
  const half=Math.min(95,w.e.classList.contains('say')?95:46),px=Math.min(vw-half-4,Math.max(half+4,x*S));w.e.style.transform=`translate(${Math.round(px)}px,${Math.round((y-(w.drop?70:44))*S)}px)`;
  w.e.classList.toggle('say',w==talk)}

let prev=performance.now();
function draw(now){requestAnimationFrame(draw);if(!W)return size();const dt=Math.min(.05,(now-prev)/1000),t=now/1000;prev=now;
  g.drawImage(bg,0,0);for(const[x,y,i]of stars)if(calm||Math.sin(t*1.5+i)>-.5)R(g,x,y,1,1,i%4?'#9cc7c9':'#fff3d1');
  if(!calm&&t>next){launch();next=t+.8+Math.random()*1.4}
  rockets=rockets.filter(r=>{r.y-=dt*Y*.9;if(r.y<=r.ty){burst(r.x,r.ty,r.c);return false}R(g,r.x,r.y,1,3,'#fff3d1');R(g,r.x,r.y+3,1,4,'#ef8f68');return true});
  const paint=()=>{sparks=sparks.filter(p=>{p.l-=dt*.6;p.vx*=1-dt*1.6;p.vy=p.vy*(1-dt*1.6)+dt*12;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l<=0)return false;if(p.l>.35||(p.l*40|0)%2){const z=p.l>.6?2:1;R(g,p.x-p.vx*.07,p.y-p.vy*.07,1,1,p.c);R(g,p.x,p.y,z,z,p.l>.88?'#fff':p.c)}return true})};paint();
  for(let y=Y;y<G;y++){const d=y-Y,o=Math.round(Math.sin(d*.9+(calm?0:t*2.2))*1.2);g.drawImage(cv,0,Math.max(0,Y-1-d*3),W,1,o,y,W,1)}
  g.globalAlpha=.5;R(g,0,Y,W,G-Y,'#0e3a52');g.globalAlpha=1;for(let i=0;i<W/6;i++)R(g,(i*41+(calm?0:t*(3+i%4)))%W,Y+1+(i*17)%Math.max(1,G-Y-1),3+i%4,1,i%3?'#2f7480':'#ef9f78');
  if(t>talkAt&&walkers.length){const own=walkers.filter(w=>w.mine),i=walkers.indexOf(talk);talk=walkers[(i+1)%walkers.length]||own[0];talkAt=t+4.5}
  walkers.sort((a,c)=>a.y-c.y);for(const w of [...walkers])step(w,dt,t);
}

/* ---------- ตู้เสื้อผ้า ---------- */
const draft=load('draft',{});let look=draft.o?decode(draft.o):randomLook(),tab=1;
$('name').value=draft.n||'';$('wish').value=draft.w||'';
const keep=()=>save('draft',{n:$('name').value,w:$('wish').value,o:encode(look)});
function put(c,o){c.width=CW;c.height=CH;c.getContext('2d').drawImage(o,0,0)}
function preview(){put($('pv'),sprite(look));keep()}
function swatches(k,list,where){list.forEach((c,i)=>{const e=document.createElement('button');e.type='button';e.style.background=c;e.setAttribute('aria-label','สี '+(i+1));e.setAttribute('aria-pressed',look[k]==i);e.onclick=()=>{look[k]=i;preview();closet()};where.append(e)})}
function closet(){const P=PARTS[tab],box=$('opts'),top=box.dataset.tab==tab?box.scrollTop:0;box.dataset.tab=tab;
  [...$('tabs').children].forEach((e,i)=>e.setAttribute('aria-pressed',i==tab));$('dyes').replaceChildren();box.replaceChildren();
  if(P.c)swatches(P.k,P.c,$('dyes'));else{if(P.d)swatches(P.d,DYES,$('dyes'));
    P.n.forEach((n,i)=>{const e=document.createElement('button'),c=document.createElement('canvas');e.type='button';if(P.k=='pet'){c.width=CW;c.height=CH;if(i)c.getContext('2d').drawImage(petSprite(i,0),8,16)}else put(c,sprite({...look,[P.k]:i}));e.append(c,n);e.setAttribute('aria-pressed',look[P.k]==i);e.onclick=()=>{look[P.k]=i;preview();closet();box.children[i].focus({preventScroll:true})};box.append(e)})}
  box.scrollTop=top}
PARTS.forEach((P,i)=>{const e=document.createElement('button');e.type='button';e.textContent=P.t;e.onclick=()=>{tab=i;closet();e.scrollIntoView({block:'nearest',inline:'center'})};$('tabs').append(e)});
$('rnd').onclick=()=>{look=randomLook();preview();closet()};$('name').oninput=$('wish').oninput=()=>{$('err').textContent='';keep()};
const show=v=>{$('form').hidden=!v;$('menu').hidden=v;$('note').textContent='';size()};
$('close').onclick=()=>show(false);$('open').onclick=()=>show(true);

/* ---------- ส่งและรับ ---------- */
$('form').onsubmit=async e=>{e.preventDefault();const n=$('name').value.trim(),w=$('wish').value.trim().replace(/\s+/g,' ');
  if(!n){$('err').textContent='ใส่ชื่อก่อนนะ';return $('name').focus()}if(!w){$('err').textContent='เขียนคำอธิษฐานก่อนนะ';return $('wish').focus()}
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8),v={n,w,o:encode(look)};$('send').disabled=true;$('send').textContent='กำลังส่ง…';mine.add(id);
  try{if(db){const r=await fetch(`${db}/wishes/${id}.json`,{method:'PUT',body:JSON.stringify({...v,t:{'.sv':'timestamp'}})});if(!r.ok)throw 0}
    else save('local',[...load('local',[]),[id,v]].slice(-60));
    save('mine',[...mine].slice(-60));$('wish').value='';keep();document.activeElement?.blur();show(false);add(id,v,true);if(db)$('note').textContent='ลงมาเดินแล้ว!';else share(id,v)}
  catch{if(!wishes.has(id))mine.delete(id);$('err').textContent='ส่งไม่สำเร็จ ลองกดอีกครั้งนะ'}
  $('send').disabled=false;$('send').textContent='ส่งลงไปเดิน'};
// เปิดหน้า GitHub ที่กรอกไว้ให้แล้ว พอกด Create ระบบจะเขียนลง wishes.json เอง
function share(id,v){const a=document.createElement('a'),q=new URLSearchParams({title:'[wish] '+v.n,body:'กดปุ่ม Create ด้านล่างได้เลย ไม่ต้องแก้อะไร\n\n```\n'+JSON.stringify({id,...v})+'\n```'});
  a.href=`https://github.com/${REPO}/issues/new?${q}`;a.target='_blank';a.rel='noopener';a.textContent='ให้ทุกคนเห็นด้วย';const s=document.createElement('span');s.textContent='ตอนนี้เห็นแค่คุณ กดแล้วล็อกอิน GitHub เพื่อบันทึก';$('note').replaceChildren(a,s)}
async function pull(){for(const u of[`https://raw.githubusercontent.com/${REPO}/main/wishes.json`,'wishes.json'])try{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)continue;const l=await r.json();for(const v of l.slice(-100))if(v&&typeof v.id=='string')add(v.id,v,pulled);pulled=true;return}catch{}}
let pulled=false;
function listen(){let first=true;const es=new EventSource(`${db}/wishes.json?orderBy=%22$key%22&limitToLast=100`);
  const on=e=>{const{path,data}=JSON.parse(e.data),id=path.slice(1);if(!id){for(const k of Object.keys(data||{}).sort())data[k]?add(k,data[k],!first):gone(k);first=false}else if(!id.includes('/'))data?add(id,data,true):gone(id)};
  es.addEventListener('put',on);es.addEventListener('patch',on)}
$('all').onclick=()=>{$('list').replaceChildren(...[...wishes].reverse().map(([,v])=>{const l=document.createElement('li'),c=document.createElement('canvas'),d=document.createElement('div'),n=document.createElement('b');put(c,sprite(decode(v.o)));n.textContent=v.n;d.append(n,v.w);l.append(c,d);return l}));if(!wishes.size)$('list').textContent='ยังไม่มีใครเขียน มาเป็นคนแรกกัน';$('wall').showModal()};
$('shut').onclick=()=>$('wall').close();
cv.addEventListener('pointerdown',e=>{const x=e.clientX/S,y=e.clientY/S,w=[...walkers].reverse().find(w=>Math.abs(w.x-x)<11&&y<w.y+2&&y>w.y-42);if(w){talk=w;talkAt=performance.now()/1000+6}else if(y<Y)launch(x,y)});

size();preview();closet();if(db)listen();else for(const[k,v]of load('local',[]))add(k,v,false);
if(!db){pull();setInterval(()=>document.hidden||pull(),60000)}
for(const e of['resize','orientationchange','pageshow'])addEventListener(e,()=>{size();setTimeout(size,300)});addEventListener('focusout',()=>setTimeout(size,300));
document.fonts?.load('600 24px Kanit','ปีใหม่').then(()=>{title();layout()}).catch(()=>{});
requestAnimationFrame(draw);
}
