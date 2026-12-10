const { test, expect } = require('../fixtures/apiFixtures');
const bookingData = require('../testData/bookingData.json');

test.describe('GET Booking API Tests', () => {
  test('GET /booking - retrieve all booking IDs', async ({ bookingApi }) => {
    const response = await bookingApi.getAllBookings();

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(typeof body[0].bookingid).toBe('number');
  });

  test('GET /booking/:id - retrieve booking by ID', async ({ bookingApi, createdBooking }) => {
    const response = await bookingApi.getBookingById(createdBooking.bookingId);

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.firstname).toBe(bookingData.createBooking.firstname);
    expect(body.lastname).toBe(bookingData.createBooking.lastname);
    expect(body.totalprice).toBe(bookingData.createBooking.totalprice);
    expect(body.depositpaid).toBe(bookingData.createBooking.depositpaid);
    expect(body.bookingdates.checkin).toBe(bookingData.createBooking.bookingdates.checkin);
    expect(body.bookingdates.checkout).toBe(bookingData.createBooking.bookingdates.checkout);
    expect(body.additionalneeds).toBe(bookingData.createBooking.additionalneeds);
  });

  test('GET /booking - filter bookings by firstname and lastname', async ({
    bookingApi,
    createdBooking,
  }) => {
    const response = await bookingApi.getAllBookings({
      firstname: createdBooking.data.firstname,
      lastname: createdBooking.data.lastname,
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    const bookingIds = body.map((item) => item.bookingid);
    expect(bookingIds).toContain(createdBooking.bookingId);
  });

  test('GET /booking/:id - return 404 for non-existent booking ID', async ({ bookingApi }) => {
    const response = await bookingApi.getBookingById(bookingData.invalidBookingId);

    expect(response.status()).toBe(404);
    expect(response.statusText()).toBe('Not Found');
  });
});
