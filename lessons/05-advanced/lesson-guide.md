# Lesson 05: Advanced Playwright Features

## Overview

This lesson covers advanced Playwright capabilities including screenshots, videos, multiple contexts, mobile emulation, network interception, browser storage, geolocation, and performance testing.

## Learning Objectives

- Capture screenshots and videos
- Handle multiple tabs and windows
- Emulate mobile devices
- Intercept and modify network traffic
- Manage cookies and local storage
- Work with geolocation and permissions
- Measure performance metrics
- Run tests in parallel

## Key Concepts

### 1. Screenshots

```javascript
// Full page screenshot
await page.screenshot({ path: 'screenshot.png', fullPage: true });

// Element screenshot
await element.screenshot({ path: 'element.png' });

// Screenshot to buffer (no file)
const buffer = await page.screenshot();

// Screenshot with options
await page.screenshot({
  path: 'screenshot.png',
  fullPage: true,
  clip: { x: 0, y: 0, width: 800, height: 600 }
});
```

**When to use**:
- Visual regression testing
- Debugging test failures
- Documentation
- Bug reports

### 2. Multiple Tabs and Windows

```javascript
// Wait for new page/tab
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('a[target="_blank"]')
]);

// Create new page manually
const newPage = await context.newPage();

// Work with multiple pages
await page1.goto('https://site1.com');
await page2.goto('https://site2.com');

// Close page
await newPage.close();
```

### 3. Mobile Emulation

```javascript
const iPhone = {
  viewport: { width: 390, height: 844 },
  userAgent: 'Mozilla/5.0 (iPhone...)',
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true
};

const context = await browser.newContext(iPhone);
const page = await context.newPage();

// Or use predefined devices
const context = await browser.newContext(devices['iPhone 13']);
```

**Use cases**:
- Mobile-specific features
- Responsive design testing
- Touch interactions
- Mobile performance

### 4. Network Interception

```javascript
// Block requests
await page.route('**/*.{png,jpg,jpeg}', route => route.abort());

// Modify requests
await page.route('**/api/**', async route => {
  const headers = {
    ...route.request().headers(),
    'X-Custom-Header': 'test'
  };
  await route.continue({ headers });
});

// Mock responses
await page.route('**/api/users', route => {
  route.fulfill({
    status: 200,
    body: JSON.stringify([{ id: 1, name: 'Mocked' }])
  });
});

// Monitor requests
page.on('request', request => console.log(request.url()));
page.on('response', response => console.log(response.status()));
```

### 5. Browser Storage

```javascript
// Cookies
await context.addCookies([{
  name: 'session',
  value: 'abc123',
  domain: 'example.com',
  path: '/'
}]);

const cookies = await context.cookies();
await context.clearCookies();

// Local Storage
await page.evaluate(() => {
  localStorage.setItem('key', 'value');
  localStorage.getItem('key');
  localStorage.clear();
});

// Session Storage
await page.evaluate(() => {
  sessionStorage.setItem('key', 'value');
});
```

### 6. Geolocation and Permissions

```javascript
// Set geolocation
const context = await browser.newContext({
  geolocation: { latitude: 40.7128, longitude: -74.0060 },
  permissions: ['geolocation']
});

// Grant permissions
await context.grantPermissions(['notifications', 'clipboard-read']);

// Override for specific page
await page.context().setGeolocation({
  latitude: 51.5074,
  longitude: -0.1278
});
```

### 7. Performance Metrics

```javascript
// Page load metrics
const metrics = await page.evaluate(() => {
  const perfData = window.performance.timing;
  return {
    loadTime: perfData.loadEventEnd - perfData.navigationStart,
    domContentLoaded: perfData.domContentLoadedEventEnd - perfData.navigationStart
  };
});

// Measure custom timing
const startTime = Date.now();
await page.goto('https://example.com');
const loadTime = Date.now() - startTime;
console.log('Page load time:', loadTime, 'ms');
```

## Code Examples Explained

### Example 1: Screenshots for Debugging

```javascript
test('should take screenshot on failure', async ({ page }) => {
  await page.goto('https://example.com');

  try {
    await expect(page).toHaveTitle('Wrong Title');
  } catch (error) {
    await page.screenshot({
      path: 'screenshots/failure.png',
      fullPage: true
    });
    throw error;
  }
});
```

**What it demonstrates**: Capturing screenshots when tests fail.

**Real-world applications**:
- Debugging CI/CD failures
- Visual verification
- Bug reports
- Test artifacts

### Example 2: Multiple Tab Handling

```javascript
test('should handle multiple tabs', async ({ page, context }) => {
  await page.goto('https://example.com');

  // Listen for new page
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('a[target="_blank"]')
  ]);

  // Wait for new page to load
  await newPage.waitForLoadState();

  // Verify new page
  await expect(newPage).toHaveTitle(/New Page/);

  // Switch between pages
  await page.bringToFront();
  await newPage.bringToFront();

  // Close new tab
  await newPage.close();
});
```

