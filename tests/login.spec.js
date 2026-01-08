const {test, expect} = require('@playwright/test');
const { get } = require('http');

test('login test', async ({page}) => {
    // const context = await browser.newContext();
    // const page = context.newPage();
    await page.goto('https://staging.app.us.aptlydone.com/');
    await page.locator('[type="email"]').fill('testmsimform@gmail.com');
    await page.locator('.descope-button').click();
    await page.locator('[role="button"]').first().click(); 
    await page.locator('#input-vaadin-password-field-7').first().fill('Simform@123');   
    await page.locator('#pXVwWREG7M').first().click();
    await page.locator('[part="input-field"]').first().click();
    await page.locator('[id="vaadin-combo-box-item-4"]').click();
    // await page.getByText('Simform QA Stage').first().click();
    // await page.locator('vaadin-combo-box-item:has-text("Simform QA Stage")').click();
    await page.locator('[id = "YcoYPT8ywR"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('.ant-menu-title-content').nth(1).click();
    await page.waitForTimeout(1000);
    await page.locator('text=Create Decision').click();
    await page.pause(5000);

   
    
});