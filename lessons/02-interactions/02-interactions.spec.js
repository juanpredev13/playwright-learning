const { test, expect } = require('@playwright/test');

/**
 * User Interaction Examples
 * Learn: Clicking, typing, selecting, and form interactions
 */

test.describe('Click Interactions', () => {

  test('should click buttons and links', async ({ page }) => {
    await page.goto('https://playwright.dev');

    // Click by role (recommended approach)
    await page.getByRole('link', { name: 'Get started' }).click();

    // Verify navigation happened
    await expect(page).toHaveURL(/.*intro/);
  });

  test('should double click', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    // Find and click "Checkboxes" link
    await page.getByRole('link', { name: 'Checkboxes' }).click();

    // Double click on an element (example with checkbox)
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.dblclick();
  });

  test('should right click (context menu)', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/context_menu');

    // Right click on the box
    await page.locator('#hot-spot').click({ button: 'right' });

    // Handle alert dialog
    page.on('dialog', async dialog => {
      expect(dialog.message()).toContain('You selected a context menu');
      await dialog.accept();
    });
  });

});

test.describe('Input and Typing', () => {

  test('should type into input fields', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    // Type into username field
    await page.getByLabel('Username').fill('tomsmith');

    // Type into password field
    await page.getByLabel('Password').fill('SuperSecretPassword!');

    // Verify values were entered
    await expect(page.getByLabel('Username')).toHaveValue('tomsmith');
    await expect(page.getByLabel('Password')).toHaveValue('SuperSecretPassword!');
  });

  test('should clear and type with keyboard simulation', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/inputs');

    const input = page.locator('input[type="number"]');

    // Type slowly (character by character)
    await input.pressSequentially('12345', { delay: 100 });
    await expect(input).toHaveValue('12345');

    // Clear the input
    await input.clear();
    await expect(input).toHaveValue('');

    // Type again
    await input.fill('999');
    await expect(input).toHaveValue('999');
  });

  test('should handle special keys', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/key_presses');

    const input = page.locator('#target');

    // Press Enter
    await input.press('Enter');
    await expect(page.locator('#result')).toHaveText('You entered: ENTER');

    // Press Space
    await input.press('Space');
    await expect(page.locator('#result')).toHaveText('You entered: SPACE');

    // Press Tab
    await input.press('Tab');
    await expect(page.locator('#result')).toHaveText('You entered: TAB');
  });

});

test.describe('Checkboxes and Radio Buttons', () => {

  test('should check and uncheck checkboxes', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    const checkboxes = page.locator('input[type="checkbox"]');
    const firstCheckbox = checkboxes.first();
    const secondCheckbox = checkboxes.nth(1);

    // Check first checkbox
    await firstCheckbox.check();
    await expect(firstCheckbox).toBeChecked();

    // Uncheck second checkbox
    await secondCheckbox.uncheck();
    await expect(secondCheckbox).not.toBeChecked();

    // Toggle state
    await firstCheckbox.uncheck();
    await expect(firstCheckbox).not.toBeChecked();
  });

});

test.describe('Dropdowns and Selects', () => {

  test('should select from dropdown', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdown = page.locator('#dropdown');

    // Select by value
    await dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');

    // Select by label
    await dropdown.selectOption({ label: 'Option 2' });
    await expect(dropdown).toHaveValue('2');

    // Verify selected option
    const selectedOption = await dropdown.locator('option:checked').textContent();
    expect(selectedOption).toBe('Option 2');
  });

});

test.describe('Hover Actions', () => {

  test('should hover over elements', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/hovers');

    // Hover over first image
    const firstImage = page.locator('.figure').first();
    await firstImage.hover();

    // Verify caption appears
    const caption = firstImage.locator('.figcaption h5');
    await expect(caption).toBeVisible();
    await expect(caption).toHaveText('name: user1');
  });

});

test.describe('Drag and Drop', () => {

  test('should drag and drop elements', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

    const columnA = page.locator('#column-a');
    const columnB = page.locator('#column-b');

    // Verify initial state
    await expect(columnA.locator('header')).toHaveText('A');
    await expect(columnB.locator('header')).toHaveText('B');

    // Drag column A to column B position
    await columnA.dragTo(columnB);

    // Verify they swapped
    await expect(columnA.locator('header')).toHaveText('B');
    await expect(columnB.locator('header')).toHaveText('A');
  });

});

test.describe('File Upload', () => {

  test('should upload files', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/upload');

    // Create a temporary test file
    const fileContent = 'This is a test file content';
    const buffer = Buffer.from(fileContent);

    // Set files for file input
    await page.locator('#file-upload').setInputFiles({
      name: 'test.txt',
      mimeType: 'text/plain',
      buffer: buffer
    });

    // Click upload button
    await page.locator('#file-submit').click();

    // Verify upload success
    await expect(page.locator('h3')).toHaveText('File Uploaded!');
    await expect(page.locator('#uploaded-files')).toHaveText('test.txt');
  });

});
