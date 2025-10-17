# Lesson 04: API Testing

## Overview

This lesson covers API testing with Playwright's built-in request context. Learn to test backend endpoints, validate responses, mock APIs, and combine UI and API testing for comprehensive test coverage.

## Learning Objectives

- Make HTTP requests (GET, POST, PUT, DELETE)
- Validate API responses
- Test response structure and data
- Handle request headers and parameters
- Mock API responses
- Combine UI and API tests
- Intercept network requests

## Key Concepts

### 1. Making API Requests

```javascript
// GET request
const response = await request.get('https://api.example.com/users');

// POST request
const response = await request.post('https://api.example.com/users', {
  data: { name: 'John', email: 'john@example.com' }
});

// PUT request
const response = await request.put('https://api.example.com/users/1', {
  data: { name: 'John Updated' }
});

// DELETE request
const response = await request.delete('https://api.example.com/users/1');
```

**When to use**:
- Testing backend APIs directly
- Setting up test data
- Verifying API contracts
- Performance testing

### 2. Response Validation

```javascript
const response = await request.get('https://api.example.com/users/1');

// Status code
expect(response.ok()).toBeTruthy();
expect(response.status()).toBe(200);

// Response body
const data = await response.json();
expect(data).toHaveProperty('id');
expect(data.email).toBe('john@example.com');

// Response headers
const contentType = response.headers()['content-type'];
expect(contentType).toContain('application/json');
```

### 3. Request Headers and Parameters

```javascript
// With headers
const response = await request.get('https://api.example.com/users', {
  headers: {
    'Authorization': 'Bearer token123',
    'Accept': 'application/json'
  }
});

// With query parameters
const response = await request.get('https://api.example.com/users', {
  params: {
    page: 1,
    limit: 10,
    sort: 'name'
  }
});
```

### 4. API Mocking

```javascript
// Mock API response
await page.route('**/api/users', async route => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ id: 1, name: 'Mocked User' })
  });
});

// Modify real response
await page.route('**/api/users', async route => {
  const response = await route.fetch();
  const json = await response.json();

  json.name = 'Modified Name';

  await route.fulfill({ response, json });
});
```

### 5. Network Interception

```javascript
// Listen to requests
page.on('request', request => {
  console.log(request.url(), request.method());
});

// Listen to responses
page.on('response', response => {
  console.log(response.url(), response.status());
});

// Wait for specific request
const [response] = await Promise.all([
  page.waitForResponse('**/api/users'),
  page.click('button')
]);
```

## Code Examples Explained

### Example 1: GET Request

```javascript
test('should make a GET request', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data).toHaveProperty('userId');
  expect(data).toHaveProperty('id', 1);
  expect(data).toHaveProperty('title');
});
```

**What it demonstrates**: Basic API GET request and response validation.

**Real-world applications**:
- Fetching user data
- Getting product listings
- Retrieving configuration
- Health checks

### Example 2: POST Request

```javascript
test('should make a POST request', async ({ request }) => {
  const newPost = {
    title: 'Playwright Test Post',
    body: 'This is a test post',
    userId: 1
  };

  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: newPost
  });

  expect(response.status()).toBe(201);

  const data = await response.json();
  expect(data).toHaveProperty('id');
  expect(data.title).toBe(newPost.title);
});
```

**What it demonstrates**: Creating resources via API.

**Real-world applications**:
- User registration
- Creating posts/comments
- Submitting forms
- Uploading data

### Example 3: Response Structure Validation

```javascript
test('should validate response structure', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  const user = await response.json();

  expect(user).toMatchObject({
    id: expect.any(Number),
    name: expect.any(String),
    username: expect.any(String),
    email: expect.any(String),
    address: expect.objectContaining({
      street: expect.any(String),
      city: expect.any(String)
    })
  });
});
```

**What it demonstrates**: Validating complex response structures.

**Real-world applications**:
- API contract testing
- Schema validation
- Backward compatibility checks
- Integration testing

