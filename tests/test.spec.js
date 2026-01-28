const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  const filePath = path.resolve(__dirname, '../index.html');
  const fileUrl = 'file:///' + filePath.replace(/\\/g, '/');

  console.log('Opening file:', fileUrl);

  await page.goto(fileUrl);


  const button = await page.$('button');
  if (button) {
    console.log('Found Button');
    await button.click();
    console.log('Button Clicked');
  }

  const text = await page.textContent('p');

  if (text.trim() === 'Hello') {
    console.log('Test Passed');
  } else {
    console.log('Test Failed');
  }

  await browser.close();
})();
