import {test,expect,Locator} from '@playwright/test';

test('Verify the error message in the Wingify', async({page})=>{
    await page.goto("https://wingify.com/free-trial/");

    let userInput:Locator=page.locator("#free-trial-step1-email");
    await userInput.fill("abc");

    let squareButton1:Locator=page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
    await squareButton1.click();
    let squareButton2:Locator=page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
    await squareButton2.click();

await page.waitForTimeout(3000);
  let createAccount = page.locator(".WButton-text").first();
    await createAccount.click();

await page.waitForTimeout(3000);
let error_element = page.getByText("The email address you entered is incorrect.", { exact: true });
await expect(error_element).toBeVisible();

} )
