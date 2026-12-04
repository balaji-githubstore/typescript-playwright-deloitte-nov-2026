import { chromium } from "playwright";


const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://demoqa.com/nestedframes");

//frame 1
const frame1=page.frameLocator("xpath=//iframe[contains(@src,'sampleiframe')]");

//nested frame inside frame1
const frameNested2=frame1.frameLocator("xpath=//iframe[contains(@srcdoc,'Child')]");

const actualHeader:string=await frameNested2.locator("xpath=//p[text()='Child Iframe']").innerText();
console.log(actualHeader);


await page.waitForTimeout(5000);
await browser.close();
