import { test, expect } from '@playwright/test';

test('Pos_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama sunaguu vunee maarga thadabadhaya nisaa');
  await page.getByText('මම සුනගූ වුනේ මාර්ග තඩබදය නිසා.').click();
});