import { test, expect } from '@playwright/test';
import {
  designIds,
  designPath,
  storefrontLinks,
} from '../../packages/storefront/src/shared/designs/registry';
import es from '../../packages/storefront/src/shared/locales/es.json';
import en from '../../packages/storefront/src/shared/locales/en.json';
import pt from '../../packages/storefront/src/shared/locales/pt.json';

import { projectPath } from './path.ts';

const locales = [
  { prefix: projectPath, lang: 'es-CL', copy: es },
  { prefix: projectPath + '/en', lang: 'en', copy: en },
  { prefix: projectPath + '/pt', lang: 'pt-BR', copy: pt },
];
test.describe('proposal routes without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  for (const locale of locales) {
    for (const design of designIds) {
      test(locale.lang + ' renders ' + design + ' and its own catalog', async ({ page }) => {
        const urls = storefrontLinks(design);
        const response = await page.goto(locale.prefix + '/');
        expect(response?.ok()).toBeTruthy();
        const runtime = locale.prefix + '/_next/';
        const scripts = await page
          .locator('script[src]')
          .evaluateAll((nodes) =>
            nodes.map((script) => new URL((script as HTMLScriptElement).src).pathname),
          );
        expect(scripts.length).toBeGreaterThan(0);
        expect(scripts.every((file) => file.startsWith(runtime))).toBe(true);
        await expect(
          page.locator('.proposal-footer a[href="' + locale.prefix + '/designs/"]'),
        ).toHaveCount(0);
        await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
        await expect(page.locator('h1')).toContainText(locale.copy.directions[design].first);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
          ),
        ).toBe(true);
        const catalog = page
          .locator('main a[href="' + locale.prefix + urls.catalog + '/"]:visible')
          .first();
        await catalog.click();
        await expect(page.locator('h1')).toHaveText(locale.copy.directions[design].catalog);
        await expect(page.locator('article.product')).toHaveCount(4);
        await page
          .locator('noscript nav')
          .getByRole('link', { name: locale.copy.common.footwear, exact: true })
          .click();
        await expect(page.locator('article.product')).toHaveCount(1);
      });
    }
  }
});

for (const id of designIds) {
  test(id + ' keeps shopping and inquiry actions inside the design', async ({ page }) => {
    const base = projectPath + designPath(id);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(base + '/');
    await page.locator('.proposal-tools>button').click();
    await expect(page.locator('[data-theme]')).toHaveAttribute('data-theme', 'dark');
    const supplier = page.locator('#suppliers button');
    await supplier.click();
    await expect(page.locator('dialog[open] form')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await page.goto(projectPath + storefrontLinks(id).catalog + '/');
    await page
      .locator('.product')
      .first()
      .getByRole('button', { name: es.common.add, exact: true })
      .click();
    await page.locator('.cart-link').click();
    await expect(page).toHaveURL((url) => url.pathname === base + storefrontLinks().cart + '/');
    await expect(page.locator('.order-line')).toHaveCount(1);
    await expect(page.locator('.store-bar .wordmark')).toHaveAttribute('href', base + '/');
    await page.getByRole('link', { name: es.common.continueToDelivery, exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === base + storefrontLinks().delivery + '/');
    await page.getByRole('link', { name: es.common.continueToPayment, exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === base + storefrontLinks().payment + '/');
    await page.getByRole('button', { name: es.common.confirmSimulation, exact: true }).click();
    await expect(page.locator('main')).toContainText(es.common.demoCheckoutNotice);
    expect(errors).toEqual([]);
  });
}

test('switches to Portuguese and opens the localized footwear catalog', async ({ page }) => {
  await page.goto(projectPath + '/');
  await page.locator('.proposal-language summary').click();
  await page.locator('.language-options a[lang="pt"]').click();
  await expect(page).toHaveURL((url) => url.pathname === projectPath + '/pt/');
  await page.goto(projectPath + '/pt/catalogo/footwear/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('article.product')).toHaveCount(1);
  await expect(page.locator('article.product')).toContainText(pt.common.sneakers);
});
