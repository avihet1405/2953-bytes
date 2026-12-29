// A small QR encoder that also remembers which squares belong to which byte.
// Level L only. Versions used here: 40 (the whole manual) and 3 (one line, for a pencil).
const SPEC={40:{ec:30,groups:[[19,118],[6,119]],align:[6,30,58,86,114,142,170]},
             3:{ec:15,groups:[[1,55]],align:[6,22]}};
const EXP=[],LOG=[];{let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=285}for(let i=255;i<512;i++)EXP[i]=EXP[i-255]}
const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
function gen(n){let g=[1];for(let i=0;i<n;i++){const h=new Array(g.length+1).fill(0);g.forEach((c,j)=>{h[j]^=c;h[j+1]^=mul(c,EXP[i])});g=h}return g}
function rs(d,n){const g=gen(n),r=d.concat(new Array(n).fill(0));for(let i=0;i<d.length;i++){const f=r[i];if(f)for(let j=0;j<g.length;j++)r[i+j]^=mul(g[j],f)}return r.slice(d.length)}
const bch=(v,p,s)=>{let d=v<<s;const len=x=>32-Math.clz32(x);while(len(d)>=len(p))d^=p<<(len(d)-len(p));return(v<<s)|d};
const MASK=[(r,c)=>(r+c)%2==0,r=>r%2==0,(r,c)=>c%3==0,(r,c)=>(r+c)%3==0,(r,c)=>((r>>1)+Math.floor(c/3))%2==0,(r,c)=>r*c%2+r*c%3==0,(r,c)=>(r*c%2+r*c%3)%2==0,(r,c)=>((r+c)%2+r*c%3)%2==0];
export const capacity=v=>{const s=SPEC[v];const n=s.groups.reduce((a,[k,d])=>a+k*d,0);return n-(v<10?2:3)};
export function encode(bytes,v=40,mask=0){
  const S=SPEC[v],N=17+4*v,total=S.groups.reduce((a,[k,d])=>a+k*d,0);
  const cc=v<10?8:16;const bits=[];const put=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push(x>>i&1)};
  put(4,4);put(bytes.length,cc);for(const b of bytes)put(b,8);
  if(bits.length>total*8)throw new Error('too long');
  for(let i=0;i<4&&bits.length<total*8;i++)bits.push(0);while(bits.length%8)bits.push(0);
  const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));
  for(let i=0;cw.length<total;i++)cw.push(i%2?17:236);
  // blocks
  const blocks=[];let p=0;for(const[k,d]of S.groups)for(let i=0;i<k;i++){blocks.push({d:cw.slice(p,p+d),at:p});p+=d}
  blocks.forEach(b=>b.e=rs(b.d,S.ec));
  const out=[],src=[];const mx=Math.max(...blocks.map(b=>b.d.length));
  for(let i=0;i<mx;i++)for(const b of blocks)if(i<b.d.length){out.push(b.d[i]);src.push(b.at+i)}
  for(let i=0;i<S.ec;i++)for(const b of blocks){out.push(b.e[i]);src.push(-1)}
  // frame
  const m=[...Array(N)].map(()=>new Int8Array(N)),fn=[...Array(N)].map(()=>new Uint8Array(N)),own=[...Array(N)].map(()=>new Int32Array(N).fill(-3));
  const set=(r,c,x)=>{if(r>=0&&c>=0&&r<N&&c<N){m[r][c]=x?1:0;fn[r][c]=1}};
  for(const[a,b]of[[0,0],[0,N-7],[N-7,0]])for(let r=-1;r<8;r++)for(let c=-1;c<8;c++){const q=Math.max(Math.abs(r-3),Math.abs(c-3));set(a+r,b+c,q!=2&&q!=4)}
  for(let i=8;i<N-8;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
  for(const a of S.align)for(const b of S.align){if((a<9&&b<9)||(a<9&&b>N-10)||(a>N-10&&b<9))continue;for(let r=-2;r<3;r++)for(let c=-2;c<3;c++)set(a+r,b+c,Math.max(Math.abs(r),Math.abs(c))!=1)}
  const f=bch((1<<3)|mask,0x537,10)^0x5412;
  for(let i=0;i<15;i++){const x=f>>i&1;
    if(i<6)set(i,8,x);else if(i<8)set(i+1,8,x);else set(N-15+i,8,x);
    if(i<8)set(8,N-1-i,x);else if(i<9)set(8,15-i,x);else set(8,14-i,x)}
  set(N-8,8,1);
  if(v>=7){const w=bch(v,0x1f25,12);for(let i=0;i<18;i++){const x=w>>i&1,a=Math.floor(i/3),b=i%3+N-11;set(a,b,x);set(b,a,x)}}
  // data
  let k=0,up=true;for(let c=N-1;c>0;c-=2){if(c==6)c--;for(let i=0;i<N;i++){const r=up?N-1-i:i;for(let j=0;j<2;j++){const x=c-j;if(fn[r][x])continue;
      const w=k>>3;let bit=w<out.length?out[w]>>(7-(k&7))&1:0;own[r][x]=w<out.length?src[w]*8+(k&7):-2;if(src[w]===-1)own[r][x]=-1;
      if(MASK[mask](r,x))bit^=1;m[r][x]=bit;k++}}up=!up}
  // own: >=0 = bit number in the data stream, -1 repair squares, -2 rest, -3 frame
  return{N,m,own,head:4+cc};
}
export const byteOf=(own,head)=>own<head?-1:(own-head)>>3; // which text byte a data bit belongs to
