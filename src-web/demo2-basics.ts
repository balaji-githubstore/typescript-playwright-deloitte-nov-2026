import { chromium } from "playwright";


const browser=await chromium.launch({channel:"chrome",headless:false});
const context=await browser.newContext();
const page=await context.newPage();

await page.goto("https://orangehrm.com/book-a-free-demo");


//enter fullname as jack
await page.locator("xpath=//input[@id='Form_getForm_FullName']").fill("John wick");
//enter work email as jack@gmail.com
await page.locator("xpath=//input[@id='Form_getForm_Email']").fill("john@gmail.com");


//enter phone number as 89989
//enter company name as Deloitte
//enter job title QA engineer


await page.waitForTimeout(5000);
await browser.close();