### Example 4: Combining UI and API

```javascript
test('should create data via API and verify in UI', async ({ page, request }) => {
  // Step 1: Create via API
  const response = await request.post('https://api.example.com/posts', {
    data: { title: 'Test Post', body: 'Content' }
  });

  const post = await response.json();

  // Step 2: Verify in UI
  await page.goto(`https://example.com/posts/${post.id}`);
  await expect(page.getByRole('heading')).toHaveText('Test Post');
  await expect(page.getByText('Content')).toBeVisible();
});
```

**What it demonstrates**: Efficient test setup using API + UI verification.

**Real-world applications**:
- Setting up test data
- Testing UI after backend changes
- End-to-end workflows
- Performance optimization

## Real-World Use Cases

### 1. User Authentication Flow

```javascript
test('login via API and use session in UI', async ({ page, request }) => {
  // Login via API
  const loginResponse = await request.post('https://myapp.com/api/login', {
    data: {
      email: 'user@example.com',
      password: 'password123'
    }
  });

  expect(loginResponse.ok()).toBeTruthy();

  const { token } = await loginResponse.json();

  // Use token in UI
  await page.goto('https://myapp.com/dashboard');

  // Session cookie automatically available
  await expect(page.getByText('Welcome back')).toBeVisible();
});
```

### 2. Testing API Error Handling

```javascript
test('handle API errors gracefully', async ({ page, request }) => {
  // Mock failed API response
  await page.route('**/api/users', route => {
    route.fulfill({
      status: 500,
      body: JSON.stringify({ error: 'Internal Server Error' })
    });
  });

  await page.goto('https://myapp.com/users');

  // Verify error is displayed
  await expect(page.getByText('Failed to load users')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible();
});
```

### 3. Data Setup for UI Tests

```javascript
test('create test data and verify in UI', async ({ page, request }) => {
  // Create multiple items via API (fast)
  const items = await Promise.all([
    request.post('https://myapp.com/api/items', {
      data: { name: 'Item 1', price: 10 }
    }),
    request.post('https://myapp.com/api/items', {
      data: { name: 'Item 2', price: 20 }
    }),
    request.post('https://myapp.com/api/items', {
      data: { name: 'Item 3', price: 30 }
    })
  ]);

  // Verify in UI
  await page.goto('https://myapp.com/items');

  await expect(page.getByText('Item 1')).toBeVisible();
  await expect(page.getByText('Item 2')).toBeVisible();
  await expect(page.getByText('Item 3')).toBeVisible();
});
```

### 4. Testing Search with API Validation

```javascript
test('search functionality with API verification', async ({ page, request }) => {
  await page.goto('https://myapp.com/search');

  // Enter search term
  await page.getByPlaceholder('Search...').fill('playwright');
  await page.getByRole('button', { name: 'Search' }).click();

  // Intercept search API call
  const [response] = await Promise.all([
    page.waitForResponse('**/api/search?q=playwright'),
    page.waitForLoadState('networkidle')
  ]);

  // Validate API response
  const results = await response.json();
  expect(results.length).toBeGreaterThan(0);
  expect(results[0]).toHaveProperty('title');

  // Verify UI matches API results
  for (const result of results.slice(0, 5)) {
    await expect(page.getByText(result.title)).toBeVisible();
  }
});
```

## Common Patterns

### Pattern 1: API Health Check

```javascript
test('verify API is healthy', async ({ request }) => {
  const response = await request.get('https://api.example.com/health');

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const health = await response.json();
  expect(health.status).toBe('healthy');
  expect(health.database).toBe('connected');
});
```

### Pattern 2: Pagination Testing

```javascript
test('test API pagination', async ({ request }) => {
  // Get first page
  const page1 = await request.get('https://api.example.com/items', {
    params: { page: 1, limit: 10 }
  });

  const data1 = await page1.json();
  expect(data1.items).toHaveLength(10);
  expect(data1.page).toBe(1);
  expect(data1.totalPages).toBeGreaterThan(1);

  // Get second page
  const page2 = await request.get('https://api.example.com/items', {
    params: { page: 2, limit: 10 }
  });

  const data2 = await page2.json();
  expect(data2.items).toHaveLength(10);

  // Verify different data
  expect(data1.items[0].id).not.toBe(data2.items[0].id);
});
```

### Pattern 3: Authorization Testing

```javascript
test('verify API authorization', async ({ request }) => {
  // Without auth - should fail
  const unauthResponse = await request.get('https://api.example.com/protected');
  expect(unauthResponse.status()).toBe(401);

  // With valid token - should succeed
  const authResponse = await request.get('https://api.example.com/protected', {
    headers: { 'Authorization': 'Bearer valid-token' }
  });
  expect(authResponse.ok()).toBeTruthy();

  // With invalid token - should fail
  const invalidResponse = await request.get('https://api.example.com/protected', {
    headers: { 'Authorization': 'Bearer invalid-token' }
  });
  expect(invalidResponse.status()).toBe(403);
});
```

## Best Practices

### ✅ DO

1. **Validate response structure**
   ```javascript
   const data = await response.json();
   expect(data).toMatchObject({
     id: expect.any(Number),
     name: expect.any(String)
   });
   ```

2. **Use API for test data setup**
   ```javascript
   // Fast - uses API
   await request.post('/api/users', { data: userData });

   // Slow - uses UI
   await fillRegistrationForm(userData);
   ```

3. **Test both happy and error paths**
   ```javascript
   test('handles 404 gracefully', async ({ request }) => {
     const response = await request.get('/api/users/99999');
     expect(response.status()).toBe(404);
   });
   ```

4. **Mock external APIs**
   ```javascript
   await page.route('**/external-api.com/**', route => {
     route.fulfill({ json: { mocked: true } });
   });
   ```

### ❌ DON'T

1. **Don't ignore status codes**
   ```javascript
   // Bad - might hide errors
   const data = await response.json();

   // Good - check status first
   expect(response.ok()).toBeTruthy();
   const data = await response.json();
   ```

2. **Don't test UI when API is enough**
   ```javascript
   // If testing API endpoint, test it directly
   const response = await request.get('/api/users');

   // Don't navigate to UI just to trigger API
   ```

3. **Don't hardcode test data**
   ```javascript
   // Bad
   expect(data.users.length).toBe(42);

   // Good
   expect(data.users.length).toBeGreaterThan(0);
   expect(data.users).toEqual(expect.arrayContaining([
     expect.objectContaining({ id: expect.any(Number) })
   ]));
   ```

## Troubleshooting

### Issue: CORS errors in tests

**Solution**: Playwright request context bypasses CORS. Use UI tests for CORS validation.

### Issue: Authentication not persisting

**Solution**: Ensure cookies are set in same context:
```javascript
const context = await browser.newContext();
await context.request.post('/api/login', { data: credentials });
const page = await context.newPage();
```

### Issue: Response timing out

**Solution**: Increase timeout or check API availability:
```javascript
const response = await request.get(url, { timeout: 30000 });
```

## Exercises

### Exercise 1: CRUD Operations
Create tests for complete CRUD (Create, Read, Update, Delete) operations on a resource.

### Exercise 2: API + UI Flow
Test creating an item via API, then editing it via UI, and verify via API.

### Exercise 3: Error Scenarios
Test all error responses (400, 401, 403, 404, 500) and verify appropriate handling.

## Summary

- ✅ Making HTTP requests (GET, POST, PUT, DELETE)
- ✅ Response validation and structure testing
- ✅ Request headers and parameters
- ✅ API mocking and interception
- ✅ Combining UI and API tests
- ✅ Network monitoring

## Next Steps

Move to **Lesson 05: Advanced Features** to learn about:
- Screenshots and videos
- Multiple tabs and windows
- Mobile emulation
- Network interception
- Performance testing
