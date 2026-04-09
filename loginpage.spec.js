import {test,expect} from '@playwright/test'

test("loginpage",async({page})=>{

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.fill("#username","Dhivishya");
    await page.fill("#password","987654@321");
    await page.click("#terms");
    await page.click("#signInBtn");


})