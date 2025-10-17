# Quick Start Guide

## Running Your First Test

### 1. Run All Tests
```bash
npm test
```

This will run all tests in both Firefox and Chromium in headless mode.

### 2. Run Tests in Headed Mode (See the Browser)
```bash
npm run test:headed
```

Watch the browser as tests execute!

### 3. Run Tests in Specific Browser

**Firefox only:**
```bash
npm run test:firefox
```

**Chromium only:**
```bash
npm run test:chromium
```

### 4. Run Specific Test File
```bash
npx playwright test tests/01-basic.spec.js
```

### 5. Debug Tests Interactively
```bash
npm run test:debug
```

Opens Playwright Inspector for step-by-step debugging.

### 6. Interactive UI Mode
```bash
npm run test:ui
```

Opens a UI where you can explore and run tests interactively.

## Generate Your Own Tests

### Record Tests Automatically
```bash
npm run test:codegen
# or
npx playwright codegen https://example.com
```

This opens a browser where your actions are recorded as test code!

### Record in Specific Browser
```bash
npx playwright codegen --browser=firefox https://example.com
```

## View Test Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

## Learning Path

Follow these examples in order:

1. **tests/01-basic.spec.js** - Start here!
   - Basic navigation
   - Simple assertions
   - Finding elements

2. **tests/02-interactions.spec.js**
   - Clicking and typing
   - Forms and inputs
   - Drag and drop

3. **tests/03-forms.spec.js**
   - Complex forms
   - Form validation
   - Multi-step workflows

4. **tests/04-api.spec.js**
   - API testing
   - Request/response validation
   - Combining UI and API tests

5. **tests/05-advanced.spec.js**
   - Screenshots
   - Multiple tabs
   - Mobile emulation
   - Network interception

## Common Commands

```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# Run only Firefox
npm run test:firefox

# Run only Chromium
npm run test:chromium

# Debug mode
npm run test:debug

# Interactive UI
npm run test:ui

# Generate tests by recording
npm run test:codegen

# View last test report
npm run test:report

# Run specific test file
npx playwright test tests/01-basic.spec.js

# Run tests matching pattern
npx playwright test --grep "login"

# Run in parallel (default)
npx playwright test --workers=4

# Run serially (one at a time)
npx playwright test --workers=1

# Update snapshots
npx playwright test --update-snapshots

# Show test trace
npx playwright show-trace trace.zip
```

## Tips

1. **Start Small**: Run one test file at a time to understand the concepts
2. **Use Headed Mode**: See what's happening with `--headed`
3. **Use Codegen**: Generate tests by recording your actions
4. **Check the Docs**: README.md has comprehensive explanations
5. **Experiment**: Modify the examples and see what happens!

## Troubleshooting

### Tests Timeout
- Increase timeout in playwright.config.js
- Check your internet connection
- Verify the website is accessible

### Browser Not Found
```bash
npx playwright install firefox chromium
```

### Permission Errors on Linux
```bash
npx playwright install-deps
```

### Port Already in Use
- Check if another test is running
- Close other browser instances

## Next Steps

Once you're comfortable with the examples:

1. Try modifying the tests
2. Create your own test files
3. Test your own applications
4. Explore the official docs at https://playwright.dev

Happy testing!
