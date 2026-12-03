// option 1 for upload - setInputFiles
import { chromium } from "playwright";


const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://www.ilovepdf.com/pdf_to_word");

// it works only with //input[@type='file']
await page.locator("xpath=//input[@type='file']").setInputFiles("D:\\Mine\\Demo.pdf");

await page.waitForTimeout(5000);
await browser.close();


