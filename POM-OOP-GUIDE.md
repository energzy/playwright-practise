# 📚 POM Framework with OOP Concepts - Complete Guide

## 🎯 What is Page Object Model (POM)?

**Page Object Model** is a design pattern where each web page is represented as a class. All the page elements and actions on that page are defined in the class.

### ✅ Benefits:
- **Code Reusability**: Write once, use everywhere
- **Easy Maintenance**: Change in one place reflects everywhere
- **Readability**: Tests are easy to read and understand
- **Separation of Concerns**: Test logic separate from page logic

---

## 🔷 OOP Concepts Used in This Framework

### 1️⃣ **ENCAPSULATION** 🔒

**Definition**: Bundling data (variables) and methods (functions) together in a single unit (class), and restricting direct access to some of the object's components.

**Real-world analogy**: Like a capsule - medicine is inside, you don't see what's inside, you just take it.

#### ✨ Where Used in Framework:

**LoginPage.js**:
```javascript
class LoginPage {
    constructor(page) {
        this.page = page;
        // ENCAPSULATION: These locators are private to this class
        this.emailInput = page.locator('[type="email"]');
        this.passwordInput = page.locator('[type="password"]');
        this.loginButton = page.locator('#login');
    }

    // Public method - users access this, not the locators directly
    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
```

#### 💡 Benefits:
- Test doesn't know HOW login works (locators are hidden)
- Test just calls `login(email, password)` - simple!
- If locator changes, only update LoginPage class
- Data (locators) and behavior (methods) are bundled together

---

### 2️⃣ **ABSTRACTION** 🎭

**Definition**: Hiding complex implementation details and showing only essential features to the user.

**Real-world analogy**: Like driving a car - you press accelerator to go faster. You don't need to know about fuel injection, combustion, etc.

#### ✨ Where Used in Framework:

**DashboardPage.js**:
```javascript
// ABSTRACTION: Complex logic hidden behind simple method
async searchAndAddProduct(productName) {
    await this.waitForProductsToLoad();
    const count = await this.products.count();
    
    // Complex loop logic hidden from test
    for (let i = 0; i < count; i++) {
        const productText = await this.products.nth(i).locator('b').textContent();
        if (productText === productName) {
            await this.products.nth(i).locator("text=Add To Cart").click();
            break;
        }
    }
}
```

**In Test**:
```javascript
// Test doesn't see the complex loop - just one simple line!
await dashboardPage.searchAndAddProduct('iphone 13 pro');
```

#### 💡 Benefits:
- **Simplicity**: Test code is clean and simple
- **Hide Complexity**: No loops, conditions, waits in test
- **Maintainability**: Change implementation without changing test
- **Readability**: Test reads like plain English

---

### 3️⃣ **COMPOSITION** 🧩

**Definition**: "Has-a" relationship where one class contains objects of other classes.

**Real-world analogy**: A car HAS-A engine, HAS-A steering wheel, HAS-A brake system. Car is composed of these parts.

#### ✨ Where Used in Framework:

**POManager.js**:
```javascript
class POManager {
    constructor(page) {
        this.page = page;
        
        // COMPOSITION: POManager HAS-A LoginPage
        this.loginPage = new LoginPage(page);
        // POManager HAS-A DashboardPage
        this.dashboardPage = new DashboardPage(page);
        // POManager HAS-A CartPage
        this.cartPage = new CartPage(page);
        // POManager HAS-A CheckoutPage
        this.checkoutPage = new CheckoutPage(page);
    }
    
    // Getter methods to access composed objects
    getLoginPage() { return this.loginPage; }
    getDashboardPage() { return this.dashboardPage; }
    getCartPage() { return this.cartPage; }
    getCheckoutPage() { return this.checkoutPage; }
}
```

**In Test**:
```javascript
// Create ONE manager that contains ALL page objects
const poManager = new POManager(page);

// Access individual pages through manager
const loginPage = poManager.getLoginPage();
const dashboardPage = poManager.getDashboardPage();
```

