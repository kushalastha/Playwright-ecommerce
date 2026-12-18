import { test, expect } from '@playwright/test';



test('Register user', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Automation Exercise');

  await page.locator('a[href="/login"]').click();
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

  const name = `Avi Karki`;
  const email = `avi${Date.now()}@yopmail.com`;

  await page.locator('input[data-qa="signup-name"]').fill(name);
  await page.locator('input[data-qa="signup-email"]').fill(email);
  await page.getByRole('button', { name: 'Signup' }).click();

  await expect(page.getByText('Enter Account Information')).toBeVisible();

  await page.getByRole('radio', { name: 'Mr.' }).check();
  await page.locator('input[data-qa="password"]').fill('Avi@123');
  await page.locator('#days').selectOption({ label: '10' });
  await page.locator('#months').selectOption({ label: 'May' });
  await page.locator('#years').selectOption({ label: '1990' });
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
  await page.getByRole('checkbox', { name: 'Receive special offers from our partners!' }).check();
  await page.locator('input[data-qa="first_name"]').fill('Avi');
  await page.locator('input[data-qa="last_name"]').fill('Karki');
  await page.locator('input[data-qa="company"]').fill('Aviraaa Company');
  await page.locator('input[data-qa="address"]').fill('123 Main St');
  await page.locator('input[data-qa="address2"]').fill('Apt 4B'); 
  await page.getByLabel('Country *').selectOption({ label: 'United States' });
  await page.locator('input[data-qa="state"]').fill('California');
  await page.locator('input[data-qa="city"]').fill('Los Angeles');
  await page.locator('input[data-qa="zipcode"]').fill('90001');
  await page.locator('input[data-qa="mobile_number"]').fill('+1 1234567890');
  

  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(page.getByText('Account Created!')).toBeVisible();

  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(page.getByText(`Logged in as ${name}`)).toBeVisible();

  await page.getByRole('link', { name: ' Delete Account' }).click();
  await expect(page.getByText('Account Deleted!')).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
});