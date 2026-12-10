const { test, expect } = require('../fixtures/apiFixtures');
const bookingData = require('../testData/bookingData.json');

test.describe('POST Booking API Tests', () => {
  test('POST /booking - create a new booking', async ({ bookingApi, authToken }) => {
    const payload = bookingData.createBooking;
    const response = await bookingApi.createBooking(payload);

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.bookingid).toBeTruthy();
    expect(typeof body.bookingid).toBe('number');
    expect(body.booking.firstname).toBe(payload.firstname);
    expect(body.booking.lastname).toBe(payload.lastname);
    expect(body.booking.totalprice).toBe(payload.totalprice);
    expect(body.booking.depositpaid).toBe(payload.depositpaid);
    expect(body.booking.bookingdates.checkin).toBe(payload.bookingdates.checkin);
    expect(body.booking.bookingdates.checkout).toBe(payload.bookingdates.checkout);
    expect(body.booking.additionalneeds).toBe(payload.additionalneeds);

    // Clean up created booking
    await bookingApi.deleteBooking(body.bookingid, authToken);
  });
});
