import { test, expect } from '@playwright/test';

test('page title', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');
  await expect(page).toHaveTitle('Automation Testing Practice');
  console.log('complete')
  const c=await page.locator("//label[text()='Name:']");
  await expect(c).toBeVisible();
  console.log('complete1')
  await page.getByPlaceholder('Enter Name').fill('amol');
  await page.getByPlaceholder('Enter EMail').fill('abc@gmail.com');
  await page.getByPlaceholder('Enter Phone').fill('9923435464');
 
  await page.getByRole('button', { name: 'START' }).click();
   await page.locator("//a[text()='Blog']").click();
  console.log("change");
  await page.waitForTimeout(6000);
});
