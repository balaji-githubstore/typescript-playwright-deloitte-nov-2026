import { chromium, firefox, type Browser, type BrowserContext, type Page } from "playwright";


//Browser instance
const browser:Browser=await firefox.launch({channel:"firefox",headless:false});

//Browser Context
const context:BrowserContext=await browser.newContext();

//page - refers to tab
const page:Page=await context.newPage();

await page.goto("https://orangehrm.com/book-a-free-demo");


const actualTitle:string=await page.title();
console.log(actualTitle);

//get the url and print 
//get the page source and print it

await page.waitForTimeout(5000);
await browser.close();