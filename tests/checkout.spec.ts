import { test, expect } from "@playwright/test";
// import { loginTest } from "./login.spec.ts";
// import { completeCheckout } from "./utils/completeCheckout.spec.ts";  

// test.describe("checkout tests", () => {
//   test.use({ storageState: ".auth/customer01.json" });

//   test.beforeEach(async ({ page }) => {
//     await page.goto("https://practicesoftwaretesting.com/");
//   });

//   test("checkout - credit card", async({page}) => {
//     //await loginTest(page);
//     //await completeCheckout(page);
//   })

//   test("checkout - buy now pay later", async({page, headless}) => {
//     //await loginTest(page);

//     await page.locator('[data-test="nav-home"]').click();
//     await page.getByTestId("search-query").fill("Safety Goggles");
//     await page.locator('[data-test="search-submit"]').click();
//     await page.getByAltText("Safety Goggles").click();

//     await expect(page.getByText('Safety Goggles')).toBeVisible();
//     await page.locator('[data-test="add-to-cart"]').click();
//     await page.waitForTimeout(5000);
//     await expect(page.locator('[data-test="cart-quantity"]')).toContainText("1");
    
//     await page.locator('[data-test="cart-quantity"]').click();

//     await page.locator('[data-test="proceed-1"]').click();
//     await page.waitForTimeout(5000);
//     await expect(page.locator('div.step-indicator:has-text("1")')).toBeVisible();
    
//     await page.locator('[data-test="proceed-2"]').click();
//     await expect(
//       page.locator('div.step-indicator:has-text("2")')
//     ).toBeVisible();

//     // Billing section
//     await page.getByPlaceholder("Your Street *").click();
//     await page.waitForTimeout(5000);
//     await page.getByPlaceholder("Your Street *").fill("125 Heatherwood dr.");
//     await page.locator('[formcontrolname="city"]').click();
//     await page.waitForTimeout(5000);
//     await page.locator('[formcontrolname="city"]').fill("Royal Palm Beach");
//     await page.locator('[formcontrolname="state"]').click();
//     await page.waitForTimeout(5000);
//     await page.locator("#state").fill("Florida");
//     await page.getByPlaceholder("Your country *").click();
//     await page.waitForTimeout(5000);
//     await page.getByPlaceholder("Your country *").fill("United States");
//     await page.getByPlaceholder("Your Postcode *").click();
//     await page.waitForTimeout(5000);
//     await page.getByPlaceholder("Your Postcode *").fill("33411");
//     await page.getByTestId("proceed-3").click();

//     // Payment section
//     await page
//       .locator("select#payment-method")
//       .selectOption("Buy Now Pay Later");
//     await page
//       .getByTestId("monthly_installments")
//       .selectOption("6 Monthly Installments");

//     // TO DO click the confirm button
//     await expect(page.getByText("Payment was successful")).toBeVisible();

//     headless ? await test.step("visual test", async () => {
//       await expect(page).toHaveScreenshot("checkout-buy-nowpay-later.png", {
//         mask: [page.getByTitle("Practice Software Testing - Toolshop")],
//       });
//     }) : console.log("Running in Headed mode, no screenshot comparison");

//   });
// });

// test.describe("checkout testt", () => {
//   test("checkoutt", async ({page}) => {
//     //await loginTest(page);
//     await page.locator('[data-test="nav-home"]').click();
//     await page.getByTestId("search-query").fill("Safety Goggles");
//     //await page.getByLabel("type", { name: "Search" }).click();
//     await page.locator('[data-test="search-submit"]').click();
//     await page.getByAltText("Safety Goggles").click();

//     await page.locator('[data-test="add-to-cart"]').click();
//     //await page.getByTestId("btn-add-to-cart").click();

//     await page.locator('[data-test="cart-quantity"]').click();

//     await page.locator('[data-test="proceed-1"]').click();
//     await page.locator('[data-test="proceed-2"]').click();

//     // -------------------------- Billing --------------------------
//     // input street
//     await page.getByPlaceholder("Your Street *").click();
//     await page.waitForTimeout(5000);
//     await page.getByPlaceholder("Your Street *").fill("125 Heatherwood dr.");
//     //await page.locator('[data-test="city"]').fill("Royal Palm Beach");
//     // input city
//     await page.locator('[formcontrolname="city"]').click();
//     await page.waitForTimeout(5000);
//     await page.locator('[formcontrolname="city"]').fill("Royal Palm Beach");
//     //input state
//     await page.locator('[formcontrolname="state"]').click();
//     await page.waitForTimeout(5000);
//     await page.locator("#state").fill("Florida");
//     // country
//     await page.getByPlaceholder("Your country *").click();
//     //await page.locator('input[placeholder="Your country *"]').click();
//     await page.waitForTimeout(5000);
//     await page.getByPlaceholder("Your country *").fill("United States");
//     //await page.locator('input[placeholder="Your country *"]').fill('United States');

//     // postal code
//     await page.getByPlaceholder("Your Postcode *").click();
//     //await page.locator('[formcontrolname="postal_code"]').click();
//     await page.waitForTimeout(5000);
//     await page.getByPlaceholder("Your Postcode *").fill("33411");
//     //await page.locator('.form-control[formcontrolname="postal_code"').fill('33411');

//     // click Proceed to Checkout
//     await page.getByTestId("proceed-3").click();
//     // -------------------------- payment --------------------------
//     await page.locator("select#payment-method").selectOption("Credit Card");
//     // enter credit card number
//     await page.getByTestId("credit_card_number").click();
//     await page.getByTestId("credit_card_number").fill("4242-4242-4242-4242");
//     // enter expiration date
//     await page.getByTestId("expiration_date").click();
//     await page.getByTestId("expiration_date").fill("12/2030");
//     // enter cvv
//     await page.getByLabel("cvv").click();
//     await page.getByLabel("cvv").fill("123");
//     // enter card holder name
//     await page.getByTestId("card_holder_name").click();
//     await page.getByTestId("card_holder_name").fill("Guerdy Lambert");
//     // click confirm
//     //await page.getByTestId("confirm").click();
//     await page.getByRole("button", { name: "Confirm" }).click();

//     await expect(page.getByText("Payment was successful")).toBeVisible();
//   });

// });

// test.describe("checkout visual", () => {
//   test("checkout visual test", async({ page }) => {
//     //await loginTest(page);
//     //await completeCheckout(page);

//     await page.waitForLoadState("networkidle");
//     await expect(page).toHaveScreenshot("checkout-complete-customer01.png");
//   })
// });