#### 💡 Benefits:
- **Single Responsibility**: One manager for all pages
- **Easy Initialization**: Create one object, get all pages
- **Centralized Management**: All page objects in one place
- **Scalability**: Easy to add new pages

---

### 4️⃣ **CONSTRUCTOR** 🏗️

**Definition**: Special method automatically called when creating a new object. Used to initialize object's properties.

**Real-world analogy**: Like a factory setup - when you start a new factory, you install machines, set up workstations, etc.

#### ✨ Where Used in Framework:

**Every Page Class**:
```javascript
class LoginPage {
    // CONSTRUCTOR - called when: new LoginPage(page)
    constructor(page) {
        // 'this' refers to the current object being created
        this.page = page;
        this.emailInput = page.locator('[type="email"]');
        this.passwordInput = page.locator('[type="password"]');
        this.loginButton = page.locator('#login');
    }
}

// When you do this:
const loginPage = new LoginPage(page);
// Constructor runs automatically and sets up all locators!
```

#### 💡 Benefits:
- **Automatic Initialization**: No need to manually set up each locator
- **Clean Code**: All setup in one place
- **Consistent State**: Object is always properly initialized

---

## 📂 Framework Structure

```
PlaywrightUdemy/
├── pages/                          # Page Object classes
│   ├── LoginPage.js               # Login page actions & locators
│   ├── DashboardPage.js           # Dashboard/Products page
│   ├── CartPage.js                # Shopping cart page
│   ├── CheckoutPage.js            # Checkout/Payment page
│   └── POManager.js               # Page Object Manager (Composition)
├── tests/
│   ├── ecomm.spec.js              # Original test (before POM)
│   └── ecomm-pom.spec.js          # Refactored test (with POM)
└── POM-OOP-GUIDE.md               # This documentation
```

---

## 🔄 How Each Class Works

### 📄 **LoginPage.js**

**Purpose**: Handle all login-related actions

**OOP Concepts**:
- ✅ **Encapsulation**: Locators are private, methods are public
- ✅ **Constructor**: Initializes page and locators

**Methods**:
- `goTo()`: Navigate to login page
- `login(email, password)`: Perform login

**Usage**:
```javascript
const loginPage = new LoginPage(page);
await loginPage.goTo();
await loginPage.login('user@test.com', 'password123');
```

---

### 📄 **DashboardPage.js**

**Purpose**: Handle product browsing and selection

**OOP Concepts**:
- ✅ **Encapsulation**: Product locators hidden
- ✅ **Abstraction**: Complex search logic simplified
- ✅ **Constructor**: Sets up product-related locators

**Methods**:
- `waitForProductsToLoad()`: Wait for products to appear
- `getAllProductTitles()`: Get all product names (for debugging)
- `searchAndAddProduct(productName)`: Find and add product to cart
- `navigateToCart()`: Go to shopping cart

**Usage**:
```javascript
const dashboardPage = new DashboardPage(page);
await dashboardPage.searchAndAddProduct('iphone 13 pro');
await dashboardPage.navigateToCart();
```

---

### 📄 **CartPage.js**

**Purpose**: Handle cart verification and checkout

**OOP Concepts**:
- ✅ **Encapsulation**: Cart locators bundled together
- ✅ **Abstraction**: Verification logic simplified

**Methods**:
- `verifyProductInCart(productName)`: Check if product exists
- `proceedToCheckout()`: Go to checkout page

**Usage**:
```javascript
const cartPage = new CartPage(page);
const isPresent = await cartPage.verifyProductInCart('iphone 13 pro');
expect(isPresent).toBeTruthy();
await cartPage.proceedToCheckout();
```

---

### 📄 **CheckoutPage.js**

**Purpose**: Handle payment form filling

**OOP Concepts**:
- ✅ **Encapsulation**: All payment fields in one class
- ✅ **Abstraction**: Multiple form fields filled with one method

**Methods**:
- `fillPaymentDetails(paymentData)`: Fill entire payment form
- `getEmailValue()`: Get pre-filled email

