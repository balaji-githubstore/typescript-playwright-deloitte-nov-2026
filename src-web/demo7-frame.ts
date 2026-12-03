import { chromium } from "playwright";


const browser=await chromium.launch({headless:false});
const context=await browser.newContext();
const page=await context.newPage();

await page.goto("https://app.thetestingacademy.com/playwright/frames/");

//enter Vehicle name as creta

await page.waitForTimeout(5000);
await browser.close();