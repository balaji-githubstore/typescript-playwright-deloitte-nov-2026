import { chromium } from "playwright";


const browser=await chromium.launch({headless:false});
const context=await browser.newContext();
const page=await context.newPage();

// default test timeout = 30s
// page.setDefaultTimeout(50000);

await page.goto("https://orangehrm.com/book-a-free-demo");

//button[text()='Allow all']
await page.locator("xpath=//button[@id='CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll']").click();

// await page.locator("xpath=//input[@id='Form_getForm_FullName']").fill("John wick");

await page.locator("css=input[id='Form_getForm_FullName']").fill("John wick");
await page.locator("xpath=//input[@id='Form_getForm_Email']").fill("john@gmail.com");
await page.locator("xpath=//input[@id='Form_getForm_Contact']").fill("8778");
//select country as Algeria

await page.locator("xpath=//input[@id='Form_getForm_CompanyName']").fill("CCCS");
await page.locator("xpath=//input[@name='JobTitle']").fill("John wick");

//dropdown with select tag - selectOption()
await page.locator("xpath=//select[@id='Form_getForm_NoOfEmployees']").selectOption({label:"11 - 50"});

// await page.locator("xpath=//select[@id='Form_getForm_NoOfEmployees']").selectOption({value:"11 - 50"});
// await page.locator("xpath=//select[@id='Form_getForm_NoOfEmployees']").selectOption({index:2});

await page.locator("xpath=//input[@id='Form_getForm_action_submitForm']").click();

//p[contains(text(),'the captcha')]
const actualError:string=await page.locator("xpath=//p[@id='Form_getForm_error']").innerText();
console.log(actualError);

const actualHeader:string=await page.locator("xpath=//h3[contains(text(),'Few Details')]").innerText();
console.log(actualHeader);

await page.waitForTimeout(5000);
await browser.close();
