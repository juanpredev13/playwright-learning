# Lesson 03: Form Handling

## Overview

This lesson focuses on handling complex form scenarios including validation, dynamic elements, multi-step forms, and JavaScript-based form interactions. You'll learn advanced patterns for testing real-world form applications.

## Learning Objectives

- Submit forms with multiple field types
- Handle form validation and error states
- Test dynamic form elements
- Work with multi-step forms
- Handle JavaScript dialogs (alerts, confirms, prompts)
- Test form submission methods

## Key Concepts

### 1. Form Submission

```javascript
// Method 1: Click submit button
await page.getByRole('button', { name: 'Submit' }).click();

// Method 2: Press Enter on field
await page.getByLabel('Password').press('Enter');

// Method 3: Form.submit() (rare)
await page.locator('form').evaluate(form => form.submit());
```

**When to use each**:
- Button click: Most common, tests actual user flow
- Enter key: Tests keyboard shortcuts
- Form.submit(): Testing programmatic submission

### 2. Form Validation

```javascript
// Check field states
await expect(field).toBeEnabled();
await expect(field).toBeEditable();
await expect(field).toBeDisabled();

// Check validation messages
await expect(page.getByText('Email is required')).toBeVisible();
await expect(field).toHaveAttribute('aria-invalid', 'true');
```

**What to test**:
- Required field validation
- Format validation (email, phone, etc.)
- Length restrictions
- Custom business rules

### 3. Dynamic Form Elements

```javascript
// Wait for elements to appear
await page.getByLabel('State').waitFor();

// Check if field is present
const hasField = await page.getByLabel('Optional Field').count() > 0;

// Handle conditional fields
if (await page.getByLabel('Other').isChecked()) {
  await page.getByLabel('Please specify').fill('details');
}
```

### 4. JavaScript Dialogs

```javascript
// Handle alert
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
});

// Handle confirm (OK/Cancel)
page.on('dialog', async dialog => {
  expect(dialog.type()).toBe('confirm');
  await dialog.accept(); // or dialog.dismiss()
});

// Handle prompt (input)
page.on('dialog', async dialog => {
  expect(dialog.type()).toBe('prompt');
  await dialog.accept('My input text');
});
```

**Important**: Set up dialog handlers BEFORE triggering the action.

### 5. Field State Verification

```javascript
// Check if field has specific value
await expect(input).toHaveValue('expected value');

// Check if field is empty
await expect(input).toHaveValue('');

// Check placeholder
await expect(input).toHaveAttribute('placeholder', 'Enter text');

// Check field type
await expect(input).toHaveAttribute('type', 'email');
```

## Code Examples Explained

### Example 1: Login Form with Validation

```javascript
test('should fill and submit a login form', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.getByLabel('Username').fill('tomsmith');
  await page.getByLabel('Password').fill('SuperSecretPassword!');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.flash.success')).toBeVisible();
  await expect(page).toHaveURL(/.*secure/);
});
```

**What it demonstrates**: Complete form flow with success verification.

**Real-world applications**:
- Authentication flows
- Account access
- Protected areas

### Example 2: Form Validation Errors

```javascript
test('should handle form validation errors', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  // Submit without filling
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify error message
  await expect(page.locator('.flash.error')).toBeVisible();
  await expect(page.locator('.flash.error')).toContainText('Your username is invalid!');
});
```

**What it demonstrates**: Error state handling.

**Real-world applications**:
- Input validation
- Error message display
- User feedback

### Example 3: Dynamic Form Elements

```javascript
test('should handle dynamically added elements', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  const deleteButtons = page.locator('.added-manually');
  await expect(deleteButtons).toHaveCount(0);

  // Add elements
  const addButton = page.getByRole('button', { name: 'Add Element' });
  await addButton.click();
  await addButton.click();
  await addButton.click();

  // Verify added
  await expect(deleteButtons).toHaveCount(3);

  // Remove one
  await deleteButtons.first().click();
  await expect(deleteButtons).toHaveCount(2);
});
```

**What it demonstrates**: Testing dynamic UI changes.

**Real-world applications**:
- Adding/removing items
- Dynamic form fields
- Shopping carts
- To-do lists

### Example 4: JavaScript Dialogs

```javascript
test('should handle JavaScript prompt', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.on('dialog', async dialog => {
    expect(dialog.type()).toBe('prompt');
    await dialog.accept('Playwright Test');
  });

  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

  await expect(page.locator('#result')).toHaveText('You entered: Playwright Test');
});
```

**What it demonstrates**: Handling JavaScript popups.

