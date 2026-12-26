import assert from 'node:assert/strict';
import { AxeBuilder } from '@axe-core/playwright';
import { publications } from '../src/data/publications.ts';
import { withPreview } from './preview.mjs';

async function checkCitations(page, javascript) {
  for (const paper of publications) {
    const article = page.locator(`article#${paper.id}`);
    const links = await article.locator('a').evaluateAll(nodes => nodes.map(a => a.href));
    for (const url of [paper.url, paper.pdf, paper.slides].filter(Boolean)) {
      assert(links.includes(url), `Missing publication link: ${url}`);
    }
    const cite = article.locator('details');
    await cite.locator('summary').press('Enter');
    const pre = cite.locator('pre');
    assert(await pre.isVisible(), paper.id);
    assert.equal((await pre.textContent()).trim(), paper.bibtex);
    assert(await pre.evaluate(el => el.scrollWidth <= el.clientWidth + 1), paper.id);
    if (javascript) {
      await cite.getByRole('button').click();
      assert.equal(await page.evaluate(() => window.copied), paper.bibtex);
    }
  }
}

await withPreview(async (browser, url) => {
  const home = new URL(url);
  const resume = new URL('resume/', home);
  const pdf = new URL('Arpit-Nandi-Resume.pdf', home);
  const errors = [];
  for (const width of [320, 390, 768, 1366, null]) {
    const javascript = width !== null;
    const context = await browser.newContext({
      viewport: { width: width ?? 390, height: 960 },
      reducedMotion: 'reduce',
      javaScriptEnabled: javascript,
    });
    // Only capture the text sent to writeText. Never access the system clipboard.
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { async writeText(text) { window.copied = text; } },
      });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    for (const [name, path] of [['home', home], ['resume', resume]]) {
      const label = `${name}-${width ?? 'no-js'}`;
      assert((await page.goto(path.href)).ok(), path.href);
      await page.evaluate(() => document.fonts.ready);
      if (process.env.SCREENSHOTS && javascript) {
        await page.screenshot({ path: `tmp/${label}.png` });
        await page.screenshot({ path: `tmp/${label}-full.png`, fullPage: true });
      }

      const links = await page.locator('a').evaluateAll(nodes => nodes.map(a => a.href));
      assert(links.includes(name === 'home' ? resume.href : home.href), label);
      for (const link of links.map(href => new URL(href))) {
        if (link.origin !== home.origin) continue;
        assert([home, resume, pdf].some(target => target.pathname === link.pathname), link.href);
        if (link.hash && link.pathname === path.pathname) {
          assert.equal(await page.locator(link.hash).count(), 1, link.href);
        }
      }
      await page.keyboard.press('Tab');
      assert.match(await page.locator(':focus').innerText(), /skip/i);
      await page.keyboard.press('Enter');
      await page.waitForURL(href => Boolean(href.hash));
      assert(await page.locator('main:target, main :target').count(), label);
      if (name === 'home') {
        const menu = page.locator('.menu');
        if (await menu.isVisible()) {
          await menu.press('Enter');
          assert(await page.locator('#links').isVisible(), label);
          await menu.press('Escape');
          assert(await page.locator('#links').isHidden(), label);
          await menu.press('Enter');
        }
        await page.getByRole('navigation').getByText('Publications').press('Enter');
        await page.waitForURL(href => href.hash === '#publications');
        assert(await page.locator('#publications:target').count(), label);
      }

      const download = page.locator('a[download]').first();
      assert.equal(await download.evaluate(a => a.href), pdf.href);
      const [file] = await Promise.all([page.waitForEvent('download'), download.click()]);
      assert.equal(await file.failure(), null);
      assert.equal(file.suggestedFilename(), 'Arpit-Nandi-Resume.pdf');
      if (name === 'home') await checkCitations(page, javascript);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label);
      if (javascript) {
        const { violations } = await new AxeBuilder({ page }).analyze();
        for (const { id, nodes } of violations) {
          errors.push(`${label}: ${id} ${nodes.map(n => n.target).join(', ')}`);
        }
      }
      console.log(`Checked ${label}`);
    }
    await context.close();
  }
  assert.deepEqual(errors, []);
});
