class DashboardPage{
    constructor(page)
    {
        this.products = page.locator(".card-body");
        this.titles = page.locator('.card-body b');
        this.cart = page.locator('[routerlink = "/dashboard/cart"]');
    }

    async searchProduct(productName)
    {
        // await page.locator(".card-body").first().waitFor();
        const productText = await this.titles.allTextContents();
        console.log(productText);
        const count = await this.products.count();
        console.log(count);
        for (let i=0; i<count; ++i)
        {
            if (await this.products.nth(i).locator('b').textContent() === productName)
            {
                await this.products.nth(i).locator("text =Add To Cart").click();
                break;
            }
        }
    }
    async GotoCart()
    {
        await this.cart.click();
    }
}
module.exports = {DashboardPage};
