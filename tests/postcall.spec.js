
import { test, expect } from "@playwright/test";

// TEST CASE 1: Authentication API

test("POST API - Authentication with Token", async ({ request }) => {

    const authData = {
        username: "admin",
        password: "password123"
    };

    const response = await request.post(
        "https://restful-booker.herokuapp.com/auth",
        {
            headers: {
                "Content-Type": "application/json"
            },
            data: authData
        }
    );

    // Status validation
    expect(response.status()).toBe(200);

    // Convert response to JSON
    const responseData = await response.json();

    console.log("Authentication Response:", responseData);

    // Token validation
    expect(responseData.token).toBeTruthy();
    expect(typeof responseData.token).toBe("string");

});


// TEST CASE 2: Create Booking API

test("POST API - Create Booking with Booking ID", async ({ request }) => {

    const bookingData = {
        firstname: "Jim",
        lastname: "Brown",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: "2018-01-01",
            checkout: "2019-01-01"
        },
        additionalneeds: "Breakfast"
    };

    const response = await request.post(
        "https://restful-booker.herokuapp.com/booking",
        {
            headers: {
                "Content-Type": "application/json"
            },
            data: bookingData
        }
    );

    // Status code validation
    expect(response.status()).toBe(200);

    // Convert response into JSON
    const responseData = await response.json();

    console.log("Booking Response:", responseData);

    // Booking ID validation
    expect(responseData.bookingid).toBeTruthy();
    expect(typeof responseData.bookingid).toBe("number");

    // Response data validation
    expect(responseData.booking.firstname).toBe(bookingData.firstname);

    expect(responseData.booking.lastname).toBe(bookingData.lastname);

    expect(responseData.booking.totalprice).toBe(bookingData.totalprice);

    expect(responseData.booking.depositpaid).toBe(bookingData.depositpaid);

    // Nested JSON validation
    expect(responseData.booking.bookingdates.checkin).toBe(bookingData.bookingdates.checkin);

    expect(responseData.booking.bookingdates.checkout).toBe(bookingData.bookingdates.checkout);

    expect(responseData.booking.additionalneeds).toBe(bookingData.additionalneeds);

});
