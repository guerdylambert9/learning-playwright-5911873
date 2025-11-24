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
    
})

test("GET /product/{id}", async({request}) => {
    const apiUrl = "https://api.practicesoftwaretesting.com";
    const getProductResponse = await request.get(
      apiUrl + "/products/search?q=thor%20hammer"
    );

    expect(getProductResponse.status()).toBe(200);
    expect(getProductResponse.ok()).toBeTruthy();

    const productBody = await getProductResponse.json();
    const productId = productBody.data[0].id;

    const response = await request.get(apiUrl + "/products/" + productId);

    expect(response.status()).toBe(200 );
    const body = await response.json();

    expect(body.in_stock).toBe(true);
    expect(body.is_location_offer).toBe(false);
    expect(body.is_rental).toBe(false);
    expect(body.name).toBe("Thor Hammer");
    expect(body.price).toBe(11.14);
    
});