**Usage**:
```javascript
const checkoutPage = new CheckoutPage(page);
await checkoutPage.fillPaymentDetails({
    cardNumber: '123456789123',
    cvv: '123',
    cardholderName: 'John Doe',
    month: '10',
    year: '27'
});
```

---

### 📄 **POManager.js** (Most Important!)

**Purpose**: Central manager for all page objects

**OOP Concepts**:
- ✅ **Composition**: Contains all page objects
- ✅ **Encapsulation**: Manages page object creation
- ✅ **Constructor**: Creates all page objects at once

**Methods**:
- `getLoginPage()`: Access login page object
- `getDashboardPage()`: Access dashboard page object
- `getCartPage()`: Access cart page object
- `getCheckoutPage()`: Access checkout page object

**Usage**:
```javascript
// Create ONE manager
const poManager = new POManager(page);

// Get ALL page objects through manager
const loginPage = poManager.getLoginPage();
const dashboardPage = poManager.getDashboardPage();
const cartPage = poManager.getCartPage();
const checkoutPage = poManager.getCheckoutPage();
```

---

## 🆚 Before vs After Comparison

### ❌ **BEFORE (Original ecomm.spec.js)**:

```javascript
test('Login into ecomm site', async({page})=> {
    const email = 'nihal123@yopmail.com';
    const productName='iphone 13 pro';
    const products = await page.locator(".card-body")
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('[type="email"]').fill(email);
    await page.locator('[type="password"]').fill('Test@123');
    await page.locator('#login').click();
    // ... 40 more lines of locators and logic mixed together
});
```

**Problems**:
- ❌ Locators mixed with test logic
- ❌ Hard to read and understand
- ❌ Cannot reuse code
- ❌ Difficult to maintain
- ❌ If UI changes, need to update test

---

### ✅ **AFTER (ecomm-pom.spec.js)**:

```javascript
test('E2E Test - Order Product using POM Framework', async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();
    
    // Clean, readable test steps
    await loginPage.goTo();
    await loginPage.login(email, password);
    await dashboardPage.searchAndAddProduct(productName);
    await dashboardPage.navigateToCart();
    // ... clean, simple method calls
});
```

**Benefits**:
- ✅ Clean, readable code
- ✅ Test reads like plain English
- ✅ Reusable page methods
- ✅ Easy to maintain
- ✅ If UI changes, only update page class

---

## 🚀 How to Run

### Run Original Test:
```bash
npx playwright test tests/ecomm.spec.js --headed
```

### Run POM Test:
```bash
npx playwright test tests/ecomm-pom.spec.js --headed
```

### Run with Debug:
```bash
npx playwright test tests/ecomm-pom.spec.js --debug
```

---

## 📊 OOP Principles Summary

| Principle | What It Does | Where Used | Benefit |
|-----------|--------------|------------|---------|
| **Encapsulation** | Bundles data & methods together | All page classes | Hide complexity, protect data |
| **Abstraction** | Hides implementation details | searchAndAddProduct(), fillPaymentDetails() | Simplify test code |
| **Composition** | "Has-a" relationship | POManager | Centralized management |
| **Constructor** | Initialize objects | All classes | Automatic setup |

---

## 🎓 Key Takeaways

1. **Encapsulation** = Bundling related stuff together and hiding details
2. **Abstraction** = Simplifying complex operations
3. **Composition** = Building complex objects from simpler ones
4. **Constructor** = Automatic initialization when creating objects
5. **POM** = Separating page logic from test logic

---

## 🔮 Next Steps

1. ✅ Run the POM test and see the difference
2. ✅ Try adding a new page (e.g., OrderConfirmationPage)
3. ✅ Create more tests reusing existing page objects
4. ✅ Practice writing clean, maintainable test code

---

## 📞 Questions to Ask Yourself

1. What is encapsulation? Can you give an example from this framework?
2. How does abstraction make test code cleaner?
3. What is the advantage of POManager (composition)?
4. Why do we use constructors?
5. What happens if a locator changes in LoginPage?

---

**Happy Learning! 🎉**

Remember: Good code is not about being clever, it's about being **clear, maintainable, and reusable**!
