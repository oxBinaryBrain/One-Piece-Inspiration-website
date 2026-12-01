import { chromium } from 'playwright';
import path from 'node:path';
const browser = await chromium.launch({headless:true});
for(const [name,url] of [['original','https://jjettas.com/'],['clone','http://localhost:3001/']]) {
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForTimeout(15000);
  console.log(name,'height',await page.evaluate(()=>document.documentElement.scrollHeight));
  for(const y of [0,900,1450,1900,2400,3000,3600,4200,4500]) {
    await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);
    await page.waitForTimeout(1800);
    const state=await page.evaluate(()=>({y:window.scrollY,body:getComputedStyle(document.body).overflow, h:document.documentElement.scrollHeight}));
    console.log(name,y,state);
    await page.screenshot({path:path.join(process.env.TEMP,`jj-${name}-${y}.png`)});
  }
  await page.close();
}
await browser.close();
