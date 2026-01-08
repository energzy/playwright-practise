const { expect } = require('@playwright/test');

class exchangePhone
{
    constructor(page)
    {
        this.page = page;
        this.popupWindow = page.locator('#container');
        this.deviceBrand = page.locator('div.qinsvQ').filter({ hasText: 'Apple' }).first();
        this.deviceName = page.locator('label[for*="Apple~Iphone 11 Pro Max"]');
        this.nextButton = page.getByRole("button",{name:'Next'});
        this.conditionOfDevice = page.locator('label[for*="flawless"]');
        this.nextButton2 = page.getByRole("button",{name:'Next'});
        this.confirmEx = page.getByRole("button",{name:'Confirm Exchange'});
        this.selectInsurance = page.locator('label.BMOCJ3.PrJdDU').nth(2);
        this.addCart = page.locator('button.dSM5Ub.nfN6Yx.gLWbjD.KcXDCU').first();
        this.zip = page.locator('.EzphWp');
        this.placeOrderButton = page.locator('.dSM5Ub.JMrpad.KcXDCU');
        this.email = page.locator('input[type="text"]');
        this.verify = page.locator('button[type="submit"]');
        this.phone = page.locator("//input[@class='c3Bd2c XnemW5']");



    }

    async placeOrder()
    {
        const window = this.popupWindow;
        await expect(window).toBeVisible();
        const appleoptions = this.deviceBrand;
        await appleoptions.waitFor({state:'visible'});
        await appleoptions.click();



        await this.deviceName.click();
        await this.nextButton.click();
        await this.conditionOfDevice.click();
        await this.nextButton2.click();
        await this.confirmEx.click();
        await this.selectInsurance.click();
        await this.addCart.click();
        await expect(this.zip).toHaveText('Shahjahanpur - 242001');
        await this.placeOrderButton.click();
        await this.page.waitForLoadState('networkidle');
        await this.email.fill('hellotestingsf@gmail.com');
        await this.verify.click();
        await this.phone.fill('8447996019');
        await this.page.waitForTimeout(2000);





    }
}
module.exports ={exchangePhone};