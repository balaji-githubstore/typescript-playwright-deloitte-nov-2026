import { chromium } from "playwright";


const browser=await chromium.launch({headless:false});
const context=await browser.newContext();
const page=await context.newPage();

await page.goto("https://opensource-demo.orangehrmlive.com/");

//run popup event without await to track any new page (new tab)
const popupPromise=page.waitForEvent("popup");

//click on element that opens a new tab
await page.locator("xpath=//a[text()='OrangeHRM, Inc']").click();

//await to get the new page (new tab)
const page2=await popupPromise

await page2.locator("xpath=(//a[text()='Book a Free Demo'])[1]").click();
await page2.locator("xpath=//button[@id='CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll']").click();

await page2.locator("xpath=//input[@id='Form_getForm_FullName']").fill("John wick");

//first tab title --> await page.title()
//second tab title --> await page2.title()

await page.waitForTimeout(5000);
await browser.close();
