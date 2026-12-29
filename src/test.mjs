// Encodes full and half-full squares with every mask and reads each one back.
import{encode,capacity}from'./qr.js';import{readBarcodes}from'zxing-wasm/reader';
const img=(e,s=4,z=4)=>{const W=(e.N+2*z)*s,d=new Uint8ClampedArray(W*W*4).fill(255);for(let r=0;r<e.N;r++)for(let c=0;c<e.N;c++)if(e.m[r][c])for(let y=0;y<s;y++)for(let x=0;x<s;x++){const i=(((r+z)*s+y)*W+(c+z)*s+x)*4;d[i]=d[i+1]=d[i+2]=0}return{data:d,width:W,height:W}};
let bad=0,n=0;for(const[v,len]of[[40,2953],[40,1800],[3,53],[3,20]])for(let k=0;k<8;k++){const t=Array.from({length:len},(_,i)=>32+(i*37+k*11)%90),r=(await readBarcodes(img(encode(t,v,k)),{formats:['QRCode']}))[0];n++;if(!r||r.bytes.length!=len||!r.bytes.every((x,i)=>x==t[i])){bad++;console.log('FAIL',v,len,k)}}
console.log('capacity',capacity(40),'bytes;',n-bad,'of',n,'squares read back exactly');process.exit(bad?1:0);