**Real-world applications**:
- Confirmation dialogs
- User input prompts
- Alert messages
- Before-unload warnings

## Real-World Use Cases

### 1. Registration Form with Validation

```javascript
test('complete user registration', async ({ page }) => {
  await page.goto('https://myapp.com/register');

  // Fill personal info
  await page.getByLabel('First Name').fill('John');
  await page.getByLabel('Last Name').fill('Doe');
  await page.getByLabel('Email').fill('john.doe@example.com');

  // Test email validation
  await page.getByLabel('Email').fill('invalid-email');
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByText('Please enter a valid email')).toBeVisible();

  // Fix email
  await page.getByLabel('Email').fill('john.doe@example.com');

  // Fill password
  await page.getByLabel('Password').fill('SecurePass123!');
  await page.getByLabel('Confirm Password').fill('SecurePass123!');

  // Accept terms
  await page.getByRole('checkbox', { name: 'I accept the terms' }).check();

  // Submit
  await page.getByRole('button', { name: 'Register' }).click();

  // Verify success
  await expect(page).toHaveURL(/.*welcome/);
  await expect(page.getByText('Registration successful')).toBeVisible();
});
```

### 2. Address Form with Dependent Fields

```javascript
test('fill address form with country-dependent fields', async ({ page }) => {
  await page.goto('https://myapp.com/checkout');

  // Select country
  await page.getByLabel('Country').selectOption('USA');

  // Wait for state field to appear (dependent on country)
  await page.getByLabel('State').waitFor();
  await page.getByLabel('State').selectOption('California');

  // Fill address
  await page.getByLabel('Street Address').fill('123 Main St');
  await page.getByLabel('City').fill('San Francisco');
  await page.getByLabel('ZIP Code').fill('94102');

  // Change country - state field should change
  await page.getByLabel('Country').selectOption('Canada');
  await page.getByLabel('Province').waitFor();
  await page.getByLabel('Province').selectOption('Ontario');
});
```

### 3. Multi-Step Checkout Form

```javascript
test('complete multi-step checkout', async ({ page }) => {
  await page.goto('https://shop.com/checkout');

  // Step 1: Shipping Address
  await page.getByLabel('Full Name').fill('John Doe');
  await page.getByLabel('Address').fill('123 Main St');
  await page.getByLabel('City').fill('New York');
  await page.getByLabel('ZIP').fill('10001');
  await page.getByRole('button', { name: 'Continue to Payment' }).click();

  // Step 2: Payment Method
  await page.getByLabel('Card Number').fill('4111111111111111');
  await page.getByLabel('Expiry').fill('12/25');
  await page.getByLabel('CVV').fill('123');
  await page.getByRole('button', { name: 'Continue to Review' }).click();

  // Step 3: Review & Submit
  await expect(page.getByText('John Doe')).toBeVisible();
  await expect(page.getByText('123 Main St')).toBeVisible();

  // Handle confirmation dialog
  page.on('dialog', dialog => dialog.accept());

  await page.getByRole('button', { name: 'Place Order' }).click();

  // Verify order placed
  await expect(page).toHaveURL(/.*order-confirmation/);
  await expect(page.getByText('Order placed successfully')).toBeVisible();
});
```

### 4. Form with File Upload

```javascript
test('submit form with file upload', async ({ page }) => {
  await page.goto('https://myapp.com/upload-document');

  // Fill form fields
  await page.getByLabel('Document Name').fill('My Resume');
  await page.getByLabel('Category').selectOption('Resume');

  // Upload file
  await page.getByLabel('Choose File').setInputFiles({
    name: 'resume.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('PDF content here')
  });

  // Add description
  await page.getByLabel('Description').fill('Updated resume for 2024');

  // Submit
  await page.getByRole('button', { name: 'Upload' }).click();

  // Verify upload
  await expect(page.getByText('File uploaded successfully')).toBeVisible();
  await expect(page.getByText('resume.pdf')).toBeVisible();
});
```

## Common Patterns

### Pattern 1: Form Reset/Clear

```javascript
test('clear form and verify reset', async ({ page }) => {
  await page.goto('https://myapp.com/form');

  // Fill form
  await page.getByLabel('Name').fill('John Doe');
  await page.getByLabel('Email').fill('john@example.com');
  await page.getByRole('checkbox', { name: 'Subscribe' }).check();

  // Reset form
  await page.getByRole('button', { name: 'Clear' }).click();

  // Verify cleared
  await expect(page.getByLabel('Name')).toHaveValue('');
  await expect(page.getByLabel('Email')).toHaveValue('');
  await expect(page.getByRole('checkbox', { name: 'Subscribe' })).not.toBeChecked();
});
```

