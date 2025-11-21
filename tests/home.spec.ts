import { test, expect} from "@playwright/test"

test.describe("Home page with no auth", () => {
  test.beforeEach(async({page}) => {
    await page.goto("http://practicesoftwaretesting.com/");
  })

  test("visual test", async ({ page }) => {
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("home-page-no-auth.png", {
      mask: [page.getByTitle("Practice Software Testing - Toolshop")]
    });
  })
  test("Check Sign in", async ({ page }) => {
    await expect(page.getByTestId("nav-sign-in")).toHaveText("Sign in");

    //await page.goto("XXXXXXXXXXXXXXXXXXXXXXX")
    //await expect(page).toHaveTitle("Google")
    //await page.locator("textarea[name='q']").fill("Playwright")
    //await page.keyboard.press("Enter")
    //await page.waitForTimeout(5000)
    //const title = await page.title()
    //console.log("Page title is: ", title)
    //await expect(page).toHaveTitle(/Playwright/)
    //await page.waitForTimeout(3000)
    //await page.close()
  });

  test("validate Page title", async ({ page }) => {
    await expect(page).toHaveTitle(
      "Practice Software Testing - Toolshop - v5.0"
    );
  });

  test("grid loads with 9 items", async ({ page }) => {
    const productGrid = page.locator(".col-md-9");
    await expect(productGrid.getByRole("link")).toHaveCount(9);
  });

  test("search for thor hammer", async({ page }) => {
    await page.getByTestId("search-query").fill("Thor Hammer");
    page.getByTestId("search-submit").click();
    var thorHammer = page.getByAltText("Thor Hammer");
    const productGrid = page.locator(".col-md-9");
    await expect(productGrid.getByRole("link")).toHaveCount(1);
    await expect(thorHammer).toBeVisible();
    });
});

test.describe("Home page customer 01 auth", () => {
  test.use({ storageState: ".auth/customer01.json" });
  test.beforeEach(async({page}) => {
    await page.goto("http://practicesoftwaretesting.com/");
  })

  test("visual test authorized", async ({ page }) => {
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot("home-page-customer-01.png", {
      mask: [page.getByTitle("Practice Software Testing - Toolshop")],
    });
  })
  test("check customer 01 is signed in", async ({ page }) => {
    await expect(page.getByTestId("nav-sign-in")).not.toBeVisible();
    await expect(page.getByTestId("nav-menu")).toContainText("Jane Doe");
  });

  
});