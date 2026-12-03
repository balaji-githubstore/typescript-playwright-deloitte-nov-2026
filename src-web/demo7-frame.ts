import { chromium } from "playwright";


const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://app.thetestingacademy.com/playwright/frames/");


const vehicleFrame = page.frameLocator("xpath=//iframe[@name='vehicle-form']");

await vehicleFrame.locator("xpath=//input[@name='vehicleName']").fill("creta");
await vehicleFrame.locator("xpath=//input[@name='ownerName']").fill("jack");
await vehicleFrame.locator("xpath=//input[@name='regNumber']").fill("tn13aj3343");
await vehicleFrame.locator("xpath=//select[@name='vehicleType']").selectOption({ label: "SUV" });
await vehicleFrame.locator("xpath=//textarea[@name='notes']").fill("new core");
await vehicleFrame.locator("xpath=//button[@id='vehicle-submit']").click();

const actualValue=await vehicleFrame.locator("xpath=//div[contains(text(),'vehicleName')]").innerText();
console.log(actualValue);
//registration number - TN13 KK3333
// vechile type - SUV
// year - 2026
// notes - new car 
// submit 
//get the json details and print it in console

// const pageSource=await page.content();
// console.log(pageSource.includes("successful"));

await page.waitForTimeout(5000);
await browser.close();

