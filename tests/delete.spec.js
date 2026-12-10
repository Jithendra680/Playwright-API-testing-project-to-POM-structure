const { test, expect } = require('../fixtures/apiFixtures');

test.describe('DELETE Booking API Tests', () => {
  test('DELETE /booking/:id - delete booking with valid token', async ({
    bookingApi,
    authToken,
    createdBooking,
  }) => {
    const deleteResponse = await bookingApi.deleteBooking(
      createdBooking.bookingId,
      authToken
    );

    expect(deleteResponse.status()).toBe(201);
    expect(deleteResponse.statusText()).toBe('Created');

    // Verify booking is removed
    const getResponse = await bookingApi.getBookingById(createdBooking.bookingId);
    expect(getResponse.status()).toBe(404);
    expect(getResponse.statusText()).toBe('Not Found');
  });

  test('DELETE /booking/:id - return 403 when token is missing', async ({
    bookingApi,
    createdBooking,
  }) => {
    const response = await bookingApi.deleteBooking(createdBooking.bookingId);

    expect(response.status()).toBe(403);
    expect(response.statusText()).toBe('Forbidden');
  });
});
