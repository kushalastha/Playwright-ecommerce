# Automation Exercise – Playwright Test Suite

End-to-end UI and API tests for [automationexercise.com](https://automationexercise.com), written with
[Playwright](https://playwright.dev) using the Page Object Model.

Covers all **26 UI test cases** from the site's [Test Cases](https://automationexercise.com/test_cases) page
and all **14 APIs** from its [API list](https://automationexercise.com/api_list).

## Setup

```bash
npm ci
npx playwright install chromium
cp .env.example .env   # optional – only needed to override BASE_URL
```

## Running tests

| Command               | What it does                          |
|-----------------------|---------------------------------------|
| `npm test`            | Run everything                        |
| `npm run test:ui`     | UI tests only (`tests/ui`)            |
| `npm run test:api`    | API tests only (`tests/api`)          |
| `npm run test:headed` | Run with a visible browser            |
| `npm run test:debug`  | Step through with the Playwright Inspector |
| `npm run report`      | Open the last HTML report             |

Run one file or test: `npx playwright test tests/ui/cart` or `npx playwright test -g "TC12"`.

## Project structure

```
components/     Reusable page parts: Header, Footer, Sidebar, ProductGrid, CartModal
pages/          Page objects (one per page), all extending BasePage
fixtures/       pageFixtures.js – custom `test` exposing page objects, apiHelper and test users
utils/          apiHelper (REST client), dataGenerator (Faker users), constants (routes, messages)
test-data/      Static data: products.json, users.json (payment card, messages), upload/
tests/ui/       UI specs, grouped by feature
tests/api/      API specs
```

## Test case map

| Spec | Site test cases |
|------|-----------------|
| `ui/auth/register.spec.js` | TC1 Register, TC5 Existing email |
| `ui/auth/login.spec.js` | TC2 Valid login, TC3 Invalid login |
| `ui/auth/logout.spec.js` | TC4 Logout |
| `ui/contactUs.spec.js` | TC6 Contact Us form |
| `ui/home.spec.js` | TC7 Test Cases page, TC10 Subscription, TC25/TC26 Scroll up |
| `ui/products/productDetails.spec.js` | TC8 Product detail, TC21 Review |
| `ui/products/searchProduct.spec.js` | TC9 Search, TC20 Cart after login |
| `ui/products/categoryBrand.spec.js` | TC18 Categories, TC19 Brands |
| `ui/cart/cart.spec.js` | TC11 Cart subscription, TC12 Add products, TC13 Quantity, TC17 Remove, TC22 Recommended |
| `ui/checkout/placeOrder.spec.js` | TC14, TC15, TC16 Place order, TC23 Address check, TC24 Invoice |
| `api/products.api.spec.js` | API 1, 2, 5, 6 |
| `api/brands.api.spec.js` | API 3, 4 |
| `api/user.api.spec.js` | API 7–14 |

## Writing tests

Always import `test` and `expect` from the fixtures file so page objects are available:

```js
import { test, expect } from '../../fixtures/pageFixtures';

test('example', async ({ homePage, header, registeredUser }) => {
    await homePage.open();
    await header.clickSignupLogin();
    // ...
});
```

Useful fixtures:

- **Page objects** – `homePage`, `productsPage`, `cartPage`, `checkoutPage`, … or `app` for all of them.
- **`newUser`** – random user data (not registered yet); deleted via API after the test.
- **`registeredUser`** – random user already created via the API (fast setup); deleted after the test.
- **`apiHelper`** – wrapper around the site's REST API.

Conventions:

- Prefer web-first assertions (`await expect(locator).toBeVisible()`) over `isVisible()`.
- Test data is generated per run (`utils/dataGenerator.js`), so tests can run in parallel.
- The site's API returns HTTP 200 for most errors – assert on `body.responseCode`, not the HTTP status.

## Known site quirks

- **"This website is under heavy load (queue full)"** – the public demo throttles bursts of traffic.
  Parallelism is capped at 3 workers and failed tests retry once; an occasional *flaky* result is the site, not the test.
- Google ads (incl. full-screen vignettes) are blocked in the fixtures because they intercept clicks.
- The "Your order has been placed successfully!" message only flashes before the redirect, so the
  order-placed page is asserted instead.
- The downloaded invoice does not include the customer name/amount, so only its format is checked.
