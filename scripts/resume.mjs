import { writeFile } from 'node:fs/promises';
import { withPreview } from './preview.mjs';

await withPreview(async (browser, url) => {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print' });
  const response = await page.goto(url + 'resume/');
  if (!response.ok()) throw Error('Could not load résumé');
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({
    preferCSSPageSize: true, printBackground: true, tagged: true, outline: true,
  });
  const file = 'Arpit-Nandi-Resume.pdf';
  await writeFile('public/' + file, pdf);
  await writeFile('dist/' + file, pdf);
  console.log('Updated public/' + file);

  // Reuse the published typography and identity for link previews.
  await page.emulateMedia({ media: 'screen' });
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto(url);
  await page.addStyleTag({ content: `
    nav, .intro > :not(.role), main > section, footer { display: none !important }
    body { padding-top: 120px }
    h1 { font-size: 112px }
    .role { font-size: 32px; color: var(--blue); padding-top: 10px }
    .intro { max-width: none }
    .role::after { content: "Mobile security   /   Privacy-preserving analytics"; display: block;
      margin-top: 35px; padding-top: 25px; font-size: 25px; color: var(--muted); border-top: 1px solid var(--line) }
  ` });
  await page.evaluate(() => document.fonts.ready);
  const card = await page.screenshot();
  await writeFile('public/preview.png', card);
  await writeFile('dist/preview.png', card);
});
