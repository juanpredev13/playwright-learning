# Lesson 02: User Interactions

## Overview

This lesson covers how to simulate user interactions with web pages: clicking, typing, selecting options, hovering, and more. You'll learn to interact with various form elements and UI components.

## Learning Objectives

- Click buttons and links
- Type into text fields
- Handle keyboard events and special keys
- Work with checkboxes and radio buttons
- Select options from dropdowns
- Perform hover actions
- Drag and drop elements
- Upload files

## Key Concepts

### 1. Clicking Elements

```javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

**Click variants**:
- `click()` - Standard click
- `dblclick()` - Double click
- `click({ button: 'right' })` - Right click (context menu)
- `click({ clickCount: 3 })` - Triple click

**When to use**:
- Submitting forms
- Navigating links
- Toggling UI elements
- Opening menus

### 2. Typing and Input

```javascript
await page.getByLabel('Username').fill('myusername');
await page.getByLabel('Search').pressSequentially('search term', { delay: 100 });
```

**Methods**:
- `fill()` - Fast, replaces all text (recommended)
- `pressSequentially()` - Types character by character (for special behavior)
- `clear()` - Clears the input

**When to use**:
- Filling forms
- Search functionality
- Text editors
- Chat applications

### 3. Keyboard Events

```javascript
await page.getByLabel('Password').press('Enter');
await page.keyboard.press('Control+A');
```

**Special keys**:
- `Enter`, `Tab`, `Escape`
- `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`
- `Backspace`, `Delete`
- `Control+C`, `Control+V` (combinations)

### 4. Checkboxes and Radio Buttons

```javascript
await page.getByRole('checkbox', { name: 'Accept terms' }).check();
await page.getByRole('checkbox', { name: 'Newsletter' }).uncheck();
```

**Methods**:
- `check()` - Check the box
- `uncheck()` - Uncheck the box
- `setChecked(true/false)` - Set to specific state

### 5. Dropdowns

```javascript
await page.getByLabel('Country').selectOption('USA');
await page.getByLabel('Size').selectOption({ label: 'Medium' });
await page.getByLabel('Color').selectOption({ value: 'blue' });
```

**Selection methods**:
- By value: `selectOption('value')`
- By label: `selectOption({ label: 'Text' })`
- By index: `selectOption({ index: 2 })`
- Multiple: `selectOption(['option1', 'option2'])`

### 6. Hover Actions

```javascript
await page.getByRole('button', { name: 'Menu' }).hover();
```

**When to use**:
- Testing tooltips
- Dropdown menus
- Hover effects
- Hidden elements that appear on hover

### 7. Drag and Drop

```javascript
await source.dragTo(target);
```

**Use cases**:
- Reordering lists
- Moving items between containers
- File uploads via drag
- Canvas interactions

### 8. File Uploads

```javascript
await page.getByLabel('Upload file').setInputFiles('path/to/file.pdf');
await page.getByLabel('Upload').setInputFiles({
  name: 'file.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('file content')
});
```

## Code Examples Explained

### Example 1: Login Form

```javascript
test('should type into input fields', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.getByLabel('Username').fill('tomsmith');
  await page.getByLabel('Password').fill('SuperSecretPassword!');

  await expect(page.getByLabel('Username')).toHaveValue('tomsmith');
  await expect(page.getByLabel('Password')).toHaveValue('SuperSecretPassword!');
});
```

**What it demonstrates**: Basic form field interaction and value verification.

**Real-world use cases**:
- Login flows
- Registration forms
- Profile updates
- Search functionality

### Example 2: Context Menu (Right Click)

```javascript
test('should right click (context menu)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/context_menu');

  await page.locator('#hot-spot').click({ button: 'right' });

  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('You selected a context menu');
    await dialog.accept();
  });
});
```

**What it demonstrates**: Right-click actions and handling JavaScript alerts.

**Real-world use cases**:
- Context menus in applications
- Custom right-click behaviors
- Copy/paste operations

### Example 3: Checkbox Handling

```javascript
test('should check and uncheck checkboxes', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkbox = page.locator('input[type="checkbox"]').first();

  await checkbox.check();
  await expect(checkbox).toBeChecked();

  await checkbox.uncheck();
  await expect(checkbox).not.toBeChecked();
});
```

**What it demonstrates**: Checkbox state management.

**Real-world use cases**:
- Terms and conditions
- Feature toggles
- Filter selections
- Multi-select lists

### Example 4: Dropdown Selection

```javascript
test('should select from dropdown', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  const dropdown = page.locator('#dropdown');

  await dropdown.selectOption('1');
  await expect(dropdown).toHaveValue('1');

  await dropdown.selectOption({ label: 'Option 2' });
  await expect(dropdown).toHaveValue('2');
});
```

**What it demonstrates**: Different ways to select dropdown options.

**Real-world use cases**:
- Country/state selectors
- Category filters
- Date/time pickers (simple ones)
- Configuration options

## Real-World Use Cases

### 1. Complete Login Flow

```javascript
test('complete login and navigate', async ({ page }) => {
  await page.goto('https://myapp.com/login');

  // Fill credentials
  await page.getByLabel('Email').fill('user@example.com');
  await page.getByLabel('Password').fill('password123');

  // Check "Remember me"
  await page.getByRole('checkbox', { name: 'Remember me' }).check();

  // Submit with Enter key
  await page.getByLabel('Password').press('Enter');

  // Verify logged in
  await expect(page).toHaveURL(/.*dashboard/);
  await expect(page.getByText('Welcome back')).toBeVisible();
});
```

### 2. E-commerce Product Filter

```javascript
test('filter products by category and price', async ({ page }) => {
  await page.goto('https://shop.com/products');

  // Select category
  await page.getByLabel('Category').selectOption('Electronics');

  // Set price range
  await page.getByLabel('Min Price').fill('100');
  await page.getByLabel('Max Price').fill('500');

  // Check filters
  await page.getByRole('checkbox', { name: 'Free Shipping' }).check();
  await page.getByRole('checkbox', { name: 'In Stock' }).check();

  // Apply filters
  await page.getByRole('button', { name: 'Apply Filters' }).click();

  // Verify results
  await expect(page.getByText(/\d+ products found/)).toBeVisible();
});
```

### 3. File Upload with Validation

```javascript
test('upload profile picture', async ({ page }) => {
  await page.goto('https://myapp.com/profile');

  // Click upload area
  await page.getByText('Upload Profile Picture').click();

  // Set file
  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles({
    name: 'avatar.jpg',
    mimeType: 'image/jpeg',
    buffer: Buffer.from('fake-image-data')
  });

  // Submit
  await page.getByRole('button', { name: 'Save' }).click();

  // Verify success
  await expect(page.getByText('Profile updated successfully')).toBeVisible();
});
```

### 4. Drag and Drop Reordering

```javascript
test('reorder todo items', async ({ page }) => {
  await page.goto('https://myapp.com/todos');

  const firstItem = page.getByRole('listitem').first();
  const lastItem = page.getByRole('listitem').last();

  // Get initial text
  const firstText = await firstItem.textContent();

  // Drag first to last position
  await firstItem.dragTo(lastItem);

  // Verify order changed
  const newLastItem = page.getByRole('listitem').last();
  await expect(newLastItem).toHaveText(firstText);
});
```

## Common Patterns

### Pattern 1: Search with Autocomplete

```javascript
test('use search with autocomplete', async ({ page }) => {
  await page.goto('https://myapp.com');

  const searchBox = page.getByPlaceholder('Search...');

  // Type slowly to trigger autocomplete
  await searchBox.pressSequentially('play', { delay: 100 });

  // Wait for suggestions
  await page.waitForSelector('.autocomplete-suggestion');

  // Click first suggestion
  await page.locator('.autocomplete-suggestion').first().click();

  // Verify navigation
  await expect(page).toHaveURL(/.*search/);
});
```

### Pattern 2: Multi-Step Form

```javascript
test('complete multi-step form', async ({ page }) => {
  await page.goto('https://myapp.com/signup');

  // Step 1: Personal Info
  await page.getByLabel('First Name').fill('John');
  await page.getByLabel('Last Name').fill('Doe');
  await page.getByRole('button', { name: 'Next' }).click();

  // Step 2: Account Details
  await page.getByLabel('Email').fill('john@example.com');
  await page.getByLabel('Password').fill('SecurePass123!');
  await page.getByRole('button', { name: 'Next' }).click();

  // Step 3: Preferences
  await page.getByRole('checkbox', { name: 'Newsletter' }).check();
  await page.getByLabel('Country').selectOption('USA');
  await page.getByRole('button', { name: 'Complete' }).click();

  // Verify completion
  await expect(page.getByText('Welcome, John!')).toBeVisible();
});
```

### Pattern 3: Keyboard Navigation

```javascript
test('navigate form with keyboard', async ({ page }) => {
  await page.goto('https://myapp.com/form');

  // Focus first field
  await page.getByLabel('Name').focus();
  await page.keyboard.type('John Doe');

  // Tab to next field
  await page.keyboard.press('Tab');
  await page.keyboard.type('john@example.com');

  // Tab and select dropdown
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  // Submit with Enter
  await page.keyboard.press('Enter');
});
```

## Best Practices

### ✅ DO

1. **Use `fill()` for most text inputs**
   ```javascript
   // Fast and reliable
   await page.getByLabel('Search').fill('keyword');
   ```

2. **Use `getByLabel()` for form fields**
   ```javascript
   // Accessible and clear
   await page.getByLabel('Email').fill('test@example.com');
   ```

3. **Check state before toggling**
   ```javascript
   // Use check/uncheck instead of click for clarity
   await checkbox.check(); // Always checks
   await checkbox.uncheck(); // Always unchecks
   ```

4. **Handle dialogs before triggering**
   ```javascript
   // Set up listener BEFORE action
   page.on('dialog', dialog => dialog.accept());
   await page.click('button');
   ```

### ❌ DON'T

1. **Don't use `type()` unless needed**
   ```javascript
   // Slow - types character by character
   await page.type('input', 'text');

   // Better - instant
   await page.fill('input', 'text');
   ```

2. **Don't click checkboxes**
   ```javascript
   // Unclear intent
   await checkbox.click();

   // Clear and explicit
   await checkbox.check();
   ```

3. **Don't forget to handle async dialogs**
   ```javascript
   // This might fail
   await button.click(); // Opens alert
   await page.getByText('Next').click(); // Blocked by alert

   // Handle first
   page.on('dialog', dialog => dialog.accept());
   await button.click();
   ```

## Troubleshooting

### Issue: Click not working

**Solutions**:
1. Ensure element is visible: `await element.waitFor({ state: 'visible' })`
2. Check if element is covered by another element
3. Try scrolling into view: `await element.scrollIntoViewIfNeeded()`
4. Use `force: true` (last resort): `await element.click({ force: true })`

### Issue: Text not appearing in input

**Solutions**:
1. Clear first: `await input.clear()`
2. Check if field is readonly: `await expect(input).toBeEditable()`
3. Try `pressSequentially()` instead of `fill()`

### Issue: Dropdown not selecting

**Solutions**:
1. Wait for options to load
2. Try different selection methods (value vs label)
3. Check if it's a custom dropdown (not `<select>`)

## Exercises

### Exercise 1: Form Completion
Create a test that fills out a contact form with all field types.

### Exercise 2: Shopping Cart
Test adding items to a cart, changing quantities, and removing items.

### Exercise 3: Keyboard Navigation
Navigate an entire form using only keyboard commands (Tab, Enter, Arrow keys).

## Summary

- ✅ Clicking, typing, and keyboard interactions
- ✅ Checkboxes and radio buttons
- ✅ Dropdowns and select elements
- ✅ Hover, drag and drop
- ✅ File uploads
- ✅ Best practices for user interactions

## Next Steps

Move to **Lesson 03: Forms** to learn about:
- Complex form scenarios
- Form validation
- Multi-step forms
- Dynamic form elements
