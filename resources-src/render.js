const puppeteer = require('puppeteer-core');
const path = require('path');
const base = process.env.HOME + '/ERP/AB-Tool/marketing';
const jobs = [
  ['resources-src/50-ab-test-ideas-online-stores.html', 'public/downloads/50-ab-test-ideas-online-stores.pdf'],
  ['resources-src/saas-signup-page-checklist.html', 'public/downloads/saas-signup-page-checklist.pdf'],
];
(async () => {
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  for (const [src, out] of jobs) {
    const p = await b.newPage();
    await p.goto('file://' + path.join(base, src), { waitUntil: 'networkidle0' });
    await p.pdf({
      path: path.join(base, out), format: 'A4', printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: '<div></div>',
      footerTemplate: '<div style="width:100%;font-size:8px;color:#6b6680;font-family:-apple-system,Helvetica,Arial,sans-serif;padding:0 16mm;display:flex;justify-content:space-between"><span>pulsecro.com — free plan, no credit card</span><span class="pageNumber"></span></div>',
    });
    await p.close();
  }
  await b.close();
})();
