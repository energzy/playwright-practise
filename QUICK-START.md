# 📋 Quick Start Guide - POM Framework

## 🚀 Getting Started in 5 Minutes

### Step 1: Understand the Structure
```
pages/
├── LoginPage.js       → Handles login
├── DashboardPage.js   → Handles product selection
├── CartPage.js        → Handles cart verification
├── CheckoutPage.js    → Handles payment
└── POManager.js       → Manages all pages

tests/
├── ecomm.spec.js      → Old test (before POM)
└── ecomm-pom.spec.js  → New test (with POM) ✨
```

---

## 📝 How to Write a Test Using POM

### Template:
```javascript
const { test, expect } = require('@playwright/test');
const POManager = require('../pages/POManager');

test('Your test name', async ({ page }) => {
    // 1. Create manager
    const poManager = new POManager(page);
    
    // 2. Get page objects
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();
    const cartPage = poManager.getCartPage();
    const checkoutPage = poManager.getCheckoutPage();
    
    // 3. Use page methods (clean and simple!)
    await loginPage.goTo();
    await loginPage.login('email@test.com', 'password');
    await dashboardPage.searchAndAddProduct('product name');
    await dashboardPage.navigateToCart();
    
    // 4. Add assertions
    const isPresent = await cartPage.verifyProductInCart('product name');
    expect(isPresent).toBeTruthy();
    
    // 5. Continue with more actions
    await cartPage.proceedToCheckout();
    await checkoutPage.fillPaymentDetails({
        cardNumber: '1234567890123',
        cvv: '123',
        cardholderName: 'Your Name',
        month: '10',
        year: '27'
    });
});
```

---

## 🎯 Key Methods Available

### LoginPage
```javascript
await loginPage.goTo();
await loginPage.login(email, password);
```

### DashboardPage
```javascript
await dashboardPage.getAllProductTitles();  // Returns array
await dashboardPage.searchAndAddProduct(productName);
await dashboardPage.navigateToCart();
```

### CartPage
```javascript
const isVisible = await cartPage.verifyProductInCart(productName);
await cartPage.proceedToCheckout();
```

### CheckoutPage
```javascript
await checkoutPage.fillPaymentDetails({
    cardNumber: '...',
    cvv: '...',
    cardholderName: '...',
    coupon: '...',  // Optional
    month: '...',
    year: '...'
});
const email = await checkoutPage.getEmailValue();
```

---

## 🔧 How to Run Tests

### Run POM Test:
```bash
npx playwright test tests/ecomm-pom.spec.js
```

### Run with Browser Visible:
```bash
npx playwright test tests/ecomm-pom.spec.js --headed
```

### Run in Debug Mode:
```bash
npx playwright test tests/ecomm-pom.spec.js --debug
```

### Run Both Tests (compare):
```bash
npx playwright test tests/ecomm.spec.js tests/ecomm-pom.spec.js --headed
```

---

## 🧩 OOP Concepts - Simple Explanation

### 1. Encapsulation 🔒
**What**: Keeping locators and methods together in a class

**Example**:
```javascript
class LoginPage {
    constructor(page) {
        this.emailInput = page.locator('[type="email"]');  // Hidden
    }
    
    async login(email, password) {  // Visible to test
        await this.emailInput.fill(email);
    }
}
```
**Benefit**: Test doesn't see locators, just uses `login()` method

---

### 2. Abstraction 🎭
**What**: Hiding complex logic behind simple methods

**Example**:
```javascript
// Complex logic hidden inside:
async searchAndAddProduct(productName) {
    const count = await this.products.count();
    for (let i = 0; i < count; i++) {
        if (await this.products.nth(i).locator('b').textContent() === productName) {
            await this.products.nth(i).locator("text=Add To Cart").click();
            break;
        }
    }
}

// Test just calls:
await dashboardPage.searchAndAddProduct('iphone 13 pro');
```
**Benefit**: One simple line instead of 7 complex lines

