const { test, expect, chromium, firefox } = require('@playwright/test');

/**
 * Advanced Playwright Features
 * Learn: Screenshots, videos, multiple tabs, mobile emulation, parallel tests
 */

test.describe('Screenshots and Visual Testing', () => {

  test('should take full page screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');

    // Take screenshot of entire page
    await page.screenshot({
      path: 'screenshots/full-page.png',
      fullPage: true
    });

    console.log('Full page screenshot saved');
  });

  test('should take element screenshot', async ({ page }) => {
    await page.goto('https://example.com');

    // Take screenshot of specific element
    const heading = page.getByRole('heading', { name: 'Example Domain' });
    await heading.screenshot({
      path: 'screenshots/heading.png'
    });

    console.log('Element screenshot saved');
  });

  test('should take screenshot on failure', async ({ page }) => {
    await page.goto('https://example.com');

    try {
      // This will fail
      await expect(page).toHaveTitle('Wrong Title');
    } catch (error) {
      // Take screenshot when test fails
      await page.screenshot({
        path: 'screenshots/failure.png',
        fullPage: true
      });
      throw error; // Re-throw to mark test as failed
    }
  });

});

test.describe('Multiple Tabs and Windows', () => {

  test('should handle multiple tabs', async ({ page, context }) => {
    await page.goto('https://the-internet.herokuapp.com/windows');

    // Listen for new page (tab/window)
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('link', { name: 'Click Here' }).click()
    ]);

    // Wait for new page to load
    await newPage.waitForLoadState();

    // Verify new page content
    await expect(newPage.getByText('New Window')).toBeVisible();

    // Switch back to original page
    await page.bringToFront();

    // Close the new tab
    await newPage.close();
  });

  test('should work with multiple pages simultaneously', async ({ context }) => {
    // Create first page
    const page1 = await context.newPage();
    await page1.goto('https://example.com');

    // Create second page
    const page2 = await context.newPage();
    await page2.goto('https://playwright.dev');

    // Work with both pages
    await expect(page1).toHaveTitle('Example Domain');
    await expect(page2).toHaveTitle(/Playwright/);

    // Close pages
    await page1.close();
    await page2.close();
  });

  test('should handle popup windows', async ({ page, context }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    // Set up listener before triggering action
    const popupPromise = context.waitForEvent('page');

    // Trigger action that opens popup (if available)
    // await page.click('selector-that-opens-popup');

    // Wait for popup
    // const popup = await popupPromise;
    // await popup.waitForLoadState();
  });

});

test.describe('Mobile Emulation', () => {

  test('should emulate iPhone', async ({ browser }) => {
    // Create context with iPhone settings
    const iPhone = {
      viewport: { width: 390, height: 844 },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15',
      deviceScaleFactor: 3,
      isMobile: true,
      hasTouch: true
    };

    const context = await browser.newContext(iPhone);
    const page = await context.newPage();

    await page.goto('https://playwright.dev');

    // Verify mobile viewport
    const viewport = page.viewportSize();
    expect(viewport.width).toBe(390);

    await context.close();
  });

  test('should emulate tablet', async ({ browser }) => {
    const iPad = {
      viewport: { width: 820, height: 1180 },
      userAgent: 'Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15',
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true
    };

    const context = await browser.newContext(iPad);
    const page = await context.newPage();

    await page.goto('https://example.com');

    // Test touch interactions
    const heading = page.getByRole('heading');
    await heading.tap(); // Use tap instead of click for touch devices

    await context.close();
  });

  test('should test responsive design', async ({ page }) => {
    await page.goto('https://playwright.dev');

    // Desktop view
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.screenshot({ path: 'screenshots/desktop.png' });

    // Tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.screenshot({ path: 'screenshots/tablet.png' });

    // Mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    await page.screenshot({ path: 'screenshots/mobile.png' });
  });

});

test.describe('Network Interception', () => {

  test('should intercept and log network requests', async ({ page }) => {
    const requests = [];
    const responses = [];

    // Listen to requests
    page.on('request', request => {
      requests.push(request.url());
    });

    // Listen to responses
    page.on('response', response => {
      responses.push({
        url: response.url(),
        status: response.status()
      });
    });

    await page.goto('https://example.com');

    console.log('Total requests:', requests.length);
    console.log('Total responses:', responses.length);
  });

  test('should block images to speed up tests', async ({ page }) => {
    // Block all image requests
    await page.route('**/*.{png,jpg,jpeg,gif,svg,webp}', route => route.abort());

    await page.goto('https://playwright.dev');

    // Page loads faster without images
    console.log('Page loaded without images');
  });

  test('should modify request headers', async ({ page }) => {
    await page.route('**/*', async route => {
      const headers = {
        ...route.request().headers(),
        'X-Custom-Header': 'playwright-test',
        'Authorization': 'Bearer fake-token'
      };

      await route.continue({ headers });
    });

    await page.goto('https://example.com');
  });

  test('should wait for specific network response', async ({ page }) => {
    // Navigate and wait for specific API call
    const [response] = await Promise.all([
      page.waitForResponse(resp => resp.url().includes('example.com') && resp.status() === 200),
      page.goto('https://example.com')
    ]);

    console.log('Response received:', response.url());
    expect(response.ok()).toBeTruthy();
  });

});

