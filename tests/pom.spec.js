const{test, expect}=require('@playwright/test');
const{LoginPage} = require('../pageobjects/LoginPage');
const{DashboardPage} = require('../pageobjects/DashboardPage');

test('Buying a Product', async({page})=>{
const email = 'nihal123@yopmail.com';
const password = 'Test@123';
const productName = 'iphone 13 pro';
const loginpage = new LoginPage(page);
await loginpage.goto();
await loginpage.validlogin(email,password);

const Dashboard = new DashboardPage(page);
await Dashboard.searchProduct(productName);
await Dashboard.GotoCart();

});