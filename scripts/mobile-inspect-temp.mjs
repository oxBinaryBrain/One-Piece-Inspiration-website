import { chromium } from 'playwright';
const b=await chromium.launch();
for(const [name,url] of [['original','https://jjettas.com/'],['clone','http://localhost:3001/']]) {
 const p=await b.newPage({viewport:{width:390,height:844}}); await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000}); await p.waitForTimeout(15000);
 for(const y of [1400,1600,1800,1900,2000,2100,2200,2300,2400,2500,2600,2800,3000,3600,4000,4200,4500]){
 await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y); await p.waitForTimeout(400);
 const data=await p.evaluate(()=>{const rect=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),opacity:s.opacity,visibility:s.visibility,position:s.position,transform:s.transform,class:e.className?.toString().slice(0,120)}}; const imgs=[...document.images].filter(e=>{let x=e.currentSrc;return /quote-|1228x1694|ua-1|ua-2|ua-3/.test(x)}).map(e=>({src:e.currentSrc.slice(-75),...rect(e)}));const quote=[...document.querySelectorAll('h2')].filter(e=>e.textContent.toLowerCase().includes('remember me')).map(rect);return {scroll:scrollY,imgs,quote,top:document.elementsFromPoint(195,400).slice(0,8).map(rect)}}); console.log(name,y,JSON.stringify(data));
 }await p.close();
}
await b.close();
