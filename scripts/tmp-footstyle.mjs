import { chromium } from 'playwright';
const b=await chromium.launch();
for(const [name,url] of [['original','https://jjettas.com/'],['clone','http://localhost:3001/']]) {
 const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000}); await p.waitForTimeout(25000);
 await p.evaluate(()=>scrollTo(0,15000)); await p.waitForTimeout(1600);
 const data=await p.evaluate(()=>{
 const read=e=>{let r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,cls:String(e.className),text:e.textContent.trim().slice(0,70),rect:[r.x,r.y,r.width,r.height].map(v=>Math.round(v)),font:s.font,spacing:s.letterSpacing,gap:s.gap,flex:s.flex,display:s.display,width:s.width,margin:s.margin,padding:s.padding};};
 const title=[...document.querySelectorAll('h3')].find(e=>e.textContent.includes('The JJets Foundation'));
 let para=[...document.querySelectorAll('p')].find(e=>e.textContent.includes('delivers a true impact'));
 return {y:scrollY,title:read(title),para:read(para),parent:read(title.parentElement),grand:read(title.parentElement.parentElement)};
 }); console.log(name,JSON.stringify(data));await p.close();
}
await b.close();
