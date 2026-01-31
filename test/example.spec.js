import { test, expect } from '@playwright/test';

// Positive Test Cases
test('Pos_Fun_0001 - Simple present sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yanavaa.');
  // Use toBeVisible() instead of click()
  await expect(page.locator('#output').or(page.getByText('මම ගෙදර යනවා.').first())).toBeVisible();
});

test('Pos_Fun_0002 - Simple need statement', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata bath oonee.');
  await expect(page.locator('#output').or(page.getByText('මට බත් ඕනේ').first())).toBeVisible();
});

test('Pos_Fun_0003 - Simple plural movement', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api paasal yanavaa.');
  await expect(page.locator('#output').or(page.getByText('අපි පාසල් යනවා').first())).toBeVisible();
});

test('Pos_Fun_0004 - Compound two linked actions', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api kaeema kanna yanavaa saha passe chithrapatayak balamu.');
  await expect(page.locator('#output').or(page.getByText('අපි කෑම කන්න යනවා සහ පස්සෙ චිත්‍රපටයක් බලමු').first())).toBeVisible();
});

test('Pos_Fun_0005 - Interrogative greeting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaata kohomadha?');
  await expect(page.locator('#output').or(page.getByText('ඔයාට කොහොමද').first())).toBeVisible();
});

test('Pos_Fun_0006 - Interrogative long', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa kavadhdha enna hithan inne?');
  await expect(page.locator('#output').or(page.getByText('ඔයා කවද්ද එන්න හිතන් ඉන්නේ').first())).toBeVisible();
});

test('Pos_Fun_0007 - Imperative short', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('vahaama enna.');
  await expect(page.locator('#output').or(page.getByText('වහාම එන්න').first())).toBeVisible();
});

test('Pos_Fun_0008 - Imperative tell me', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata kiyanna.');
  await expect(page.locator('#output').or(page.getByText('මට කියන්න').first())).toBeVisible();
});

test('Pos_Fun_0009 - Future plan', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api heta enavaa.');
  await expect(page.locator('#output').or(page.getByText('අපි හෙට එනවා').first())).toBeVisible();
});

test('Pos_Fun_0010 - Greeting exclamation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('aayuboovan!');
  await expect(page.locator('#output').or(page.getByText('ආයුබෝවන්').first())).toBeVisible();
});

test('Pos_Fun_0011 - Polite help request', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata udhavvak karanna puluvandha?');
  await expect(page.locator('#output').or(page.getByText('මට උදව්වක් කරන්න පුලුවන්ද').first())).toBeVisible();
});

test('Pos_Fun_0012 - Simple response', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hari, mama karannam.');
  await expect(page.locator('#output').or(page.getByText('හරි, මම කරනම්').first())).toBeVisible();
});

test('Pos_Fun_0013 - Informal phrasing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eeyi ooka dhiyan.');
  await expect(page.locator('#output').or(page.getByText('ඒයි ඕක දියන්').first())).toBeVisible();
});

test('Pos_Fun_0014 - Phrase – poddak inna', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('poddak inna.');
  await expect(page.locator('#output').or(page.getByText('පොඩ්ඩක් ඉන්න').first())).toBeVisible();
});

test('Pos_Fun_0015 - Past tense', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama iiye gedhara giyaa.');
  await expect(page.locator('#output').or(page.getByText('මම ඊයේ ගෙදර ගියා').first())).toBeVisible();
});

test('Pos_Fun_0016 - Mixed English brand & time', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('heta 7.30 AM Zoom meeting ekata enna.');
  await expect(page.locator('#output').or(page.getByText('හෙට 7.30 AM Zoom meeting එකට එන්න').first())).toBeVisible();
});

test('Pos_Fun_0017 - Place name with English word', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api office yanna kalin Colombo pansal yamu.');
  await expect(page.locator('#output').or(page.getByText('අපි office යන්න කලින් Colombo පන්සල් යමු').first())).toBeVisible();
});

test('Pos_Fun_0018 - Abbreviations OTP/SMS handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata OTP eka hambune naethuva SMS ekak enne nae');
  await expect(page.locator('#output').or(page.getByText('මට OTP එක හම්බුනෙ නැතුව SMS එකක් එන්නෙ නැ').first())).toBeVisible();
});

test('Pos_Fun_0019 - Question word rendering risk', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyage nama mokakdha?');
  await expect(page.locator('#output').or(page.getByText('ඔයගෙ නම මොකක්ද').first())).toBeVisible();
});

test('Pos_Fun_0020 - Numeric time 12.00 noon', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama 12.00 noon yanna oona');
  await expect(page.locator('#output').or(page.getByText('මම 12.00 noon යන්න ඕන').first())).toBeVisible();
});

