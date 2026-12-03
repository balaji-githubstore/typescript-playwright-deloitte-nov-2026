import { chromium } from "playwright";


const browser=await chromium.launch({headless:false});
const context=await browser.newContext();
const page=await context.newPage();

await page.goto("https://www.citigroup.com/global/about-us/global-presence/india");


await page.locator("xpath=//button[@id='onetrust-accept-btn-handler']").click();

await page.locator("xpath=//button[text()='My Account']").hover();

const popupPromise=page.waitForEvent("popup");
await page.locator("xpath=//div[text()='Banking with Citi']").click();
const pageOnlineBanking=await popupPromise;

// Enter userid as john123
await pageOnlineBanking.locator("xpath=//input[@id='username']").fill("john");
// 7. Click on signup
//button[@id='signInBtn']

await pageOnlineBanking.locator("xpath=//button[normalize-space()='Sign On']").click();

// 8. Get the error displayed for password and print it

const actualError:string=await pageOnlineBanking.locator("xpath=//span[contains(text(),'valid password')]").innerText();
console.log(actualError);

await page.waitForTimeout(5000);
await browser.close();