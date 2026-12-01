import { chromium } from 'playwright';
import fs from 'node:fs';
const browser = await chromium.launch({headless:true});
const pages = [];
for (const [name,url] of [['orig','https://jjettas.com/'],['clone','http://localhost:3001/']]) {
 const page = await browser.newPage({ viewport:{width:1440,height:900}, deviceScaleFactor:1 });
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 pages.push([name,page]);
}
await new Promise(r=>setTimeout(r,35000));
for (const [name,page] of pages) {
 console.log(name,'doc',await page.evaluate(()=>document.documentElement.scrollHeight));
 for(const y of [13200,13800,14400,15000,15400,15600,16000,16258]) {
  await page.evaluate(y=>window.scrollTo(0,y),y);
  await page.waitForTimeout(1400);
  const info=await page.evaluate(()=> {
   const take=(e)=> {if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,cls:String(e.className).slice(0,80),x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),opacity:s.opacity,transform:s.transform};};
   const bytext=(tag,text)=>[...document.querySelectorAll(tag)].find(e=>e.textContent.toLowerCase().includes(text));
   return {scroll:window.scrollY,foundation:take(bytext('h2','building something')),gallery:take(bytext('h2','make a play')),foot:take(bytext('h2','records were made')),first:take(document.querySelector('a[aria-label="All-hands at UA HQ"]'))};
  });
  console.log(name,y,JSON.stringify(info));
  await page.screenshot({path:`${process.env.TEMP}/bottom-${name}-${y}.png`});
 }
}
await browser.close();
