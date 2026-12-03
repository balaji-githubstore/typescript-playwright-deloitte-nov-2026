import { chromium } from "playwright";


const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://www.nasscom.in/nasscom-membership");

//playwright auto handle alert. You can modify the default behaviour using page.on() 
page.on("dialog",async (dialogObj)=>{
    let actualAlertMessage:string=dialogObj.message();
    console.log(actualAlertMessage);
    await dialogObj.accept();
});


//click on calculate fee
await page.locator("xpath=//a[@id='calculate-fee']").click();

await page.waitForTimeout(5000);
await browser.close();