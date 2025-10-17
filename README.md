# Playwright Learning Guide - Linux (Firefox & Chrome)

## Table of Contents
- [Requirements](#requirements)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Examples Overview](#examples-overview)
- [Key Concepts](#key-concepts)
- [Useful Commands](#useful-commands)
- [Resources](#resources)

## Requirements

### System Requirements
- **Operating System**: Linux (Ubuntu 20.04+, Debian, Fedora, etc.)
- **Node.js**: v18+ (you have v24.8.0 ✓)
- **npm**: v8+ (you have v11.6.0 ✓)
- **Disk Space**: ~500MB for browser binaries

### Browser Support
Playwright downloads its own browser binaries:
- **Chromium**: ~150MB
- **Firefox**: ~100MB
- **WebKit**: ~50MB (Safari engine)

## Installation

Already completed! Here's what was done:

```bash
# 1. Initialize project
npm init -y

# 2. Install Playwright
npm install -D @playwright/test

# 3. Install browsers (Firefox and Chromium)
npx playwright install firefox chromium
```

## Project Structure

```
playwright/
├── package.json              # Project dependencies
├── playwright.config.js      # Playwright configuration
├── tests/                    # Test files
│   ├── 01-basic.spec.js     # Basic navigation & assertions
│   ├── 02-interactions.spec.js  # Click, type, select
│   ├── 03-forms.spec.js     # Form handling
│   ├── 04-api.spec.js       # API testing
│   └── 05-advanced.spec.js  # Advanced features
└── README.md                 # This file
```

## Configuration

The `playwright.config.js` file controls test behavior:
- Browser selection (Firefox, Chrome)
- Headless vs. headed mode
- Screenshots and videos
- Test timeouts
- Base URLs

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npx playwright test tests/01-basic.spec.js
```

### Run in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run in specific browser
```bash
npx playwright test --project=firefox
npx playwright test --project=chromium
```

### Debug mode
```bash
npx playwright test --debug
```

### Run with UI mode (interactive)
```bash
npx playwright test --ui
```

### Generate HTML report
```bash
npx playwright show-report
```

## Examples Overview

### 01-basic.spec.js
- Navigate to websites
- Basic assertions (title, URL, content)
- Page object basics

### 02-interactions.spec.js
- Click buttons and links
- Type into input fields
- Select dropdowns
- Checkboxes and radio buttons

### 03-forms.spec.js
- Fill complex forms
- Handle file uploads
- Form validation
- Submit forms

### 04-api.spec.js
- API request testing
- Mocking API responses
- Testing backend endpoints
- Combine UI and API tests

### 05-advanced.spec.js
- Multiple tabs/windows
- Screenshots and videos
- Network interception
- Mobile emulation
- Parallel execution

## Key Concepts

### Test Structure
```javascript
test('test description', async ({ page }) => {
  // 1. Navigate
  await page.goto('https://example.com');

  // 2. Interact
  await page.click('button');

  // 3. Assert
  await expect(page).toHaveTitle('Expected Title');
});
```

### Locators (Finding Elements)
```javascript
// By role (recommended)
page.getByRole('button', { name: 'Submit' })

// By text
page.getByText('Welcome')

// By label
page.getByLabel('Email')

// By placeholder
page.getByPlaceholder('Enter your email')

// By CSS selector
page.locator('.my-class')

// By XPath
page.locator('xpath=//button')
```

### Assertions
```javascript
// Page assertions
await expect(page).toHaveTitle('Title');
await expect(page).toHaveURL(/.*checkout/);

// Element assertions
await expect(locator).toBeVisible();
await expect(locator).toHaveText('Text');
await expect(locator).toHaveValue('value');
await expect(locator).toBeEnabled();
```

### Auto-waiting
Playwright automatically waits for elements to be ready:
- Element is visible
- Element is stable (not animating)
- Element receives events (not obscured)

No need for manual `sleep()` or `wait()` in most cases!

## Useful Commands

### Browser Management
```bash
# Install all browsers
npx playwright install

# Install specific browser
npx playwright install firefox

# Check installed browsers
npx playwright --version
```

### Code Generation
```bash
# Record tests interactively
npx playwright codegen https://example.com

# Record with specific browser
npx playwright codegen --browser=firefox https://example.com
```

### Test Reports
```bash
# Generate and open HTML report
npx playwright show-report

# Generate trace viewer (for debugging)
npx playwright show-trace trace.zip
```

### Configuration
```bash
# Show current configuration
npx playwright show-config
```

## Resources

### Official Documentation
- [Playwright Docs](https://playwright.dev/docs/intro)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

### Learning Resources
- [Playwright Test Generator](https://playwright.dev/docs/codegen)
- [Trace Viewer](https://playwright.dev/docs/trace-viewer)
- [VS Code Extension](https://playwright.dev/docs/getting-started-vscode)

### Community
- [GitHub Repository](https://github.com/microsoft/playwright)
- [Discord Community](https://aka.ms/playwright/discord)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/playwright)

## Tips for Linux

1. **Headless by Default**: Linux servers typically run headless. Use `--headed` flag for debugging locally.

2. **Display Server**: If running headed mode, ensure you have X11 or Wayland:
   ```bash
   echo $DISPLAY  # Should show something like :0
   ```

3. **Permissions**: Ensure browsers have proper permissions:
   ```bash
   ls -la ~/.cache/ms-playwright/
   ```

4. **Dependencies**: On minimal Linux systems, install system dependencies:
   ```bash
   npx playwright install-deps
   ```

5. **Docker**: Playwright provides official Docker images:
   ```bash
   docker pull mcr.microsoft.com/playwright:latest
   ```

## Next Steps

1. Review the example files in `tests/` directory
2. Run `npm test` to execute all examples
3. Try `npx playwright codegen` to record your own tests
4. Experiment with different browsers using `--project` flag
5. Enable trace viewing for debugging: `npx playwright test --trace on`

Happy testing!
