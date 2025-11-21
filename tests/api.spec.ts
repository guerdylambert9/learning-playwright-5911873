import { test, expect } from "@playwright/test"
import { request } from "http";

test("GET /products", async ({ request }) => {
    const apiUrl = "https://api.practicesoftwaretesting.com";
    const response = await request.get(apiUrl + "/products");

    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()

    const body = await response.json();
    expect(body.data.length).toBe(9);
    expect(body.total).toBe(53);
    //console.log(body);
    //expect(await response.json()).toEqual(expect.arrayContaining([])
});

test("POST /users/login", async ({ request }) => {
    const apiUrl = "https://api.practicesoftwaretesting.com";
    const response = await request.post(apiUrl + "/users/login", {
        data: {
            email: "customer@practicesoftwaretesting.com",
            password: "welcome01"
        },
    });

    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()

    const body = await response.json();
    //console.log(body);
    expect (body.access_token).toBeTruthy();
    //expect(body.data.email).toBe("customer@practicesoftwaretesting.com");
    // expect(body.data.name).toBe("Test Customer");
    // expect(body.data.id).toBe("1");
    // expect(body.data.token).toBeTruthy();
 
})