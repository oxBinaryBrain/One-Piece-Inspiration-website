import { chromium } from 'playwright';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://localhost:3002/',{waitUntil:'domcontentloaded',timeout:90000});
await p.waitForTimeout(4000);await p.evaluate(()=>scrollTo(0,15000));await p.waitForTimeout(2000);
console.log(await p.evaluate(()=>{const title=document.querySelector('.foundation__foot h3'),strip=document.querySelector('.foundation__strip'),para=document.querySelector('.foundation__foot p'); return [title,strip,para].map(e=>{let r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})}));
await p.screenshot({path:`${process.env.TEMP}/bottom-new.png`});await b.close();
