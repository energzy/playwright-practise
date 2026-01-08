const {test,expect} = require('@playwright/test')
test('Handling multiple pages', async({brwoser})=>{

    const context = await browser.newcontext();
    const page = await page.newPage();

    //Open 1st page

    await page.goto('url');

    //click on link on 1st page

    const page2 = await Promise.All([
        context.waitforevent('page'),
        await page.click('locator')
    ]);

    await page2.waitforloadstate();

    //click on link on second page

    const page3 = await promiseAll([
        context.waitforevent('page'),
        await page2.click("locator")
    ]);

    await page3.waitforloadstate();
    await page.bringtoFront();
});
