// option 3 for upload - page.on("filechooser")
import { chromium } from "playwright";


const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://www.ilovepdf.com/pdf_to_word");


page.on("filechooser", async (filechooserObj) => {
    await filechooserObj.setFiles("D:\\Mine\\Demo.pdf");
});

await page.locator("xpath=//span[text()='Select PDF file']").click();


await page.waitForTimeout(5000);
await browser.close();
