import { chromium } from "playwright";

//Browser instance
const browser=await chromium.launch({channel:"chrome",headless:false});

//Browser Context
const context=await browser.newContext();

//page - refers to tab
const page=await context.newPage();

await page.goto("https://orangehrm.com/book-a-free-demo");


const actualTitle:string=await page.title();
console.log(actualTitle);

//get the url and print 
//get the page source and print it

await page.waitForTimeout(5000);
await browser.close();