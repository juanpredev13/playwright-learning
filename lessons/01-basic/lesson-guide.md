# Lesson 01: Basic Navigation and Assertions

## Overview

This lesson introduces the fundamental concepts of Playwright testing: navigating to web pages, finding elements, and making assertions about page content. These are the building blocks for all browser automation.

## Learning Objectives

- Navigate to URLs using `page.goto()`
- Verify page titles and URLs
- Find elements using role-based and text-based selectors
- Make basic assertions about element visibility and attributes
- Understand browser context management (reload, back, forward)

## Key Concepts

### 1. Page Navigation

```javascript
await page.goto('https://playwright.dev');
```

**What it does**: Loads a URL in the browser and waits for the page to be ready.

**When to use**:
- Starting a new test
- Navigating between pages in your application
- Testing different URLs

**Best practices**:
- Use full URLs (including protocol)
- Let Playwright's auto-waiting handle page load
- No need for manual `sleep()` or `waitFor()` in most cases

### 2. Finding Elements by Role (Recommended)

```javascript
const heading = page.getByRole('heading', { name: 'Playwright' });
const link = page.getByRole('link', { name: 'Get started' });
```

**Why use roles**:
- More resilient to code changes
- Better accessibility (ensures proper semantic HTML)
- Easier to read and understand

**Common roles**:
- `button` - Buttons
- `link` - Anchor tags
- `heading` - H1, H2, etc.
- `textbox` - Input fields
- `checkbox` - Checkboxes
- `listitem` - List items

### 3. Finding Elements by Text

```javascript
const element = page.getByText('Welcome');
```

**When to use**:
- Finding elements by their visible text
- When role isn't specific enough
- For unique text content

### 4. Assertions

```javascript
// Page-level assertions
await expect(page).toHaveTitle('Expected Title');
await expect(page).toHaveURL('https://example.com');

// Element-level assertions
await expect(element).toBeVisible();
await expect(element).toHaveText('Welcome');
await expect(link).toHaveAttribute('href', '/path');
```

**Key assertion types**:
- `toHaveTitle()` - Check page title
- `toHaveURL()` - Check current URL (supports regex)
- `toBeVisible()` - Element is visible on screen
- `toHaveText()` - Element contains text
- `toHaveAttribute()` - Element has specific attribute

### 5. Browser Context Operations

```javascript
await page.reload();      // Refresh the page
await page.goBack();      // Navigate back
await page.goForward();   // Navigate forward
```

## Code Examples Explained

### Example 1: Basic Page Verification

```javascript
test('should navigate to a website and verify title', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page).toHaveURL('https://playwright.dev/');
});
```

**What it tests**: Ensures the page loads correctly with expected title and URL.

**Use cases**:
- Smoke testing (is the site up?)
- Verifying navigation worked
- Testing redirects

### Example 2: Finding and Verifying Elements

```javascript
test('should find and verify text content', async ({ page }) => {
  await page.goto('https://playwright.dev');

  const heading = page.getByRole('heading', {
    name: 'Playwright enables reliable end-to-end testing for modern web apps.'
  });

  await expect(heading).toBeVisible();
});
```

**What it tests**: Specific content appears on the page.

**Use cases**:
- Verify marketing copy is correct
- Check error messages display
- Confirm user-facing text

### Example 3: Link Verification

```javascript
test('should check if link exists and is visible', async ({ page }) => {
  await page.goto('https://playwright.dev');

  const getStartedLink = page.getByRole('link', { name: 'Get started' });

  await expect(getStartedLink).toBeVisible();
  await expect(getStartedLink).toHaveAttribute('href', '/docs/intro');
});
```

**What it tests**: Links are present and point to correct destinations.

**Use cases**:
- Verify navigation structure
- Test CTAs (Call-to-Action buttons)
- Ensure external links are correct

## Real-World Use Cases

### 1. Homepage Smoke Test

```javascript
test('homepage loads correctly', async ({ page }) => {
  await page.goto('https://myapp.com');

  // Verify critical elements
  await expect(page).toHaveTitle('MyApp - Home');
  await expect(page.getByRole('navigation')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
```

### 2. Login Page Validation

```javascript
test('login page has all required elements', async ({ page }) => {
  await page.goto('https://myapp.com/login');

  // Verify form elements exist
  await expect(page.getByLabel('Username')).toBeVisible();
  await expect(page.getByLabel('Password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

  // Verify forgot password link
  await expect(page.getByRole('link', { name: 'Forgot password?' })).toBeVisible();
});
```

