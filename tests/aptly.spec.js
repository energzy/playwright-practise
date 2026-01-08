const {test,expect} = require('@playwright/test');
const { ProductScreen } = require('../pageobjects/product');
const {exchangePhone} = require('../pageobjects/exchange');

test('Flipkart test', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    const zip = '242001';

    await page.goto('https://www.flipkart.com/');
    await page.waitForLoadState('networkidle');
    await page.getByAltText('Mobiles & Tablets').click();
    
    await page.waitForLoadState('networkidle');
    await page.getByTitle('Apple',{exact:true}).click();
    const iphone = await page.locator("a[href*='apple-iphone-16-black-128-gb']").first();
    await iphone.waitFor({state:'visible'}); 
    
    
    const [page2] = await Promise.all([
         context.waitForEvent('page'),
         iphone.click()
    ]);
        
        const productSelect = new ProductScreen(page2);
        await productSelect.ProductSpecifications(zip);
    

    //handle pop up 
    // await page.pause();
        const order = new exchangePhone(page2);
        await order.placeOrder();
//     const window = page2.locator('#container');
//     await expect(window).toBeVisible();
//     const appleoptions = await page2.locator('div.qinsvQ').filter({ hasText: 'Apple' }).first();
//     await appleoptions.waitFor({state:'visible'});
//     await appleoptions.click();
    
//     // await page2.locator('div').filter({ hasText: 'Apple' }).first().click();
//     // await page2.getByLabel('Iphone 11 Pro Max').click();
//     await page2.locator('label[for*="Apple~Iphone 11 Pro Max"]').click();
//     await page2.getByRole("button",{name:'Next'}).click();
//     await page2.locator('label[for*="flawless"]').click();
//     await page2.getByRole("button",{name:'Next'}).click();
//     await page2.getByRole("button",{name:'Confirm Exchange'}).click();
//     // await page2.locator('.WGWdFn').click();
//     await page2.locator('label.BMOCJ3.PrJdDU').nth(2).click();
//     await page2.locator('button.dSM5Ub.nfN6Yx.gLWbjD.KcXDCU').first().click();
//     await page2.waitForTimeout(5000);
//     await expect(page2.locator('.EzphWp')).toHaveText('Shahjahanpur - 242001');
//     await page2.locator('.dSM5Ub.JMrpad.KcXDCU').click();
//     await page2.waitForLoadState('networkidle');
//     await page2.locator('input[type="text"]').fill('hellotestingsf@gmail.com');
//     await page2.locator('button[type="submit"]').click();
//     await page2.locator("//input[@class='c3Bd2c XnemW5']").fill('8447996019');
   
    
//     // Save the browser state including cookies, localStorage, etc.
//     await context.storageState({ path: 'flipkart-state.json' });

// });

// test('Checkout', async ({browser})=>{
//     const context = await browser.newContext({
//         storageState: 'flipkart-state.json'
//     });
//     const page2 = await context.newPage();
    
//     await page2.goto('https://www.flipkart.com/checkout/init?view=FLIPKART&loginFlow=true');
//     await page2.waitForLoadState('networkidle');
    
//     // Re-fill the form fields since they're not saved in state
//     await page2.locator('input[type="text"]').fill('hellotestingsf@gmail.com');
//     await page2.locator('button[type="submit"]').click();
//     await page2.locator("//input[@class='c3Bd2c XnemW5']").fill('8447996019');
//     await page2.waitForTimeout(2000);
    
    // Now test your new code
    // await page2.waitForTimeout(2000);
    // await page2.getByText('CONTINUE').click();
    // await page2.waitForTimeout(10000);
    // await page2.locator('button[type="submit"]').click();

    
    
    // await page.getByText('Good').click();
    // await page.locator('button.dSM5Ub.mpcRWM.KtnAdx').last().click();
    // await page.waitForTimeout(5000);
    
    
});