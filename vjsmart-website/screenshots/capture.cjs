const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/tmp/chrome-headless-shell-linux64/chrome-headless-shell',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });

  const pages = [
    { name: '01-homepage', url: 'http://localhost:5175/' },
    { name: '02-about', url: 'http://localhost:5175/about' },
    { name: '03-products-hub', url: 'http://localhost:5175/products' },
    { name: '04-product-switches', url: 'http://localhost:5175/products/smart-touch-switches' },
    { name: '05-services', url: 'http://localhost:5175/services' },
    { name: '06-contact', url: 'http://localhost:5175/contact' },
    { name: '07-get-quote', url: 'http://localhost:5175/get-quote' },
    { name: '08-blog', url: 'http://localhost:5175/blog' },
    { name: '09-faq', url: 'http://localhost:5175/faq' },
    { name: '10-solutions', url: 'http://localhost:5175/solutions' },
    { name: '11-projects', url: 'http://localhost:5175/projects' },
  ];

  for (const p of pages) {
    try {
      const page = await browser.newPage();
      await page.setViewport({ width: 1440, height: 900 });
      await page.setRequestInterception(true);
      page.on('request', req => {
        if (req.url().includes('fonts.googleapis') || req.url().includes('fonts.gstatic')) {
          req.abort();
        } else {
          req.continue();
        }
      });
      await page.goto(p.url, { waitUntil: 'load', timeout: 15000 });
      await new Promise(r => setTimeout(r, 2000));
      await page.screenshot({
        path: `/home/user/Bluebell-CRM/vjsmart-website/screenshots/${p.name}.png`,
        fullPage: true,
      });
      console.log(`Captured: ${p.name}`);
      await page.close();
    } catch (e) {
      console.error(`Failed: ${p.name} - ${e.message}`);
    }
  }

  await browser.close();
  console.log('Done!');
})();
