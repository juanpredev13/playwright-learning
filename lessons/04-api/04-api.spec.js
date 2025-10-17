const { test, expect } = require('@playwright/test');

/**
 * API Testing Examples
 * Learn: API requests, responses, mocking, and combining UI + API tests
 */

test.describe('API Testing with Playwright', () => {

  test('should make a GET request', async ({ request }) => {
    // Make GET request
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    // Verify status code
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    // Parse and verify JSON response
    const data = await response.json();
    expect(data).toHaveProperty('userId');
    expect(data).toHaveProperty('id', 1);
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('body');

    console.log('Post title:', data.title);
  });

  test('should make a POST request', async ({ request }) => {
    const newPost = {
      title: 'Playwright Test Post',
      body: 'This is a test post created by Playwright',
      userId: 1
    };

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: newPost
    });

    expect(response.status()).toBe(201);

    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data.title).toBe(newPost.title);
    expect(data.body).toBe(newPost.body);
    expect(data.userId).toBe(newPost.userId);
  });

  test('should make a PUT request', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated body content',
      userId: 1
    };

    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: updatedPost
    });

    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.title).toBe(updatedPost.title);
    expect(data.body).toBe(updatedPost.body);
  });

  test('should make a DELETE request', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);
  });

  test('should handle request headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
      headers: {
        'Accept': 'application/json',
        'Custom-Header': 'test-value'
      }
    });

    expect(response.ok()).toBeTruthy();

    // Check response headers
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');
  });

  test('should handle query parameters', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        userId: 1,
        _limit: 5
      }
    });

    expect(response.ok()).toBeTruthy();

    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBeLessThanOrEqual(5);
  });

});

test.describe('API Response Validation', () => {

  test('should validate response structure', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

    const user = await response.json();

    // Validate user object structure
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

  test('should validate array response', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');

    const posts = await response.json();

    // Verify it's an array
    expect(Array.isArray(posts)).toBeTruthy();

    // Verify array has items
    expect(posts.length).toBeGreaterThan(0);

    // Verify first item structure
    expect(posts[0]).toHaveProperty('userId');
    expect(posts[0]).toHaveProperty('id');
    expect(posts[0]).toHaveProperty('title');
    expect(posts[0]).toHaveProperty('body');
  });

  test('should handle error responses', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/999999');

    // This API returns 404 for non-existent resources
    // Note: Some APIs might return 200 with null, so check your API behavior
    const data = await response.json();
    console.log('Response for non-existent resource:', data);
  });

});

test.describe('Combining UI and API Tests', () => {

  test('should verify UI displays API data correctly', async ({ page, request }) => {
    // Step 1: Get data from API
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
    const userData = await response.json();

    console.log('User from API:', userData.name);

    // Step 2: Visit a page that should display this data
    // (This is a demonstration - you'd use your actual application)
    await page.goto('https://jsonplaceholder.typicode.com/');

    // In a real scenario, you'd verify the UI displays the API data correctly
    // For example:
    // const displayedName = await page.locator('.user-name').textContent();
    // expect(displayedName).toBe(userData.name);
  });

  test('should create data via API and verify in UI', async ({ page, request }) => {
    // Step 1: Create data via API
    const newPost = {
      title: 'Test Post',
      body: 'Created via API',
      userId: 1
    };

    const createResponse = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: newPost
    });

    const createdPost = await createResponse.json();
    console.log('Created post with ID:', createdPost.id);

    // Step 2: Verify via API GET request
    const getResponse = await request.get(`https://jsonplaceholder.typicode.com/posts/${createdPost.id}`);
    const fetchedPost = await getResponse.json();

    expect(fetchedPost.title).toBe(newPost.title);

    // Step 3: In real app, navigate to UI and verify it's displayed
    // await page.goto(`/posts/${createdPost.id}`);
    // await expect(page.locator('h1')).toHaveText(newPost.title);
  });

});

test.describe('API Mocking and Interception', () => {

  test('should mock API response', async ({ page }) => {
    // Intercept API call and return mock data
    await page.route('**/api/user', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 1,
          name: 'Mocked User',
          email: 'mock@example.com'
        })
      });
    });

    // Now when the page makes a request to /api/user, it gets our mock data
    // Navigate to your application
    // await page.goto('http://localhost:3000');
  });

  test('should intercept and modify API response', async ({ page }) => {
    await page.route('**/jsonplaceholder.typicode.com/posts/1', async route => {
      // Get the original response
      const response = await route.fetch();
      const json = await response.json();

      // Modify the response
      json.title = 'Modified by Playwright';

      // Fulfill with modified data
      await route.fulfill({
        response,
        json
      });
    });

    await page.goto('https://jsonplaceholder.typicode.com/');

    // If the page fetches /posts/1, it will get the modified response
  });

  test('should abort certain API calls', async ({ page }) => {
    // Block analytics or tracking requests
    await page.route('**/google-analytics.com/**', route => route.abort());
    await page.route('**/analytics/**', route => route.abort());

    await page.goto('https://example.com');

    // Analytics requests will be blocked
  });

  test('should monitor network requests', async ({ page }) => {
    const requests = [];

    // Listen to all requests
    page.on('request', request => {
      requests.push({
        url: request.url(),
        method: request.method()
      });
    });

    await page.goto('https://example.com');

    // Log all requests made
    console.log('Total requests:', requests.length);
    requests.forEach(req => {
      console.log(`${req.method} ${req.url}`);
    });
  });

});

test.describe('Authentication with API', () => {

  test('should authenticate via API and use session in UI', async ({ page, request }) => {
    // Step 1: Login via API
    const loginResponse = await request.post('https://the-internet.herokuapp.com/authenticate', {
      form: {
        username: 'tomsmith',
        password: 'SuperSecretPassword!'
      }
    });

    // Step 2: The session cookie is automatically stored in the context
    // Now navigate to protected page
    await page.goto('https://the-internet.herokuapp.com/secure');

    // Step 3: Verify we're logged in
    // (This particular site might not work exactly this way, but this is the pattern)
  });

});