**What it demonstrates**: Managing multiple browser contexts.

**Real-world applications**:
- Testing links that open in new tabs
- Multi-window applications
- Popup handling
- OAuth flows

### Example 3: Mobile Emulation

```javascript
test('should emulate iPhone', async ({ browser }) => {
  const iPhone = {
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone...)',
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true
  };

  const context = await browser.newContext(iPhone);
  const page = await context.newPage();

  await page.goto('https://example.com');

  // Use tap instead of click for touch devices
  await page.getByRole('button').tap();

  await context.close();
});
```

**What it demonstrates**: Testing mobile-specific behavior.

**Real-world applications**:
- Responsive design verification
- Touch gestures
- Mobile navigation
- Device-specific features

### Example 4: Network Request Blocking

```javascript
test('should block images to speed up tests', async ({ page }) => {
  // Block all image requests
  await page.route('**/*.{png,jpg,jpeg,gif,svg,webp}', route => route.abort());

  await page.goto('https://example.com');

  console.log('Page loaded without images');
});
```

**What it demonstrates**: Optimizing test performance.

**Real-world applications**:
- Faster test execution
- Testing without external resources
- Simulating slow networks
- Reducing bandwidth usage

## Real-World Use Cases

### 1. Visual Regression Testing

```javascript
test('verify homepage appearance', async ({ page }) => {
  await page.goto('https://myapp.com');

  // Take screenshot
  await page.screenshot({ path: 'screenshots/homepage.png', fullPage: true });

  // In real scenario, compare with baseline image
  // This requires image comparison library
});

test('capture component screenshots', async ({ page }) => {
  await page.goto('https://myapp.com');

  const header = page.locator('header');
  await header.screenshot({ path: 'screenshots/header.png' });

  const footer = page.locator('footer');
  await footer.screenshot({ path: 'screenshots/footer.png' });
});
```

### 2. Testing OAuth Login Flow

```javascript
test('OAuth login with popup', async ({ page, context }) => {
  await page.goto('https://myapp.com/login');

  // Click "Login with Google" - opens popup
  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    page.click('button:has-text("Login with Google")')
  ]);

  // Handle OAuth popup
  await popup.waitForLoadState();
  await popup.fill('[type="email"]', 'user@example.com');
  await popup.fill('[type="password"]', 'password');
  await popup.click('button[type="submit"]');

  // Wait for redirect back to main app
  await page.waitForURL('**/dashboard');

  // Verify logged in
  await expect(page.getByText('Welcome')).toBeVisible();
});
```

### 3. Testing Offline Functionality

```javascript
test('app works offline', async ({ page, context }) => {
  await page.goto('https://myapp.com');

  // Verify online state
  await expect(page.getByText('Online')).toBeVisible();

  // Go offline
  await context.setOffline(true);

  // Verify offline mode
  await expect(page.getByText('Offline Mode')).toBeVisible();
  await expect(page.getByText('Cached Content')).toBeVisible();

  // Try to sync - should queue
  await page.click('button:has-text("Save")');
  await expect(page.getByText('Will sync when online')).toBeVisible();

  // Go back online
  await context.setOffline(false);

  // Verify sync happens
  await expect(page.getByText('Synced successfully')).toBeVisible();
});
```

### 4. Performance Monitoring

```javascript
test('measure critical page performance', async ({ page }) => {
  const startTime = Date.now();

  await page.goto('https://myapp.com');

  const loadTime = Date.now() - startTime;
  console.log('Total load time:', loadTime, 'ms');

  // Assert performance threshold
  expect(loadTime).toBeLessThan(3000); // Max 3 seconds

  // Get detailed metrics
  const metrics = await page.evaluate(() => {
    const perfData = window.performance.timing;
    return {
      dns: perfData.domainLookupEnd - perfData.domainLookupStart,
      tcp: perfData.connectEnd - perfData.connectStart,
      ttfb: perfData.responseStart - perfData.requestStart,
      download: perfData.responseEnd - perfData.responseStart,
      domProcessing: perfData.domComplete - perfData.domLoading,
      total: perfData.loadEventEnd - perfData.navigationStart
    };
  });

  console.log('Performance breakdown:', metrics);

  // Assert critical metrics
  expect(metrics.ttfb).toBeLessThan(500); // Time to first byte
  expect(metrics.domProcessing).toBeLessThan(1000);
});
```

### 5. Testing Geolocation Features

