/*
Task 1
1.        Navigate onto https://www.medibuddy.in/
2.        Close if any popup and Click on Login
3.        Click on I have Corporate Account 
4.        Click on Learn More
5.        Click on Skip
6.        Click on Login using Username & Password
7.        Enter username as john 
        //click on proceed
8.        Enter password as john123 
9.        Click on show password 
10.       Click log in 
11.       Get the error message shown and print it in terminal  
*/

import { chromium } from "playwright";


const browser=await chromium.launch({headless:false});
const context=await browser.newContext();
const page=await context.newPage();



await page.goto("https://www.medibuddy.in/");

//click on login 
await page.locator("xpath=//a[text()='Login']").click();
await page.locator("xpath=//div[contains(text(),'Corporate Account')]").click();
//a[text()='Learn More']
await page.locator("xpath=//a[text()='Learn More']").click();
//a[text()='skip']
await page.locator("xpath=//a[text()='skip']").click();

//a[text()='Login using Username & Password']
//a[contains(text(),'Login using Username')]
await page.locator("xpath=//a[text()='Login using Username & Password']").click();

//input[@id='username']
await page.locator("xpath=//input[@id='username']").fill("john");

//button[text()='Proceed']
await page.locator("xpath=//button[text()='Proceed']").click();

//input[@id='password']
await page.locator("xpath=//input[@id='password']").fill("john123");

//img[@alt='hide-password']
await page.locator("xpath=//img[@alt='hide-password']").click();

//button[text()='Sign In']
await page.locator("xpath=//button[text()='Sign In']").click();

//div[contains(text(),'not able to connect')]
const actualErrorMessage=await page.locator("xpath=//div[contains(text(),'not able to connect')]").innerText();
console.log(actualErrorMessage);

await page.waitForTimeout(5000);
await browser.close();
