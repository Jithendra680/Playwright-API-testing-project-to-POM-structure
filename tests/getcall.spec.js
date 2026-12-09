
import { test, expect } from "@playwright/test";

test("Test Get API", async function ({ request }) {

    // Send GET request
    const response = await request.get(
        "https://jsonplaceholder.typicode.com/posts/1"
    );

    // Get response status code
    const responsestatus = response.status();
    console.log("Status Code:", responsestatus);

    // Get response status text
    const responsestatusText = response.statusText();
    console.log("Status Text:", responsestatusText);

    // Get response body
    const responsebody = await response.body();
    console.log("Response Body:", responsebody.toString());

    // Convert response into JSON
    const responsejson = await response.json();
    console.log("Response JSON:", responsejson);

    // Get response headers
    const responseheaders = await response.headers();
    console.log("Response Headers:", responseheaders);

    // Get response headers as array
    const responseheadersasarray = await response.headersArray();
    console.log("Headers Array:", responseheadersasarray);

    // Assertions

    // Status code validation
    expect(responsestatus).toBe(200);

    // Status text validation
    expect(responsestatusText).toBe("OK");

    // Response success validation
    expect(response.ok()).toBeTruthy();

    // JSON property validation
    expect(responsejson).toHaveProperty("userId", 1);
    expect(responsejson).toHaveProperty("id", 1);

    // Response body validation
    expect(responsejson.body).toContain("quia et suscipit");

    // Content type validation
    expect(responseheaders["content-type"]).toContain("application/json");

});