```javascript
test('location-based search', async ({ browser }) => {
  // Set location to New York
  const context = await browser.newContext({
    geolocation: { latitude: 40.7128, longitude: -74.0060 },
    permissions: ['geolocation']
  });

  const page = await context.newPage();
  await page.goto('https://myapp.com/search');

  // Trigger location detection
  await page.click('button:has-text("Use My Location")');

  // Verify location detected
  await expect(page.getByText('New York')).toBeVisible();

  // Change location to London
  await context.setGeolocation({
    latitude: 51.5074,
    longitude: -0.1278
  });

  await page.reload();
  await page.click('button:has-text("Use My Location")');

  // Verify new location
  await expect(page.getByText('London')).toBeVisible();

  await context.close();
});
```

## Common Patterns

### Pattern 1: Video Recording

```javascript
test('record video of test execution', async ({ browser }) => {
  const context = await browser.newContext({
    recordVideo: {
      dir: 'videos/',
      size: { width: 1280, height: 720 }
    }
  });

  const page = await context.newPage();

  // Perform test actions
  await page.goto('https://example.com');
  await page.click('button');

  // Close context to save video
  await context.close();

  // Video saved to videos/ directory
});
```

### Pattern 2: Network Monitoring

```javascript
test('monitor all API calls', async ({ page }) => {
  const apiCalls = [];

  page.on('response', response => {
    if (response.url().includes('/api/')) {
      apiCalls.push({
        url: response.url(),
        status: response.status(),
        method: response.request().method()
      });
    }
  });

  await page.goto('https://myapp.com');
  await page.click('button:has-text("Load More")');

  // Analyze API calls
  console.log('API calls made:', apiCalls.length);
  const failedCalls = apiCalls.filter(call => call.status >= 400);

  expect(failedCalls.length).toBe(0);
});
```

### Pattern 3: Responsive Testing

```javascript
test('test responsive design', async ({ page }) => {
  const viewports = [
    { name: 'Mobile', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1920, height: 1080 }
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('https://myapp.com');

    // Take screenshot for each viewport
    await page.screenshot({
      path: `screenshots/${viewport.name}.png`
    });

    // Verify layout
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();

    // Check mobile menu vs desktop menu
    if (viewport.width < 768) {
      await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
    } else {
      await expect(page.getByRole('navigation')).toBeVisible();
    }
  }
});
```

## Best Practices

### ✅ DO

1. **Use screenshots for debugging**
   ```javascript
   await page.screenshot({ path: `failure-${Date.now()}.png` });
   ```

2. **Clean up resources**
   ```javascript
   await newPage.close();
   await context.close();
   ```

3. **Use device emulation for mobile testing**
   ```javascript
   const context = await browser.newContext(devices['iPhone 13']);
   ```

4. **Monitor network for insights**
   ```javascript
   page.on('response', response => {
     if (!response.ok()) console.log('Failed:', response.url());
   });
   ```

### ❌ DON'T

1. **Don't forget to close contexts/pages**
   ```javascript
   // Memory leak
   const page = await context.newPage();
   // ... use page
   // Missing: await page.close();
   ```

2. **Don't block necessary resources**
   ```javascript
   // Bad - blocks CSS needed for layout
   await page.route('**/*.css', route => route.abort());
   ```

3. **Don't ignore viewport for mobile tests**
   ```javascript
   // Incomplete mobile emulation
   await page.setViewportSize({ width: 375, height: 667 });
   // Missing: userAgent, deviceScaleFactor, isMobile
   ```

## Troubleshooting

### Issue: Screenshots are blank

**Solutions**:
- Wait for content: `await page.waitForLoadState('networkidle')`
- Check viewport size
- Ensure element is visible

### Issue: Multiple tab test flaky

**Solutions**:
- Always use `waitForEvent('page')` before action
- Wait for new page to load: `await newPage.waitForLoadState()`

### Issue: Mobile emulation not working

**Solutions**:
- Set all properties: viewport, userAgent, isMobile, hasTouch
- Use predefined devices from Playwright

## Exercises

### Exercise 1: Screenshot Gallery
Create a test that captures screenshots of different pages in multiple viewport sizes.

### Exercise 2: Network Blocker
Build a test that blocks all third-party requests and verifies the app still functions.

### Exercise 3: Performance Suite
Create tests that measure and assert performance metrics for critical pages.

## Summary

- ✅ Screenshots and video recording
- ✅ Multiple tabs and windows
- ✅ Mobile device emulation
- ✅ Network interception and monitoring
- ✅ Browser storage management
- ✅ Geolocation and permissions
- ✅ Performance measurement
- ✅ Advanced testing patterns

## Next Steps

You've completed all 5 lessons! Here's what to do next:
- Build your own test suite for a real application
- Explore Playwright's Test Generator (`npx playwright codegen`)
- Learn about custom fixtures and page objects
- Set up CI/CD integration
- Contribute to open source projects
