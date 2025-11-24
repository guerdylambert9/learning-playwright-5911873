import { Page, expect } from "@playwright/test";

export async function completeCheckout(page: Page) {
  //await page.goto("https://practicesoftwaretesting.com/");
  //await page.locator('[data-test="nav-home"]').click();
  await page.getByTestId("search-query").fill("Safety Goggles");
  await page.locator('[data-test="search-submit"]').click();
  await page.getByAltText("Safety Goggles").click();
  await page.locator('[data-test="add-to-cart"]').click();
  //  click on the nav cart
  await page.locator('[data-test="cart-quantity"]').click();
  // TO DO assert that the cart quantity is 1
  await page.locator('[data-test="proceed-1"]').click();
  await page.locator('[data-test="proceed-2"]').click();

  // TO DO validate that step indicator filter has a two & css background color green(rgb(51,153,51))
  // Billing section
  await page.getByPlaceholder("Your Street *").click();
  await page.waitForTimeout(5000);
  await page.getByPlaceholder("Your Street *").fill("125 Heatherwood dr.");
  await page.locator('[formcontrolname="city"]').click();
  await page.waitForTimeout(5000);
  await page.locator('[formcontrolname="city"]').fill("Royal Palm Beach");
  await page.locator('[formcontrolname="state"]').click();
  await page.waitForTimeout(5000);
  await page.locator("#state").fill("Florida");
  await page.getByPlaceholder("Your country *").click();
  await page.waitForTimeout(5000);
  await page.getByPlaceholder("Your country *").fill("United States");
  await page.getByPlaceholder("Your Postcode *").click();
  await page.waitForTimeout(5000);
  await page.getByPlaceholder("Your Postcode *").fill("33411");
  await page.getByTestId("proceed-3").click();


  // Payment section
  // TO DO validate the confirm button is disabled at first
  await page.locator("select#payment-method").selectOption("Credit Card");
  await page.getByTestId("credit_card_number").click();
  await page.getByTestId("credit_card_number").fill("4242-4242-4242-4242");
  await page.getByTestId("expiration_date").click();
  await page.getByTestId("expiration_date").fill("12/2030");
  await page.getByLabel("cvv").click();
  await page.getByLabel("cvv").fill("123");
  await page.getByTestId("card_holder_name").click();
  await page.getByTestId("card_holder_name").fill("Guerdy Lambert");
  await page.getByRole("button", { name: "Confirm" }).click();

  await expect(page.getByText("Payment was successful")).toBeVisible();
}