---

### 3. Composition 🧩
**What**: One class contains other classes (HAS-A relationship)

**Example**:
```javascript
class POManager {
    constructor(page) {
        this.loginPage = new LoginPage(page);      // HAS-A
        this.dashboardPage = new DashboardPage(page);  // HAS-A
        this.cartPage = new CartPage(page);        // HAS-A
    }
}
```
**Benefit**: Create 1 object, get all page objects

---

### 4. Constructor 🏗️
**What**: Automatic setup when creating an object

**Example**:
```javascript
class LoginPage {
    constructor(page) {  // Runs automatically
        this.page = page;
        this.emailInput = page.locator('[type="email"]');
    }
}

// When you do this:
const loginPage = new LoginPage(page);
// Constructor runs automatically! ✅
```
**Benefit**: No manual setup needed

---

## ✅ Checklist - Do You Understand?

- [ ] I know what POM (Page Object Model) is
- [ ] I understand Encapsulation (bundling data & methods)
- [ ] I understand Abstraction (hiding complexity)
- [ ] I understand Composition (HAS-A relationship)
- [ ] I understand Constructor (automatic initialization)
- [ ] I can create a POManager object
- [ ] I can get page objects from POManager
- [ ] I can write a test using page methods
- [ ] I know the benefits of POM over regular tests
- [ ] I can run and debug POM tests

---

## 🎯 Practice Exercises

### Exercise 1: Run Tests
1. Run `ecomm.spec.js` (old test)
2. Run `ecomm-pom.spec.js` (POM test)
3. Compare the code - see the difference?

### Exercise 2: Modify Test
1. Open `ecomm-pom.spec.js`
2. Change product name to `'ZARA COAT 3'`
3. Run the test - see how easy it is?

### Exercise 3: Add Logging
1. Open `DashboardPage.js`
2. Add `console.log('Adding product to cart...')` in `searchAndAddProduct()`
3. Run test and see the log

### Exercise 4: Create New Test
1. Create a new file `tests/login-only.spec.js`
2. Use POManager and LoginPage
3. Write a test that only logs in
4. Run your test

---

## 📚 Additional Resources

### Read These Guides:
1. **POM-OOP-GUIDE.md** - Detailed explanation of OOP concepts
2. **POM-VISUAL-GUIDE.md** - Visual diagrams and comparisons
3. **This file** - Quick reference

### Files to Study:
1. Start with `LoginPage.js` (simplest)
2. Then `DashboardPage.js` (more complex)
3. Then `POManager.js` (composition)
4. Finally `ecomm-pom.spec.js` (how it all works together)

---

## 🆘 Common Questions

### Q: Why use POManager instead of creating page objects directly?
**A**: POManager uses **composition** - create one object, get all pages. Cleaner and easier to manage.

### Q: What if a locator changes?
**A**: Just update the page class (e.g., LoginPage.js). Test doesn't need to change! This is **encapsulation** benefit.

### Q: Can I use page methods in multiple tests?
**A**: Yes! That's the power of **reusability**. Write once, use everywhere.

### Q: Do I need to understand all OOP concepts to use POM?
**A**: Not initially. Start using it, you'll understand concepts gradually through practice.

### Q: How do I add a new page?
**A**: 
1. Create new page class in `pages/` folder
2. Add it to POManager
3. Use it in your test

---

## 🎉 You're Ready!

You now have:
- ✅ A working POM framework
- ✅ Understanding of OOP concepts
- ✅ Clean, maintainable test code
- ✅ Reusable page objects

**Next Step**: Start writing your own tests using this framework! 🚀

---

## 📞 Need Help?

1. **Review the guides**: POM-OOP-GUIDE.md and POM-VISUAL-GUIDE.md
2. **Check the code**: Look at existing page classes
3. **Run examples**: Compare ecomm.spec.js vs ecomm-pom.spec.js
4. **Practice**: Create small tests to build confidence

**Happy Testing! 🎊**
