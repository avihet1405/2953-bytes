import{encode,byteOf,capacity}from'./qr.js';import{readBarcodes,prepareZXingModule}from'zxing-wasm/reader';
prepareZXingModule({overrides:{locateFile:(p,pre)=>p.endsWith('.wasm')?new URL('zxing_reader.wasm',location.href).href:pre+p}});
const $=i=>document.getElementById(i),te=new TextEncoder,MAX=capacity(40),len=s=>te.encode(s).length;
const FIRST=__COPY1__,TAG='2,953 BYTES. Copy ',RULE='A manual in one square. Take a line out, write a line in, pass it on.';
const text=(n,L)=>TAG+n+'\n'+RULE+'\n\n'+L.join('\n');
export function parse(t){const m=/^2,953 BYTES\. Copy (\d{1,6})\n[^\n]*\n\n([\s\S]+)$/.exec(t.replace(/\r/g,''));return m&&{n:+m[1],L:m[2].split('\n'),fresh:-1}}
let S={n:1,L:FIRST,fresh:-1};try{const s=JSON.parse(localStorage.b2953);if(s&&s.L&&s.L.length)S=s}catch{}
const keep=()=>{try{localStorage.b2953=JSON.stringify(S)}catch{}};
let cut=-1,draft='',hot=-1;
const spans=(n,L)=>{let p=len(text(n,[]));return L.map(x=>{const a=p;p+=len(x)+1;return[a,p]})};
const cur=()=>{const L=S.L.slice();if(cut>=0)L[cut]=draft;return L};
function paint(cv,e,o={}){const box=cv.getBoundingClientRect().width||600,d=Math.min(3,devicePixelRatio||1),z=o.z??4,W=e.N+2*z,s=Math.max(2,Math.ceil(box*d/W));cv.width=cv.height=W*s;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W*s,W*s);
  for(let r=0;r<e.N;r++)for(let c=0;c<e.N;c++){const k=o.c?o.c(r,c,e.m[r][c]):e.m[r][c]?'#0b0b0b':0;if(k){g.fillStyle=k;g.fillRect((c+z)*s,(r+z)*s,s,s)}}
  if(o.row>=0){g.strokeStyle='#e0261b';g.lineWidth=Math.max(2,s*.22);g.strokeRect((z-.6)*s,(o.row+z)*s-s*.1,(e.N+1.2)*s,s*1.2)}}
function code(){const L=cur(),sp=spans(S.n,S.L),wr=cut>=0&&draft.length>0;
  const e=encode([...te.encode(text(wr?S.n+1:S.n,wr?L:S.L))]);const s2=wr?spans(S.n+1,L):sp;
  const lit=wr?cut:cut>=0?cut:hot>=0?hot:S.fresh,[a,b]=lit>=0?s2[lit]:[-1,-1];
  paint($('c'),e,{c:(r,c,x)=>{const o=e.own[r][c],y=o>=0?byteOf(o,e.head):-1,i=y>=a&&y<b&&y>=0;
    const soft=cut>=0||hot>=0;if(i&&cut>=0&&!wr)return x?'#fbd9d6':'#fdf0ef';return x?(i?'#e0261b':soft?'#bdbdbd':'#0b0b0b'):0}});
  $('c').setAttribute('aria-label','QR code with copy '+S.n+' of the manual, '+len(text(S.n,S.L))+' bytes')}
function say(h,r){$('st').innerHTML=h;$('st').classList.toggle('r',!!r)}
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const room=()=>Math.min(MAX,len(text(S.n,S.L)))-len(text(S.n+1,S.L.map((x,i)=>i==cut?'':x)));
function list(){const o=$('ol');o.textContent='';$('sub').textContent='A manual for when the network is gone. It fits in one square'+(len(text(S.n,S.L))>=MAX?', and it is full':', with '+(MAX-len(text(S.n,S.L)))+' silent bytes')+'. This is copy '+S.n+'.';
  S.L.forEach((x,i)=>{const li=document.createElement('li');
    if(i==cut){li.className='cut';li.innerHTML='<s>'+esc(x)+'</s><textarea id="ta" aria-label="Your line" rows="2"></textarea><p class="room" id="rm"></p><div class="bar"><button class="b p" id="ok">Keep my line</button><button class="b" id="no">Put it back</button></div>';o.append(li);return}
    if(i==S.fresh)li.className='new';const b=document.createElement('button');b.textContent=x;b.title='Take this line out';
    b.onmouseenter=()=>{if(cut<0){hot=i;code()}};b.onmouseleave=()=>{if(hot==i){hot=-1;if(cut<0)code()}};b.onfocus=b.onmouseenter;b.onblur=b.onmouseleave;
    b.onclick=()=>{cut=i;draft='';hot=-1;list();code();const t=$('ta');t.focus({preventScroll:true})};li.append(b);o.append(li)});
  const t=$('ta');if(t){const up=()=>{draft=t.value.replace(/\n/g,' ');const R=room(),u=len(draft);let over=u-R;$('rm').innerHTML=over>0?'<b>'+over+' bytes too long.</b> Say it shorter, or take out a longer line.':'Room for <b>'+(R-u)+'</b> more bytes.';$('ok').disabled=!draft.trim()||over>0;if(over<=0)code()};t.value=draft;t.oninput=up;up();
    $('ok').onclick=()=>{const L=S.L.slice();L[cut]=draft.trim();S={n:S.n+1,L,fresh:cut};cut=-1;draft='';keep();list();code();const f=MAX-len(text(S.n,S.L));say('<b>Copy '+S.n+'.</b> The red squares are yours. The line you took out is gone.'+(f>0?' '+f+' bytes will stay silent.':'')+' Now pass it on.',1)};
    $('no').onclick=()=>{cut=-1;draft='';list();code();idle()}}}
