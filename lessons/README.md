# Playwright Lessons - Learning Path

Welcome to the Playwright learning journey! This directory contains 5 progressive lessons that will take you from beginner to advanced Playwright user.

## How to Use These Lessons

Each lesson folder contains:
- **Test file** (`*.spec.js`) - Runnable examples demonstrating concepts
- **Lesson guide** (`lesson-guide.md`) - Comprehensive explanations, use cases, and best practices

### Recommended Learning Path

Work through the lessons in order, as each builds on concepts from previous lessons.

## Lesson Overview

### 📚 [Lesson 01: Basic Navigation and Assertions](./01-basic/)

**File**: `01-basic.spec.js`

**Topics covered**:
- Navigating to web pages with `page.goto()`
- Finding elements using roles and text
- Basic assertions (title, URL, visibility)
- Browser navigation (back, forward, reload)

**What you'll learn**:
- How to start writing tests
- Finding elements the right way
- Making reliable assertions
- Working with pages

**Key takeaway**: Master the fundamentals of page interaction and element location.

---

### 🖱️ [Lesson 02: User Interactions](./02-interactions/)

**File**: `02-interactions.spec.js`

**Topics covered**:
- Clicking (single, double, right-click)
- Typing and keyboard events
- Checkboxes and radio buttons
- Dropdown selection
- Hover actions
- Drag and drop
- File uploads

**What you'll learn**:
- Simulating user actions
- Working with form elements
- Mouse and keyboard interactions
- Handling different input types

**Key takeaway**: Interact with web applications like a real user.

---

### 📝 [Lesson 03: Form Handling](./03-forms/)

**File**: `03-forms.spec.js`

**Topics covered**:
- Submitting complex forms
- Form validation testing
- Dynamic form elements
- Multi-step forms
- JavaScript dialogs (alert, confirm, prompt)
- Error handling

**What you'll learn**:
- Testing complete form workflows
- Handling validation states
- Working with dynamic content
- Dialog management

**Key takeaway**: Test real-world form scenarios with confidence.

---

### 🔌 [Lesson 04: API Testing](./04-api/)

**File**: `04-api.spec.js`

**Topics covered**:
- HTTP requests (GET, POST, PUT, DELETE)
- Response validation
- Request headers and parameters
- API mocking
- Network interception
- Combining UI and API tests

**What you'll learn**:
- Testing APIs directly
- Validating backend responses
- Mocking external services
- Efficient test data setup

**Key takeaway**: Combine UI and API testing for faster, more reliable tests.

---

### 🚀 [Lesson 05: Advanced Features](./05-advanced/)

**File**: `05-advanced.spec.js`

**Topics covered**:
- Screenshots and videos
- Multiple tabs and windows
- Mobile device emulation
- Network monitoring and blocking
- Cookies and local storage
- Geolocation and permissions
- Performance metrics
- Parallel execution

**What you'll learn**:
- Visual regression testing
- Multi-context scenarios
- Mobile testing
- Performance monitoring
- Advanced debugging techniques

**Key takeaway**: Leverage Playwright's full power for complex scenarios.

---

## Running the Lessons

### Run All Lessons

```bash
npm test
```

### Run Specific Lesson

```bash
# Lesson 01
npx playwright test lessons/01-basic

# Lesson 02
npx playwright test lessons/02-interactions

# Lesson 03
npx playwright test lessons/03-forms

# Lesson 04
npx playwright test lessons/04-api

# Lesson 05
npx playwright test lessons/05-advanced
```

### Run in Headed Mode (Watch Tests Run)

```bash
# All lessons
npm run test:headed

# Specific lesson
npx playwright test lessons/01-basic --headed
```

### Run with Specific Browser

```bash
# Firefox
npx playwright test lessons/01-basic --project=firefox

# Chromium
npx playwright test lessons/01-basic --project=chromium
```

### Debug Mode

```bash
npx playwright test lessons/01-basic --debug
```

## Learning Tips