### 3. Multi-Page Navigation Flow

```javascript
test('can navigate through site pages', async ({ page }) => {
  // Start at home
  await page.goto('https://myapp.com');
  await expect(page).toHaveURL('https://myapp.com/');

  // Go to about page
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/.*about/);

  // Use browser back button
  await page.goBack();
  await expect(page).toHaveURL('https://myapp.com/');

  // Use browser forward button
  await page.goForward();
  await expect(page).toHaveURL(/.*about/);
});
```

## Common Patterns

### Pattern 1: Verify Page Header Structure

```javascript
test('page has correct header structure', async ({ page }) => {
  await page.goto('https://myapp.com');

  const header = page.locator('header');
  await expect(header).toBeVisible();
  await expect(header.getByRole('img', { name: 'Logo' })).toBeVisible();
  await expect(header.getByRole('navigation')).toBeVisible();
});
```

### Pattern 2: Check Multiple Links

```javascript
test('footer has all required links', async ({ page }) => {
  await page.goto('https://myapp.com');

  const footer = page.locator('footer');

  const requiredLinks = ['Privacy Policy', 'Terms of Service', 'Contact'];

  for (const linkName of requiredLinks) {
    await expect(footer.getByRole('link', { name: linkName })).toBeVisible();
  }
});
```

## Best Practices

### ✅ DO

1. **Use role-based selectors when possible**
   ```javascript
   // Good
   page.getByRole('button', { name: 'Submit' })

   // Avoid
   page.locator('button.submit-btn')
   ```

2. **Use regex for flexible matching**
   ```javascript
   await expect(page).toHaveURL(/.*checkout/);
   await expect(page).toHaveTitle(/Dashboard/);
   ```

3. **Let Playwright auto-wait**
   ```javascript
   // Playwright waits automatically
   await expect(element).toBeVisible();
   ```

4. **Use specific assertions**
   ```javascript
   // Good - specific
   await expect(page).toHaveTitle('Dashboard');

   // Less good - vague
   const title = await page.title();
   expect(title.length).toBeGreaterThan(0);
   ```

### ❌ DON'T

1. **Don't use fragile CSS selectors**
   ```javascript
   // Fragile - breaks when styles change
   page.locator('div.container > div:nth-child(2) > span')
   ```

2. **Don't add manual waits unless necessary**
   ```javascript
   // Unnecessary - Playwright waits automatically
   await page.waitForTimeout(5000);
   await element.click();
   ```

3. **Don't use exact text matching when not needed**
   ```javascript
   // Too strict
   page.getByText('Welcome to our amazing application')

   // Better - more flexible
   page.getByText(/Welcome/)
   ```

## Troubleshooting

### Issue: "Element not found"

**Problem**: `toBeVisible()` fails with timeout.

**Solutions**:
1. Check if element actually exists on page
2. Verify selector is correct
3. Ensure page has loaded completely
4. Check if element is in an iframe
5. Increase timeout for slow pages:
   ```javascript
   await expect(element).toBeVisible({ timeout: 10000 });
   ```

### Issue: "Wrong URL or title"

**Problem**: Assertion fails because URL/title doesn't match.

**Solutions**:
1. Check for redirects
2. Use regex instead of exact match
3. Wait for navigation to complete:
   ```javascript
   await page.waitForURL('**/expected-path');
   ```

### Issue: "Multiple elements found"

**Problem**: Selector matches multiple elements.

**Solutions**:
1. Make selector more specific
2. Use `.first()`, `.last()`, or `.nth(index)`
3. Add additional context:
   ```javascript
   page.locator('main').getByRole('button', { name: 'Submit' })
   ```

## Exercises

### Exercise 1: Basic Verification
Create a test that verifies your favorite website has:
- A title
- A logo
- At least 3 navigation links

### Exercise 2: Navigation Flow
Test navigating from homepage → about page → contact page and back.

### Exercise 3: Link Checker
Write a test that finds all links on a page and verifies they have `href` attributes.

## Summary

In this lesson, you learned:
- ✅ How to navigate to web pages
- ✅ Finding elements using roles and text
- ✅ Making assertions about pages and elements
- ✅ Browser navigation operations
- ✅ Best practices for writing resilient tests

## Next Steps

Move to **Lesson 02: Interactions** to learn about:
- Clicking buttons and links
- Typing into input fields
- Handling forms
- Mouse and keyboard interactions
