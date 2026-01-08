class ProductScreen{

    constructor(page2)
    {
        this.page = page2;
        this.color = page2.locator('#swatch-1-color');
        this.storage = page2.locator('#swatch-1-storage');
        this.pinCode = page2.getByPlaceholder('Enter Delivery Pincode');
        this.checkValid = page2.locator('.ZnqmN2');
        this.purchaseOption = page2.getByText('Buy with Exchange');
    }

    async ProductSpecifications (zip)
    {
        await this.color.click();
        await this.storage.click();
        await this.page.waitForLoadState('networkidle');
        await this.pinCode.fill(zip);
        await this.checkValid.click();
        await this.page.waitForLoadState('networkidle');
        await this.purchaseOption.click();
    }

}
module.exports = {ProductScreen};