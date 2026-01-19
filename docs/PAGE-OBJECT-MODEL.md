# Page Object Model (POM) - Playwright Modern Framework

This document explains the Page Object Model (POM) used in the Playwright Modern Framework. The POM pattern makes tests easier to maintain, more readable, and scalable for large automation suites.

---

# 1. What Is Page Object Model?
Page Object Model (POM) is a design pattern that creates an abstraction layer between test scripts and the UI of the application.

Instead of writing locators and actions directly inside your test files, POM stores them inside dedicated classes called **Page Objects**.

This gives you:
- Cleaner test scripts
- Centralized UI logic
- Better maintainability
- Less duplication

---

# 2. Why Use POM?
POM provides multiple benefits:

## ✔ Maintainability
If a locator changes, you update it **once** in the page object — not in every test.

## ✔ Reusability
Common UI flows like login, navigation, and form submission can be reused across test cases.

## ✔ Readability
Test files become much cleaner and focus only on test logic.

## ✔ Scalability
Large projects with hundreds of tests become easier to manage.

---

# 3. Folder Structure for Page Objects

```
src/
  pages/
    LoginPage.ts
    DashboardPage.ts
    SettingsPage.ts
```

Each file represents a single page or component in the application.

---

# 4. Example of a Page Object

Below is a clean and simple example of a Page Object using Playwright + TypeScript.

```ts
import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.page.getByLabel('Username').fill(username);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: /sign in/i }).click();
  }

  async expectLoggedIn(name: string) {
    await expect(this.page.getByText(new RegExp(name, 'i'))).toBeVisible();
  }
}
```

---

# 5. How to Use a Page Object in Tests

This is how you call the page object inside a test file:

```ts
import { test } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';

test('user can log in', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login('demo', 'password');
  await login.expectLoggedIn('John');
});
```

Tests now focus only on the **WHAT**, not the **HOW**.
- WHAT: *Login as demo user*
- HOW: *Handled inside LoginPage.ts*

---

# 6. Best Practices for POM

## ✔ One page = one class
Do not mix multiple pages inside a single file.

## ✔ Use meaningful method names
Avoid generic method names like `clickButton()`.
Use descriptive actions like:
- `openSettings()`
- `addToCart()`
- `submitForm()`

## ✔ Keep selectors private
Expose only actions, not selectors.

## ✔ Keep methods short
Each method should perform **one action** or **one meaningful flow**.

## ✔ Avoid assertions inside Page Objects
Except for UI validations like:
- Checking logged-in status
- URL validation

Main assertions belong in the tests unless they directly relate to the page.

---

# 7. Component Objects (Advanced)

In large applications, components repeat across multiple pages:
- Navigation bar
- Footer
- Side menu
- Search bar

You can create reusable component objects:

```
src/pages/components/NavBar.ts
src/pages/components/SideMenu.ts
```

Then include them inside page objects or directly in tests.

---

# 8. Summary

Page Object Model (POM):
- Makes UI automation more stable
- Reduces duplication
- Makes tests easier to understand
- Helps large teams maintain automated suites

This pattern is the backbone of the Playwright Modern Framework, ensuring clean, modular, scalable automation.

---
# End of PAGE OBJECT MODEL documentation