const idle=()=>say('Choose a line to see where it lives. Press it to take it out.');
$('give').onclick=()=>{if(cut>=0){cut=-1;draft='';list();code()}$('dg').showModal();paint($('dc'),encode([...te.encode(text(S.n,S.L))]));$('dp').textContent='Turn the screen up. Hold the other phone about a hand away, with its camera or with "Take a copy" on this page. No network is needed.'};
$('pr').onclick=()=>print();
// taking a copy
let stream,run=0;
const take=t=>{const p=parse(t);if(!p){$('vp').textContent='That code holds something else.';return false}S=p;cut=-1;draft='';keep();list();code();$('dv').close();say('<b>You have copy '+S.n+'.</b> Take a line out, write a line in, pass it on.');scrollTo(0,0);return true};
const read=async(src,w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const g=k.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,w,h);const r=await readBarcodes(g.getImageData(0,0,w,h),{formats:['QRCode'],tryHarder:true,maxNumberOfSymbols:1});return r[0]?.bytes?.length?new TextDecoder().decode(r[0].bytes):null};
$('get').onclick=async()=>{$('dv').showModal();$('vp').textContent='Point the camera at someone else\u2019s square. The copy you have now will be replaced.';const id=++run;
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1920},height:{ideal:1920}}})}catch{$('vp').textContent='No camera here. Use a picture of the square instead. The copy you have now will be replaced.';return}
  const v=$('v');v.srcObject=stream;await v.play();
  const loop=async()=>{if(id!=run||!$('dv').open)return;let t;try{if(v.videoWidth)t=await read(v,v.videoWidth,v.videoHeight)}catch{}if(id!=run)return;
    if(t&&take(t))return;setTimeout(loop,120)};loop()};
$('f').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const b=await createImageBitmap(f),k=Math.min(1,2400/Math.max(b.width,b.height));const t=await read(b,Math.round(b.width*k),Math.round(b.height*k));if(t)take(t);else $('vp').textContent='No square found in that picture. Try one that is straight, sharp and bright.'};
$('dv').addEventListener('close',()=>{run++;stream?.getTracks().forEach(t=>t.stop());stream=null});
// by hand: one line, 29 by 29 boxes, read aloud row by row
let H,row=0,pick=0;const small=()=>S.L.map((x,i)=>i).filter(i=>len(S.L[i])<=capacity(3));
function hand(){const x=S.L[pick];H=encode([...te.encode(x)],3,2);paint($('hc'),H,{z:2,row,c:(r,c,b)=>b?(r<=row?'#0b0b0b':'#d9d9d9'):0});
  const R=[];let q=1;for(let c=0;c<29;c++){if(c&&H.m[row][c]==H.m[row][c-1])q++;else{if(c)R.push([H.m[row][c-1],q]);q=1}}R.push([H.m[row][28],q]);
  $('hr').innerHTML='<i>Row '+(row+1)+' of 29.</i> '+R.map(([b,n])=>(b?'<b>'+n+' ink</b>':'<i>'+n+' gap</i>')).join(', ');
  $('hp').textContent='If every screen goes dark, send one line with a pencil. One person reads the rows aloud, another fills the boxes. This one says: \u201C'+x+'\u201D';$('h0').disabled=!row;$('h1').textContent=row<28?'Next row':'Another line'}
$('pen').onclick=()=>{const L=small();if(!L.length){say('No line here is short enough to draw. Write one under 54 bytes.');return}pick=hot>=0&&L.includes(hot)?hot:L.includes(S.fresh)?S.fresh:L.find(i=>/^Quarrel/.test(S.L[i]))??L[0];row=0;$('dh').showModal();hand()};
$('h1').onclick=()=>{if(row<28)row++;else{const L=small();pick=L[(L.indexOf(pick)+1)%L.length];row=0}hand()};$('h0').onclick=()=>{row=Math.max(0,row-1);hand()};
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
addEventListener('resize',()=>{code();if($('dg').open)paint($('dc'),encode([...te.encode(text(S.n,S.L))]))});
list();code();idle();if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
