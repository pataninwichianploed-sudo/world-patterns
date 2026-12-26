// Compares each pattern as a repeating CSS background with the same area drawn in one piece. Any clipped stroke or hairline shows up.
import { patterns, tileSvg, areaSvg, css } from '../src/index.mjs';
import { open } from './browser.mjs';
const only = process.argv.slice(2), list = patterns.filter(p => !only.length || only.includes(p.id)), b = await open(900, 700);
await b.html('<body style="margin:0">');
let bad = 0;
for (const p of list) for (const scale of [1, .75]) {
  const w = Math.round(p.w * scale) * 2, h = Math.round(p.h * scale) * 2, img = s => 'data:image/svg+xml,' + encodeURIComponent(s);
  // Drawing through a canvas gives exact pixels without taking screenshots.
  const r = await b.run(`(async()=>{const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=()=>n(new Error('bad svg'));i.src=s});
    const [t,a]=await Promise.all([load(${JSON.stringify(img(tileSvg(p, { scale })))}),load(${JSON.stringify(img(areaSvg(p, { scale, cols: 2 })))})]);
    const px=f=>{const c=new OffscreenCanvas(${w},${h}),x=c.getContext('2d',{willReadFrequently:true});f(x);return x.getImageData(0,0,${w},${h}).data};
    const A=px(x=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++)x.drawImage(t,i*${w / 2},j*${h / 2})}),B=px(x=>x.drawImage(a,0,0));
    let n=0,worst=0;for(let i=0;i<A.length;i+=4){const d=Math.max(Math.abs(A[i]-B[i]),Math.abs(A[i+1]-B[i+1]),Math.abs(A[i+2]-B[i+2]));if(d>64)n++;worst=Math.max(worst,d)}
    const d=document.body;d.innerHTML='<style>'+${JSON.stringify(css(p, { selector: '#x', scale }))}+'</style><div id=x>';const bg=getComputedStyle(document.getElementById('x')).backgroundImage;
    // The CSS escapes the pattern in its own way, so its picture is loaded and compared too.
    let same=false;try{const c=await load(JSON.parse(bg.slice(4,-1)));const C=px(x=>x.drawImage(c,0,0)),D=px(x=>x.drawImage(t,0,0));same=C.some(v=>v)&&C.every((v,i)=>v===D[i])}catch{}
    return{n,worst,css:same}})()`);
  const share = r.n / (w * h) * 100, ok = share < .05 && r.css; if (!ok) bad++;
  if (!ok || only.length) console.log(`${ok ? 'ok ' : 'BAD'} ${p.id} x${scale}: ${share.toFixed(3)}% of pixels differ, worst ${r.worst}, css ${r.css}`);
}
await b.close(); console.log(`${list.length} patterns, ${bad} problems`); process.exitCode = bad ? 1 : 0;
