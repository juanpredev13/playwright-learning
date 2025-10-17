const { test, expect } = require('@playwright/test');

/**
 * Form Handling Examples
 * Learn: Complex forms, validation, submission
 */

test.describe('Form Handling', () => {

  test('should fill and submit a login form', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    // Fill form fields
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');

    // Submit form by clicking button
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify successful login
    await expect(page.locator('.flash.success')).toBeVisible();
    await expect(page.locator('.flash.success')).toContainText('You logged into a secure area!');

    // Verify we're on the secure page
    await expect(page).toHaveURL(/.*secure/);
  });

  test('should handle form validation errors', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    // Submit without filling fields
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify error message
    await expect(page.locator('.flash.error')).toBeVisible();
    await expect(page.locator('.flash.error')).toContainText('Your username is invalid!');
  });

  test('should fill complex form with multiple field types', async ({ page }) => {
    // Using a demo form site
    await page.goto('https://www.selenium.dev/selenium/web/web-form.html');

    // Text input
    await page.locator('#my-text-id').fill('John Doe');

    // Password
    await page.getByLabel('Password').fill('SecurePassword123');

    // Textarea
    await page.getByLabel('Textarea').fill('This is a multi-line\ntext area content');

    // Dropdown
    await page.getByLabel('Dropdown').selectOption('1');

    // Datalist (combobox)
    await page.getByLabel('Datalist').fill('San Francisco');

    // File input
    await page.locator('input[type="file"]').setInputFiles({
      name: 'document.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Sample document content')
    });

    // Checkboxes
    await page.locator('#my-check-1').check();
    await page.locator('#my-check-2').check();

    // Radio button
    await page.locator('#my-radio-2').check();

    // Color picker
    await page.locator('input[type="color"]').fill('#ff0000');

    // Date picker
    await page.locator('input[type="date"]').fill('2024-12-25');

    // Range slider
    await page.locator('input[type="range"]').fill('7');

    // Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Verify submission (page changes)
    await expect(page.locator('#message')).toBeVisible();
  });

});

test.describe('Form Field Validation', () => {

  test('should verify form field states', async ({ page }) => {
    await page.goto('https://www.selenium.dev/selenium/web/web-form.html');

    const textInput = page.locator('#my-text-id');
    const submitButton = page.getByRole('button', { name: 'Submit' });

    // Check if field is enabled
    await expect(textInput).toBeEnabled();

    // Check if field is editable
    await expect(textInput).toBeEditable();

    // Check if button is enabled
    await expect(submitButton).toBeEnabled();

    // Fill field and verify value
    await textInput.fill('Test Value');
    await expect(textInput).toHaveValue('Test Value');

    // Check readonly field (disabled)
    const readonlyInput = page.getByLabel('Readonly input');
    await expect(readonlyInput).toBeDisabled();
  });

  test('should handle form with required fields', async ({ page }) => {
    await page.goto('https://www.selenium.dev/selenium/web/web-form.html');

    // Try to submit without filling required fields
    // Note: Browser's built-in validation might prevent submission

    const textInput = page.locator('#my-text-id');

    // Some fields might be required - check if attribute exists
    const isRequired = await textInput.getAttribute('required');

    if (isRequired !== null) {
      console.log('Field is required');
    } else {
      console.log('Field is optional');
    }
  });

});

test.describe('Dynamic Forms', () => {

  test('should handle dynamically added elements', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

    // Initially no delete buttons exist
    const deleteButtons = page.locator('.added-manually');
    await expect(deleteButtons).toHaveCount(0);

    // Click "Add Element" button 3 times
    const addButton = page.getByRole('button', { name: 'Add Element' });
    await addButton.click();
    await addButton.click();
    await addButton.click();

    // Verify 3 delete buttons were added
    await expect(deleteButtons).toHaveCount(3);

    // Delete one element
    await deleteButtons.first().click();

    // Verify only 2 remain
    await expect(deleteButtons).toHaveCount(2);
  });

  test('should wait for dynamic content to load', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    // Click start button
    await page.getByRole('button', { name: 'Start' }).click();

    // Wait for loading to complete and text to appear
    const result = page.locator('#finish h4');

    // Playwright automatically waits for element to be visible
    await expect(result).toBeVisible({ timeout: 10000 });
    await expect(result).toHaveText('Hello World!');
  });

});

test.describe('Form Submission Methods', () => {

  test('should submit form by pressing Enter', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');

    // Submit by pressing Enter on password field
    await page.getByLabel('Password').press('Enter');

    // Verify successful login
    await expect(page.locator('.flash.success')).toBeVisible();
  });

  test('should handle form with JavaScript validation', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Click button that triggers JS confirm
    page.on('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('I am a JS Confirm');
      await dialog.accept(); // or dialog.dismiss()
    });

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

    // Verify result
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
  });

  test('should handle JavaScript prompt', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Handle prompt dialog
    page.on('dialog', async dialog => {
      expect(dialog.type()).toBe('prompt');
      await dialog.accept('Playwright Test');
    });

    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

    // Verify the input was submitted
    await expect(page.locator('#result')).toHaveText('You entered: Playwright Test');
  });

});

test.describe('Multi-step Forms', () => {

  test('should complete multi-step form workflow', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    // Step 1: Login
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 2: Verify logged in
    await expect(page).toHaveURL(/.*secure/);

    // Step 3: Logout
    await page.getByRole('link', { name: 'Logout' }).click();

    // Step 4: Verify logged out
    await expect(page).toHaveURL(/.*login/);
    await expect(page.locator('.flash.success')).toContainText('You logged out of the secure area!');
  });

});
