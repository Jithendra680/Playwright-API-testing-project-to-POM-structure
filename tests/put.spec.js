const { test, expect } = require('../fixtures/apiFixtures');
const bookingData = require('../testData/bookingData.json');

test.describe('PUT Booking API Tests', () => {
  test('PUT /booking/:id - update complete booking with valid token', async ({
    bookingApi,
    authToken,
    createdBooking,
  }) => {
    const updatedPayload = bookingData.putUpdateBooking;
    const response = await bookingApi.updateBooking(
      createdBooking.bookingId,
      updatedPayload,
      authToken
    );

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.firstname).toBe(updatedPayload.firstname);
    expect(body.lastname).toBe(updatedPayload.lastname);
    expect(body.totalprice).toBe(updatedPayload.totalprice);
    expect(body.depositpaid).toBe(updatedPayload.depositpaid);
    expect(body.bookingdates.checkin).toBe(updatedPayload.bookingdates.checkin);
    expect(body.bookingdates.checkout).toBe(updatedPayload.bookingdates.checkout);
    expect(body.additionalneeds).toBe(updatedPayload.additionalneeds);
  });

  test('PUT /booking/:id - return 403 when token is missing', async ({
    bookingApi,
    createdBooking,
  }) => {
    const response = await bookingApi.updateBooking(
      createdBooking.bookingId,
      bookingData.putUpdateBooking
    );

    expect(response.status()).toBe(403);
    expect(response.statusText()).toBe('Forbidden');
  });
});