### Pattern 2: Form Autosave

```javascript
test('verify form autosave functionality', async ({ page }) => {
  await page.goto('https://myapp.com/draft');

  // Type content
  await page.getByLabel('Title').fill('My Draft Post');
  await page.getByLabel('Content').fill('This is my draft content');

  // Wait for autosave (usually has indicator)
  await expect(page.getByText('Saved')).toBeVisible({ timeout: 5000 });

  // Reload page
  await page.reload();

  // Verify content persisted
  await expect(page.getByLabel('Title')).toHaveValue('My Draft Post');
  await expect(page.getByLabel('Content')).toHaveValue('This is my draft content');
});
```

### Pattern 3: Conditional Field Visibility

```javascript
test('show hide fields based on selection', async ({ page }) => {
  await page.goto('https://myapp.com/survey');

  // Initially hidden field
  await expect(page.getByLabel('Other Details')).not.toBeVisible();

  // Select "Other" option
  await page.getByLabel('Category').selectOption('Other');

  // Field should appear
  await expect(page.getByLabel('Other Details')).toBeVisible();
  await page.getByLabel('Other Details').fill('Custom details');

  // Change selection
  await page.getByLabel('Category').selectOption('Standard');

  // Field should hide
  await expect(page.getByLabel('Other Details')).not.toBeVisible();
});
```

## Best Practices

### ✅ DO

1. **Test both success and error paths**
   ```javascript
   // Test valid submission
   test('submit with valid data', async ({ page }) => {
     // ... fill valid data
     await submitForm();
     await expect(successMessage).toBeVisible();
   });

   // Test validation
   test('show errors for invalid data', async ({ page }) => {
     // ... fill invalid data
     await submitForm();
     await expect(errorMessage).toBeVisible();
   });
   ```

2. **Set up dialog handlers before actions**
   ```javascript
   // Correct
   page.on('dialog', dialog => dialog.accept());
   await triggerAction();

   // Wrong - might miss the dialog
   await triggerAction();
   page.on('dialog', dialog => dialog.accept());
   ```

3. **Verify field states**
   ```javascript
   await expect(field).toBeEnabled();
   await expect(field).toBeEditable();
   await expect(field).toHaveValue('expected');
   ```

4. **Test required fields**
   ```javascript
   // Submit without required fields
   await submitButton.click();
   await expect(errorMessage).toContainText('Name is required');
   ```

### ❌ DON'T

1. **Don't assume fields are ready**
   ```javascript
   // Bad - might fail if field loads slowly
   await page.getByLabel('Dynamic Field').fill('text');

   // Good - wait for field
   await page.getByLabel('Dynamic Field').waitFor();
   await page.getByLabel('Dynamic Field').fill('text');
   ```

2. **Don't ignore validation states**
   ```javascript
   // Test should verify validation works
   await expect(page.getByText('Invalid email')).toBeVisible();
   ```

3. **Don't skip error scenarios**
   ```javascript
   // Test error paths too!
   test('handles server error gracefully', async ({ page }) => {
     // Mock server error
     await page.route('**/api/submit', route =>
       route.fulfill({ status: 500 })
     );

     await submitForm();
     await expect(page.getByText('An error occurred')).toBeVisible();
   });
   ```

## Troubleshooting

### Issue: Form doesn't submit

**Solutions**:
1. Check if validation is blocking submission
2. Verify all required fields are filled
3. Check if submit button is enabled
4. Look for JavaScript errors in console

### Issue: Dialog not handled

**Solutions**:
1. Set up listener before triggering action
2. Check dialog type (alert/confirm/prompt)
3. Verify dialog appears with `page.waitForEvent('dialog')`

### Issue: Dynamic fields not appearing

**Solutions**:
1. Wait for field: `await field.waitFor()`
2. Check conditional logic
3. Verify API responses if fields are data-driven

## Exercises

### Exercise 1: Contact Form
Create tests for a contact form with name, email, subject, and message. Test both valid submission and validation errors.

### Exercise 2: Wizard Form
Test a multi-step wizard with navigation (next, previous), validation at each step, and final submission.

### Exercise 3: Form Persistence
Test a form that saves drafts automatically and restores them on page reload.

## Summary

- ✅ Form submission methods
- ✅ Validation testing
- ✅ Dynamic form elements
- ✅ JavaScript dialogs
- ✅ Multi-step forms
- ✅ Real-world form patterns

## Next Steps

Move to **Lesson 04: API Testing** to learn about:
- Making API requests
- Validating responses
- Mocking APIs
- Combining UI and API tests
