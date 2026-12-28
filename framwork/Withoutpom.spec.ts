import{test,expect} from '@playwright/test'

test('valid login test',async({page})=>{
    await page.goto('');
    await page.locator('').fill('');
    await page.locator('').fill('');
     await page.locator('').click();
     await expect(page).toHaveURL('');
})

test('invalid login test',async({page})=>{
    await page.goto('');
    await page.locator('').fill('');
    await page.locator('').fill('');
     await page.locator('').click();
     await expect(page)
})