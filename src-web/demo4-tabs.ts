import { chromium } from "playwright";


const browser=await chromium.launch({headless:false});
const context=await browser.newContext();
const page=await context.newPage();

await page.goto("https://opensource-demo.orangehrmlive.com/");


//click on OrangeHRM, Inc.


await page.waitForTimeout(5000);
await browser.close();
