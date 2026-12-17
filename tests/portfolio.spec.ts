import { expect, test } from '@playwright/test';

const LOCALES = [
  {
    code: 'en',
    path: '/',
    title: 'SaltyLabWorks — Principal Enterprise Technology Solutions Architect',
    brandLabel: 'SaltyLabWorks home',
    navLabel: 'Primary navigation',
    footerNavLabel: 'Footer navigation',
    langNavLabel: 'Language',
    skipText: 'Skip to content',
    heroTitle: /Enterprise architecture/i,
    sections: [
      /Expertise & technical capabilities/i,
      /Experience & technical projects/i,
      /Experience & background/i,
      /Let’s connect/i,
    ],
  },
  {
    code: 'es',
    path: '/es/',
    title: 'SaltyLabWorks — Arquitecto Principal de Soluciones Tecnológicas Empresariales',
    brandLabel: 'Inicio de SaltyLabWorks',
    navLabel: 'Navegación principal',
    footerNavLabel: 'Navegación del pie',
    langNavLabel: 'Idioma',
    skipText: 'Saltar al contenido',
    heroTitle: /Arquitectura empresarial/i,
    sections: [
      /Especialidad y capacidades técnicas/i,
      /Experiencia y proyectos técnicos/i,
      /Experiencia y trayectoria/i,
      /Conectemos/i,
    ],
  },
  {
    code: 'fr',
    path: '/fr/',
    title: 'SaltyLabWorks — Architecte Principal de Solutions Technologiques d’Entreprise',
    brandLabel: 'Accueil de SaltyLabWorks',
    navLabel: 'Navigation principale',
    footerNavLabel: 'Navigation de pied de page',
    langNavLabel: 'Langue',
    skipText: 'Aller au contenu',
    heroTitle: /Architecture d’entreprise/i,
    sections: [
      /Expertise et capacités techniques/i,
      /Expérience et projets techniques/i,
      /Expérience et parcours/i,
      /Échangeons/i,
    ],
  },
] as const;

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-640', width: 640, height: 900 },
  { name: 'tablet-561', width: 561, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-320', width: 320, height: 568 },
] as const;

for (const locale of LOCALES) {
  test.describe(`Locale: ${locale.code.toUpperCase()} (${locale.path})`, () => {
    test('loads successfully with valid document lang, SEO metadata, landmarks, and headings', async ({
      page,
    }) => {
      const response = await page.goto(locale.path);
      expect(response?.status()).toBe(200);

      await expect(page.locator('html')).toHaveAttribute('lang', locale.code);
      await expect(page).toHaveTitle(locale.title);
      await expect(page.locator('header a.brand')).toHaveAttribute('aria-label', locale.brandLabel);

      const description = page.locator('meta[name="description"]');
      await expect(description).toHaveAttribute('content', /.+/);

      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveAttribute('href', /.+/);

      for (const hreflang of ['en', 'es', 'fr', 'x-default']) {
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)
        ).toHaveAttribute('href', /.+/);
      }

      // Skip link & landmarks
      const skipLink = page.getByRole('link', { name: locale.skipText });
      await expect(skipLink).toHaveAttribute('href', '#main-content');
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('main')).toHaveAttribute('id', 'main-content');
      await expect(page.getByRole('contentinfo')).toBeVisible();

      // Heading hierarchy: single h1 and no skipped levels
      const h1s = page.locator('h1');
      await expect(h1s).toHaveCount(1);
      await expect(h1s).toHaveText(locale.heroTitle);

      const headingLevels = await page
        .locator('h1, h2, h3, h4, h5, h6')
        .evaluateAll((els) => els.map((el) => Number(el.tagName.slice(1))));
      expect(headingLevels[0]).toBe(1);
      for (let i = 1; i < headingLevels.length; i++) {
        expect(headingLevels[i] - headingLevels[i - 1]).toBeLessThanOrEqual(1);
      }

      // Expected section headings and core content
      for (const headingPattern of locale.sections) {
        await expect(
          page.getByRole('heading', { level: 2, name: headingPattern })
        ).toBeVisible();
      }
      await expect(page.locator('#expertise article')).toHaveCount(6);
      await expect(page.locator('#projects article')).toHaveCount(3);
      await expect(page.locator('#projects')).not.toContainText(/personal|homelab|pending confirmation|pendiente de confirmación|confirmation requise/i);
      await expect(page.locator('#career ol.timeline > li')).toHaveCount(9);
      await expect(
        page.locator('#contact a[href*="linkedin.com/in/jose-manuel-salado-macias"]')
      ).toBeVisible();
    });

    test('language selector links point to /, /es/, /fr/ with aria-current', async ({
      page,
    }) => {
      await page.goto(locale.path);
      const langNav = page.getByRole('navigation', { name: locale.langNavLabel });
      await expect(langNav).toBeVisible();

      const enLink = langNav.getByRole('link', { name: 'EN' });
      const esLink = langNav.getByRole('link', { name: 'ES' });
      const frLink = langNav.getByRole('link', { name: 'FR' });

      await expect(enLink).toHaveAttribute('href', '/');
      await expect(esLink).toHaveAttribute('href', '/es/');
      await expect(frLink).toHaveAttribute('href', '/fr/');

      const currentLink = langNav.getByRole('link', {
        name: locale.code.toUpperCase(),
      });
      await expect(currentLink).toHaveAttribute('aria-current', 'page');
    });

    test('desktop navigation anchors resolve to existing sections', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(locale.path);

      const primaryNav = page.getByRole('navigation', {
        name: locale.navLabel,
      });
      await expect(primaryNav).toBeVisible();

      const navLinks = primaryNav.getByRole('link');
      await expect(navLinks).toHaveCount(5);

      const expectedHrefs = ['#top', '#expertise', '#projects', '#career', '#contact'];
      for (let i = 0; i < expectedHrefs.length; i++) {
        await expect(navLinks.nth(i)).toHaveAttribute('href', expectedHrefs[i]);
        await expect(page.locator(expectedHrefs[i])).toBeAttached();
      }

      const footerNav = page.getByRole('navigation', {
        name: locale.footerNavLabel,
      });
      await expect(footerNav).toBeVisible();
    });

    test('mobile navigation opens, closes on Escape, and closes on link click', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(locale.path);

      const toggle = page.locator('button.menu-toggle');
      const mobileNav = page.locator('#mobile-nav');

      await expect(toggle).toBeVisible();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(mobileNav).toBeHidden();

      // Open menu
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await expect(mobileNav).toBeVisible();

      // Close with Escape
      await page.keyboard.press('Escape');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(mobileNav).toBeHidden();

      // Re-open and close via anchor link click
      await toggle.click();
      await expect(mobileNav).toBeVisible();
      await mobileNav.locator('a[href="#projects"]').click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(mobileNav).toBeHidden();
    });
  });
}

test.describe('Responsive layout & horizontal overflow checks', () => {
  for (const vp of VIEWPORTS) {
    for (const locale of LOCALES) {
      test(`${locale.code.toUpperCase()} has no horizontal overflow at ${vp.name}`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(locale.path);

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));

        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
      });
    }
  }
});

test('language switcher navigates across EN, ES, and FR routes', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('.language-nav a[href="/es/"]').click();
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');

  await page.locator('.language-nav a[href="/fr/"]').click();
  await expect(page).toHaveURL(/\/fr\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');

  await page.locator('.language-nav a[href="/"]').click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
