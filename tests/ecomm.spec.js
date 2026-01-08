const{test, expect}=require('@playwright/test');


test('Login into ecomm site', async({page})=> {
    const email = 'nihal123@yopmail.com';
    const password = 'Test@123';
    const productName='iphone 13 pro';
    const products = await page.locator(".card-body")
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('[type="email"]').fill(email);
    await page.locator('[type="password"]').fill('Test@123');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body").first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);
    const count = await products.count();
    console.log(count);
    for (let i=0; i<count; ++i)
    {
        if (await products.nth(i).locator('b').textContent() === productName)
        {
            await products.nth(i).locator("text =Add To Cart").click();
            break;
        }
    }
    await page.locator('[routerlink = "/dashboard/cart"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator('li [type = "button"]').click()
    await page.locator('[type = "text"]').first().fill('123456789123');
    await page.locator('[type = "text"]').nth(1).fill('123');
    await page.locator('[type = "text"]').nth(2).fill('Nihal Gupta');
    await page.locator('[type = "text"]').nth(3).fill('ABCD1234');
    const month = await page.locator("select.ddl").first();
    await month.selectOption('10');
    const year = await page.locator("select.ddl").nth(1);
    await year.selectOption('27');
    // await page.locator('.form-group').fill(email);
    expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);
    await page.pause(5000); 

    
    
});