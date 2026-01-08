class LoginPage{

    constructor(page)
    {
        this.page=page;
        this.username = page.locator('[type="email"]');
        this.password = page.locator('[type="password"]');
        this.signinbutton = page.locator('#login');
    }

    async validlogin(email,password)
    {
        await this.username.fill(email);
        await this.password.fill(password);
        await this.signinbutton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async goto()
    {
        await this.page.goto('https://rahulshettyacademy.com/client');

    }    

}
module.exports = {LoginPage};