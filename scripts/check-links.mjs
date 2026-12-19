#!/usr/bin/env node
/**
 * Crawls a target URL and checks every anchor (#id), local asset (<link>, <script>, <img>),
 * and external <a href> link for broken targets or non-2xx/3xx HTTP responses.
 *
 * Usage:
 *   node scripts/check-links.mjs http://127.0.0.1:4173
 *   node scripts/check-links.mjs https://your-project.vercel.app
 *
 * Optional: add --source to also scan src/ for hrefs rendered client-side by React.
 */
import fs from 'node:fs';
import path from 'node:path';

const targetArg = process.argv.find((arg) => /^https?:\/\//i.test(arg));
const scanSource = process.argv.includes('--source');

if (!targetArg) {
  console.error('Usage: node scripts/check-links.mjs <http(s)-url> [--source]');
  process.exit(2);
}

const baseUrl = new URL(targetArg);

function extractIds(html) {
  return new Set([...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]));
}

function extractAttrValues(html, tagPattern, attr) {
  const regex = new RegExp(`<${tagPattern}[^>]*\\b${attr}=["']([^"']+)["'][^>]*>`, 'gi');
  return [...html.matchAll(regex)].map((m) => m[1].trim());
}

function collectSourceLinksAndIds(srcDir) {
  const ids = new Set();
  const hrefs = new Set();
  if (!fs.existsSync(srcDir)) return { ids, hrefs };

  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (/\.(jsx|tsx|js|ts|html)$/i.test(entry.name)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        for (const m of content.matchAll(/\bid=["']([^"']+)["']/g)) ids.add(m[1]);
        for (const m of content.matchAll(/\bhref=["']([^"']+)["']/g)) hrefs.add(m[1]);
        for (const m of content.matchAll(/\bhref:\s*['"]([^'"]+)['"]/g)) hrefs.add(m[1]);
      }
    }
  };

  walk(srcDir);
  return { ids, hrefs };
}

async function checkUrl(urlString) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    let response = await fetch(urlString, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'TechBuddy-LinkChecker/1.0' },
    });

    if (response.status === 405 || response.status === 403 || response.status === 400) {
      response = await fetch(urlString, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'TechBuddy-LinkChecker/1.0' },
      });
    }

    return {
      ok: response.status >= 200 && response.status < 400,
      status: response.status,
      finalUrl: response.url,
    };
  } catch (error) {
    return { ok: false, status: 'ERR', error: error.message };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  console.log(`Checking ${baseUrl.href} ...`);
  let rootResponse;
  try {
    rootResponse = await fetch(baseUrl.href, { redirect: 'follow' });
  } catch (error) {
    console.error(`FAIL  could not reach ${baseUrl.href}: ${error.message}`);
    process.exit(1);
  }

  if (rootResponse.status < 200 || rootResponse.status >= 400) {
    console.error(`FAIL  ${baseUrl.href} returned HTTP ${rootResponse.status}`);
    process.exit(1);
  }

  const html = await rootResponse.text();
  const ids = extractIds(html);
  const hrefs = new Set([
    ...extractAttrValues(html, 'a', 'href'),
    ...extractAttrValues(html, 'link', 'href'),
  ]);
  const srcs = new Set([
    ...extractAttrValues(html, 'script', 'src'),
    ...extractAttrValues(html, 'img', 'src'),
  ]);

  if (scanSource) {
    const srcData = collectSourceLinksAndIds(path.resolve('src'));
    for (const id of srcData.ids) ids.add(id);
    for (const href of srcData.hrefs) hrefs.add(href);
  }

  let failures = 0;

  for (const href of hrefs) {
    if (!href || href === '#') {
      console.error(`FAIL  dead anchor href="${href}"`);
      failures++;
      continue;
    }

    if (href.startsWith('mailto:') || href.startsWith('tel:')) {
      console.log(`SKIP  ${href}`);
      continue;
    }

    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (ids.has(targetId)) {
        console.log(`PASS  anchor ${href}`);
      } else {
        console.error(`FAIL  missing anchor target ${href}`);
        failures++;
      }
      continue;
    }

    const resolved = new URL(href, baseUrl).href;
    const result = await checkUrl(resolved);
    if (result.ok) {
      console.log(`PASS  [${result.status}] ${resolved}`);
    } else {
      console.error(
        `FAIL  [${result.status}] ${resolved}${result.error ? ` (${result.error})` : ''}`
      );
      failures++;
    }
  }

  for (const src of srcs) {
    const resolved = new URL(src, baseUrl).href;
    const result = await checkUrl(resolved);
    if (result.ok) {
      console.log(`PASS  [${result.status}] asset ${resolved}`);
    } else {
      console.error(
        `FAIL  [${result.status}] asset ${resolved}${result.error ? ` (${result.error})` : ''}`
      );
      failures++;
    }
  }

  console.log(`\nSummary: ${failures === 0 ? 'ALL PASSED' : `${failures} FAILED`}`);
  if (failures > 0) process.exit(1);
}

main();