test.describe('Advanced Waiting and Timing', () => {

  test('should wait for specific element state', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    // Click start
    await page.getByRole('button', { name: 'Start' }).click();

    // Wait for element to be visible
    const result = page.locator('#finish h4');
    await result.waitFor({ state: 'visible', timeout: 10000 });

    await expect(result).toHaveText('Hello World!');
  });

  test('should wait for network idle', async ({ page }) => {
    await page.goto('https://playwright.dev', {
      waitUntil: 'networkidle'
    });

    console.log('Page loaded with network idle');
  });

  test('should use custom wait conditions', async ({ page }) => {
    await page.goto('https://example.com');

    // Wait for custom condition
    await page.waitForFunction(() => {
      return document.querySelectorAll('p').length > 0;
    });

    console.log('Custom condition met');
  });

  test('should handle slow loading elements', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');

    await page.getByRole('button', { name: 'Start' }).click();

    // Element doesn't exist in DOM initially, waits for it to be added
    const result = page.locator('#finish h4');
    await expect(result).toBeVisible({ timeout: 10000 });
  });

});

test.describe('Browser Context and Storage', () => {

  test('should manage cookies', async ({ page, context }) => {
    await page.goto('https://example.com');

    // Add cookies
    await context.addCookies([
      {
        name: 'test-cookie',
        value: 'playwright',
        domain: 'example.com',
        path: '/'
      }
    ]);

    // Get all cookies
    const cookies = await context.cookies();
    console.log('Cookies:', cookies);

    // Find specific cookie
    const testCookie = cookies.find(c => c.name === 'test-cookie');
    expect(testCookie?.value).toBe('playwright');

    // Clear cookies
    await context.clearCookies();
  });

  test('should manage local storage', async ({ page }) => {
    await page.goto('https://example.com');

    // Set local storage
    await page.evaluate(() => {
      localStorage.setItem('username', 'playwright-user');
      localStorage.setItem('theme', 'dark');
    });

    // Get local storage
    const username = await page.evaluate(() => localStorage.getItem('username'));
    expect(username).toBe('playwright-user');

    // Clear local storage
    await page.evaluate(() => localStorage.clear());
  });

  test('should persist session across navigations', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    // Login
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to another page
    await page.goto('https://the-internet.herokuapp.com/');

    // Go back to secure area - should still be logged in
    await page.goto('https://the-internet.herokuapp.com/secure');

    // Verify still logged in (if session persists)
    // await expect(page.locator('.flash.success')).toBeVisible();
  });

});

test.describe('Geolocation and Permissions', () => {

  test('should set geolocation', async ({ browser }) => {
    const context = await browser.newContext({
      geolocation: { latitude: 40.7128, longitude: -74.0060 },
      permissions: ['geolocation']
    });

    const page = await context.newPage();

    // Get geolocation in page
    const location = await page.evaluate(() => {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(position => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        });
      });
    });

    expect(location.latitude).toBe(40.7128);
    expect(location.longitude).toBe(-74.0060);

    await context.close();
  });

  test('should grant permissions', async ({ browser }) => {
    const context = await browser.newContext({
      permissions: ['notifications', 'clipboard-read']
    });

    const page = await context.newPage();
    await page.goto('https://example.com');

    // Now the page has notification and clipboard permissions

    await context.close();
  });

});

test.describe('Performance and Metrics', () => {

  test('should measure page load time', async ({ page }) => {
    const startTime = Date.now();

    await page.goto('https://playwright.dev');

    const loadTime = Date.now() - startTime;
    console.log('Page load time:', loadTime, 'ms');

    // Assert load time is reasonable
    expect(loadTime).toBeLessThan(10000); // Less than 10 seconds
  });

  test('should collect performance metrics', async ({ page }) => {
    await page.goto('https://example.com');

    // Get performance metrics
    const metrics = await page.evaluate(() => {
      const perfData = window.performance.timing;
      return {
        loadTime: perfData.loadEventEnd - perfData.navigationStart,
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.navigationStart,
        responseTime: perfData.responseEnd - perfData.requestStart
      };
    });

    console.log('Performance metrics:', metrics);
    expect(metrics.loadTime).toBeGreaterThan(0);
  });

});

test.describe('Running Tests in Parallel', () => {

  test('parallel test 1', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle('Example Domain');
  });

  test('parallel test 2', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('parallel test 3', async ({ page }) => {
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle(/Google/);
  });

  // These tests will run in parallel by default (controlled by config)

});