### 1. **Hands-On Practice**
   - Don't just read the code - run it!
   - Use headed mode to see what's happening
   - Experiment with modifications

### 2. **Read the Guides**
   - Each `lesson-guide.md` has detailed explanations
   - Real-world use cases included
   - Best practices highlighted

### 3. **Use Code Generator**
   - Try `npx playwright codegen` to record tests
   - Learn by seeing generated code
   - Understand selector strategies

### 4. **Incremental Learning**
   - Complete one lesson before moving to next
   - Practice exercises at the end of each guide
   - Build small projects to reinforce concepts

### 5. **Debugging Skills**
   - Use `--debug` flag frequently
   - Take screenshots for visual verification
   - Monitor network requests when needed

## Lesson Progression Map

```
Lesson 01: Basic Navigation
    ↓
    Learn to find and verify elements
    ↓
Lesson 02: User Interactions
    ↓
    Learn to interact like a user
    ↓
Lesson 03: Form Handling
    ↓
    Master complex form scenarios
    ↓
Lesson 04: API Testing
    ↓
    Combine UI and API testing
    ↓
Lesson 05: Advanced Features
    ↓
    Unlock Playwright's full potential
```

## Quick Reference

### Common Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all lessons |
| `npm run test:headed` | Run with visible browser |
| `npm run test:firefox` | Run in Firefox only |
| `npm run test:chromium` | Run in Chromium only |
| `npm run test:debug` | Debug mode |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:codegen` | Record tests |
| `npm run test:report` | View HTML report |

### When to Use Each Lesson

| Scenario | Recommended Lesson |
|----------|-------------------|
| Learning Playwright basics | Lesson 01 |
| Testing buttons and inputs | Lesson 02 |
| Testing registration/login | Lesson 03 |
| Backend API testing | Lesson 04 |
| Mobile testing | Lesson 05 |
| Performance testing | Lesson 05 |
| Visual regression | Lesson 05 |

## Exercises and Projects

After completing the lessons, try these projects:

### Beginner Projects
1. **Todo App Testing** - Test a todo application covering CRUD operations
2. **Login Flow** - Complete authentication flow with validation
3. **Shopping Cart** - Add items, update quantities, checkout

### Intermediate Projects
1. **E-commerce Suite** - Product search, filtering, cart, checkout
2. **Social Media** - Posts, comments, likes, sharing
3. **Dashboard** - Charts, filters, data export

### Advanced Projects
1. **Multi-tenant App** - Different user roles and permissions
2. **Real-time Features** - WebSocket testing, live updates
3. **Mobile-First App** - Responsive design across devices

## Additional Resources

### Official Documentation
- [Playwright Docs](https://playwright.dev/docs/intro)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

### Tools
- [Playwright Test Generator](https://playwright.dev/docs/codegen) - `npx playwright codegen`
- [Playwright Inspector](https://playwright.dev/docs/debug) - `npx playwright test --debug`
- [Trace Viewer](https://playwright.dev/docs/trace-viewer) - `npx playwright show-trace`

### Community
- [GitHub](https://github.com/microsoft/playwright)
- [Discord](https://aka.ms/playwright/discord)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/playwright)

## Troubleshooting

### Tests not running?
```bash
# Verify Playwright installation
npx playwright --version

# Reinstall browsers
npx playwright install
```

### Import errors?
```bash
# Check package.json has @playwright/test
npm install -D @playwright/test
```

### Timeout issues?
- Increase timeout in `playwright.config.js`
- Check internet connection
- Verify target sites are accessible

## Next Steps

After completing all lessons:

1. ✅ Read the main [README.md](../README.md) for project overview
2. ✅ Check [QUICKSTART.md](../QUICKSTART.md) for command reference
3. ✅ Review [.claude.md](../.claude.md) for project context
4. ✅ Build your own test suite
5. ✅ Contribute to open source
6. ✅ Share your knowledge!

---

Happy Learning! 🎭🚀

*Start with [Lesson 01: Basic Navigation](./01-basic/) →*
