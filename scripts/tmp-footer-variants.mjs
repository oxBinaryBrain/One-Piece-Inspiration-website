import {chromium} from 'playwright';const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://localhost:3002/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(7000);await p.evaluate(()=>scrollTo(0,16258));await p.waitForTimeout(2000);
await p.screenshot({path:`${process.env.TEMP}/foot-v-before.png`});await p.addStyleTag({content:'.footer-cutout::after,.footer-glow{display:none!important}'});await p.waitForTimeout(1000);await p.screenshot({path:`${process.env.TEMP}/foot-v-after.png`});await b.close();
