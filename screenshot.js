const { firefox } = require('playwright');

(async () => {
  console.log('Launching browser...');
  const browser = await firefox.launch({
    args: [
      '--disable-dev-shm-usage',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-gpu',
      '--disable-web-security'
    ]
  });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', {
    waitUntil: 'domcontentloaded',
    timeout: 30000
  });

  console.log('Waiting for page to load...');
  await page.waitForTimeout(2000);

  console.log('Taking screenshot...');
  await page.screenshot({ path: 'screenshot.png', fullPage: true });

  await browser.close();
  console.log('Screenshot saved to screenshot.png');
})().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
