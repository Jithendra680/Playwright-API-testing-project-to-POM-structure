const { test, expect } = require('../fixtures/apiFixtures');

test.describe('API Health Check Tests', () => {
  test('GET /ping - verify API health endpoint is up', async ({ healthApi }) => {
    const startTime = Date.now();
    const response = await healthApi.checkHealth();
    const responseTime = Date.now() - startTime;

    expect(response.status()).toBe(201);
    expect(response.statusText()).toBe('Created');
    expect(response.ok()).toBeTruthy();
    expect(responseTime).toBeLessThan(5000);

    const headers = response.headers();
    expect(headers['content-type']).toContain('text/plain');
    expect(headers['date']).toBeDefined();

    const bodyText = await response.text();
    expect(bodyText).toBe('Created');
  });

  test('GET /booking - verify core bookings endpoint is reachable', async ({ bookingApi }) => {
    const startTime = Date.now();
    const response = await bookingApi.getAllBookings();
    const responseTime = Date.now() - startTime;

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.ok()).toBeTruthy();
    expect(responseTime).toBeLessThan(5000);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });
});