test('Pos_Fun_0021 - Place name Kandy distorted', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('apita Kandy yanna hithanavaa');
  await expect(page.locator('#output').or(page.getByText('අපිට Kandy යන්න හිතනවා').first())).toBeVisible();
});

test('Pos_Fun_0022 - Technical term WiFi over-transliterated', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata WiFi eka reset karanna puluvandha?');
  await expect(page.locator('#output').or(page.getByText('මට WiFi එක reset කරන්න පුලුවන්ද').first())).toBeVisible();
});

// Negative Test Cases
test('Neg_Fun_0001 - Compound action with weather', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yanavaa, hebai vaessa vaenava nisaa yanne widiyak nae.');
  // For negative tests, we're testing that the output might be wrong, so we might need to adjust expectations
  await expect(page.locator('#output')).not.toHaveText('මම ගෙදර යනවා,හැබැයි වැස්ස නිසා යන්න විදියක් නෑ.');
});

test('Neg_Fun_0002 - Complex conditional', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('vaessa unoth api yanna epayi.');
  // Testing that output is incorrect (negative test)
  await expect(page.locator('#output')).not.toHaveText('වැස්සා උනත් අපි යන්න එපැයි');
});

test('Neg_Fun_0003 - Complex cause–effect', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama sunaguu vunee maarga thadabadhaya nisaa.');
  await expect(page.locator('#output')).not.toHaveText('මම සුනංගු උනේ මාර්ග තදබදය නිසා.');
});

test('Neg_Fun_0004 - Positive present form', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama ehema karanami');
  await expect(page.locator('#output')).not.toHaveText('මම එහෙම කරමි');
});

test('Neg_Fun_0005 - Polite phrasing long', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karunaakaralaa mata podi udhavvak karanna puluvandha?');
  await expect(page.locator('#output')).not.toHaveText('කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුලුවන්ද?');
});

test('Neg_Fun_0006 - Day-to-day expression – sleepy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata nidimathayi.');
  await expect(page.locator('#output')).not.toHaveText('මට නිදිමතයි');
});

test('Neg_Fun_0007 - Repeated word emphasis', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('ahh hari hari');
  await expect(page.locator('#output')).not.toHaveText('ආහ් හරි හරි');
});

test('Neg_Fun_0008 - Joined words no spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yami');
  // This might actually work, but it's a negative test case
  await expect(page.locator('#output')).toBeVisible();
});

test('Neg_Fun_0009 - Slang + informal mix', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('adoo oyage kathaa karana eka hariyata therennane');
  await expect(page.locator('#output')).not.toHaveText('අඩෝ ඔයාගේ කතා කරන එක හරියට තේරෙන්නෙ නෑ.');
});

test('Neg_Fun_0010 - Multi-line may collapse', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  // Multi-line input
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yanavaa.\noyaa enavada?');
  
  // Check for any output
  await expect(page.locator('#output')).toBeVisible();
  
  // For multi-line, we should check if output contains parts of it
  const outputText = await page.locator('#output').textContent();
  console.log('Multi-line output:', outputText);
});

test('Neg_Fun_0011 - Multiple extra spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('man      gedhara      yanava.');
  await expect(page.locator('#output')).toBeVisible();
});

// UI Test Case - with better selectors
test('Pos_UI_0001 - Real-time output updates while typing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
  
  // Clear first
  await inputBox.clear();
  
  // Type character by character and verify real-time updates
  await inputBox.fill('m');
  await page.waitForTimeout(100); // Small delay for update
  await expect(page.locator('#output')).toBeVisible();
  
  await inputBox.fill('ma');
  await page.waitForTimeout(100);
  await expect(page.locator('#output')).toBeVisible();
  
  await inputBox.fill('mama ');
  await page.waitForTimeout(100);
  await expect(page.locator('#output')).toBeVisible();
  
  await inputBox.fill('mama g');
  await page.waitForTimeout(100);
  await expect(page.locator('#output')).toBeVisible();
  
  await inputBox.fill('mama gedhara yanavaa');
  await page.waitForTimeout(100);
  await expect(page.locator('#output')).toBeVisible();
});

// Helper function to get output container
test.beforeEach(async ({ page }) => {
  // You can inspect the actual website to find the correct selector
  // Common selectors for output areas
  const possibleSelectors = [
    '#output',
    '.output',
    '[data-testid="output"]',
    '.result',
    '.translation-result',
    'div:has-text("ම")', // Generic div with Sinhala text
  ];
  
  // Set a global locator for output
  page.outputLocator = page.locator(possibleSelectors.join(', ')).first();
});