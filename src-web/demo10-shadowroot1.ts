// shadowroot element - use css or default methods given by playwright. avoid xpath as it won't work

// 3.        Enter last name as “wick”
// 4.        Enter work email as “john@gmail.com”
//5.        Select Job title as “IT Manager”
// 6.        Select country as “United Kingdom”
// 7.        Select Employees as “100-199 employees”
// 8.        Do not fill the phone number
// 9.        Click on check box 

// 10.        Click on start my free trial 
// 11.        Get the error message displayed “Enter a valid phone number”

import { chromium } from "playwright";


const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

// await page.goto("https://www.salesforce.com/in/sales/free-trial/ee/",{waitUntil:"networkidle",timeout:50000});

await page.goto("https://www.salesforce.com/in/sales/free-trial/ee/");

// tagname[attribute='']


// enter firstname as john
// await page.locator("css=input[name='firstName']")
//     .and(page.locator("css=input[autocomplete='given-name']")).fill("john");

await page.locator("css=input[name='firstName']").fill("john");
await page.locator("css=input[name='lastName']").fill("john");
await page.locator("css=input[name='jobTitle']").fill("john");

await page.locator("css=input[name='company']").fill("john");
await page.locator("css=select[name='country']").selectOption({ label: "United Kingdom" });
await page.locator("css=select[name='employees']").selectOption({ label: "100-199 employees" });
await page.locator("css=input[name='email']").fill("john@gmail.com");
await page.locator("css=span[class='checkbox--faux']").click();
await page.locator("css=button[aria-label='Start my free trial: Sales']").click();



const actualError: string = await page.getByText("Enter valid phone number.").innerText()
console.log(actualError)

const actualError1: string = await page.getByText("Enter valid phone", { exact: false }).innerText()
console.log(actualError1)


await page.waitForTimeout(5000);
await browser.close();
