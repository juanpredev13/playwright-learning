const { test, expect } = require('@playwright/test');

/**
 * Basic Playwright Test Examples
 * Learn: Navigation, assertions, and basic interactions
 */

test.describe('Basic Navigation and Assertions', () => {

  test('should navigate to a website and verify title', async ({ page }) => {
    // Navigate to the website
    await page.goto('https://playwright.dev');

    // Assert the title contains expected text
    await expect(page).toHaveTitle(/Playwright/);

    // Check the URL
    await expect(page).toHaveURL('https://playwright.dev/');
  });

  test('should find and verify text content', async ({ page }) => {
    await page.goto('https://playwright.dev');

    // Find element by text
    const heading = page.getByRole('heading', { name: 'Playwright enables reliable end-to-end testing for modern web apps.' });

    // Verify it's visible
    await expect(heading).toBeVisible();
  });

  test('should check if link exists and is visible', async ({ page }) => {
    await page.goto('https://playwright.dev');

    // Find the "Get Started" link
    const getStartedLink = page.getByRole('link', { name: 'Get started' });

    // Assert it's visible
    await expect(getStartedLink).toBeVisible();

    // Assert it has correct href attribute
    await expect(getStartedLink).toHaveAttribute('href', '/docs/intro');
  });

  test('should navigate to different pages', async ({ page }) => {
    await page.goto('https://playwright.dev');

    // Click on Documentation link
    await page.getByRole('link', { name: 'Docs' }).click();

    // Wait for navigation and verify URL changed
    await expect(page).toHaveURL(/.*docs/);
  });

  test('should work with example.com', async ({ page }) => {
    await page.goto('https://example.com');

    // Verify page title
    await expect(page).toHaveTitle('Example Domain');

    // Verify heading is visible
    const heading = page.getByRole('heading', { name: 'Example Domain' });
    await expect(heading).toBeVisible();

    // Verify paragraph text
    const paragraph = page.getByText('This domain is for use in illustrative examples');
    await expect(paragraph).toBeVisible();
  });

  test('should verify multiple elements on page', async ({ page }) => {
    await page.goto('https://example.com');

    // Count how many links exist
    const links = page.getByRole('link');
    await expect(links).toHaveCount(1);

    // Verify specific link
    const moreInfoLink = page.getByRole('link', { name: 'More information...' });
    await expect(moreInfoLink).toBeVisible();
    await expect(moreInfoLink).toHaveAttribute('href', 'https://www.iana.org/domains/example');
  });

});

test.describe('Browser Context Tests', () => {

  test('should get page metadata', async ({ page }) => {
    await page.goto('https://playwright.dev');

    // Get page title using page method
    const title = await page.title();
    console.log('Page title:', title);
    expect(title).toContain('Playwright');

    // Get current URL
    const url = page.url();
    console.log('Current URL:', url);
    expect(url).toBe('https://playwright.dev/');
  });

  test('should reload page', async ({ page }) => {
    await page.goto('https://example.com');

    // Reload the page
    await page.reload();

    // Verify we're still on the same page
    await expect(page).toHaveTitle('Example Domain');
  });

  test('should navigate back and forward', async ({ page }) => {
    // Visit first page
    await page.goto('https://example.com');
    await expect(page).toHaveTitle('Example Domain');

    // Visit second page
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);

    // Go back
    await page.goBack();
    await expect(page).toHaveTitle('Example Domain');

    // Go forward
    await page.goForward();
    await expect(page).toHaveTitle(/Playwright/);
  });

});
