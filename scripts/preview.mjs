import { existsSync } from 'node:fs';
import { preview } from 'astro';
import { chromium } from 'playwright';
import config from '../astro.config.mjs';

// Use a temporary, local preview of dist/ with its configured Pages base path.
export async function withPreview(run) {
  const server = await preview({ server: { host: '127.0.0.1', port: 4480 }, logLevel: 'error' });
  let browser;
  try {
    const edge = process.platform === 'win32' && existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe');
    browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || (edge ? 'msedge' : undefined) });
    const base = config.base.replace(/\/?$/, '/');
    await run(browser, 'http://127.0.0.1:' + server.port + base);
  } finally {
    await browser?.close();
    await server.stop();
  }
}
