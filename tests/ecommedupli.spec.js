const{test, expect} = require('@playwright/test');

test("Add a product to the cart", async({browser})=>{
//getByrole elements
    const context = await browser.newContext();
    const page = await context.newPage();
     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
    // await page.waitForLoadState('networkidle');
    // await page.getByRole("button",{name:'Primary Action'}).click();
    // await page.getByRole("button",{name:'Toggle Button'}).click();
    // await page.getByRole("textbox",{name:'Username'}).fill('Nihal');
    // await page.getByRole("checkbox",{name:'Accept terms'}).check();
    // await page.getByRole("button",{name:'Toggle Button'}).click();
    // await page.getByRole("menuitem",{name:'Home'}).click();



//getByText elements
    // await page.getByText('Submit Form').click();
    // 

//getByLabel elements
    // await page.getByLabel('Email Address:').fill('nihal@gmail');
    // await page.getByLabel('Password:').fill('nihal');
    // await page.getByLabel('Your Age:').fill('31');
    // await page.getByLabel('Standard').check();


//getByPlaceholder elements
    // await page.getByPlaceholder('Enter your full name').fill('nicklodeon');
    // await page.getByPlaceholder('Search products...').fill('nicklodeon');
    // await page.getByPlaceholder('Search').click();

//getByTitle elements
    // await expect(page.getByTitle('Tooltip text')).toHaveText('This text has a tooltip ');
   
   
//Dynamic button
    // const butt = await page.getByRole("button",{name:'START'});
    // await butt.click();
    // const stop = await page.getByRole("button",{name:'STOP'});
    
//Simple alert
    
    // await page.getByText('Simple Alert').click();    
    
    // 
    // page.on('dialog',dialog => dialog.reject());
    // await page.getByRole('button',{name:'Confirmation Alert'}).click();
   
// handling new tab   
    // const page2 = await Promise.all([
    //     context.waitForEvent('page'),
    //     await page.getByText('New Tab').click()
    // ]);
    //     

// handling window pop up
    await page.getByText('Popup Windows').click();
    await page.waitForTimeout(3000);
});