const { test, expect } = require('../fixtures/apiFixtures');
const bookingData = require('../testData/bookingData.json');

test.describe('PATCH Booking API Tests', () => {
  test('PATCH /booking/:id - partially update booking fields', async ({
    bookingApi,
    authToken,
    createdBooking,
  }) => {
    const partialPayload = bookingData.patchUpdateBooking;
    const response = await bookingApi.partialUpdateBooking(
      createdBooking.bookingId,
      partialPayload,
      authToken
    );

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    // Updated fields
    expect(body.firstname).toBe(partialPayload.firstname);
    expect(body.totalprice).toBe(partialPayload.totalprice);
    expect(body.additionalneeds).toBe(partialPayload.additionalneeds);

    // Unchanged fields remain intact
    expect(body.lastname).toBe(createdBooking.data.lastname);
    expect(body.depositpaid).toBe(createdBooking.data.depositpaid);
    expect(body.bookingdates.checkin).toBe(createdBooking.data.bookingdates.checkin);
    expect(body.bookingdates.checkout).toBe(createdBooking.data.bookingdates.checkout);
  });

  test('PATCH /booking/:id - return 403 when token is missing', async ({
    bookingApi,
    createdBooking,
  }) => {
    const response = await bookingApi.partialUpdateBooking(
      createdBooking.bookingId,
      bookingData.patchUpdateBooking
    );

    expect(response.status()).toBe(403);
    expect(response.statusText()).toBe('Forbidden');
  });
});
