// option 2 for upload - page.waitForEvent("filechooser")
import { chromium } from "playwright";


const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://www.ilovepdf.com/pdf_to_word");

//trigger method to track and get the filechooser window
const filechooserPromise=page.waitForEvent("filechooser");
await page.locator("xpath=//span[text()='Select PDF file']").click();
const filechooser=await filechooserPromise;

await filechooser.setFiles("D:\\Mine\\Demo.pdf");


await page.waitForTimeout(5000);
await browser.close();


