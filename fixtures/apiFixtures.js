const { test: base, expect } = require('@playwright/test');
const { AuthApi } = require('../pages/authApi');
const { BookingApi } = require('../pages/bookingApi');
const { HealthApi } = require('../pages/healthApi');
const authData = require('../testData/authData.json');
const bookingData = require('../testData/bookingData.json');

const test = base.extend({
  healthApi: async ({ request }, use) => {
    await use(new HealthApi(request));
  },

  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },

  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },

  authToken: async ({ authApi }, use) => {
    const response = await authApi.generateToken(
      authData.validCredentials.username,
      authData.validCredentials.password
    );
    expect(response.status()).toBe(200);
    const body = await response.json();
    await use(body.token);
  },

  createdBooking: async ({ bookingApi, authToken }, use) => {
    const response = await bookingApi.createBooking(bookingData.createBooking);
    expect(response.status()).toBe(200);
    const body = await response.json();

    await use({
      bookingId: body.bookingid,
      data: body.booking,
    });

    // Clean up test booking after test finishes
    await bookingApi.deleteBooking(body.bookingid, authToken).catch(() => {});
  },
});

module.exports = { test, expect };
