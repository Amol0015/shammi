import{ test,expect} from '@playwright/test';


    test('Mock API', async ({ page }) => {
  await page.route('https://demo.playwright.dev/api-mocking/api/v1/fruits', async route => {
    const response = await route.fetch();
    const json = await response.json();

    json.push({ name: "jackfruit", id: 101 });

    await route.fulfill({ response, json });
  });

  await page.goto('https://demo.playwright.dev/api-mocking/');

  await page.waitForTimeout(8000);
})