const { test, expect } = require('../fixtures/apiFixtures');
const authData = require('../testData/authData.json');

test.describe('Authentication API Tests', () => {
  test('POST /auth - generate token with valid credentials', async ({ authApi }) => {
    const response = await authApi.generateToken(
      authData.validCredentials.username,
      authData.validCredentials.password
    );

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.token).toBeTruthy();
    expect(typeof body.token).toBe('string');
  });

  test('POST /auth - reject invalid credentials', async ({ authApi }) => {
    const response = await authApi.generateToken(
      authData.invalidCredentials.username,
      authData.invalidCredentials.password
    );

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });
});
