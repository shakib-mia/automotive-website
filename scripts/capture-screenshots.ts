import { chromium, type Browser, type Page } from 'playwright';
import { mkdirSync } from 'fs';
import { resolve } from 'path';

const BASE_URL = 'http://localhost:3000';
const OUTPUT_DIR = resolve(process.cwd(), 'public/screenshots');
const VIEWPORTS = {
  desktop: { width: 2880, height: 1620 },
  mobile: { width: 1170, height: 2532 },
};

const ROUTES = {
  'hero-home': '/en',
  'hero-home-bn': '/bn',
  'hero-vehicles': '/en/vehicles',
  'hero-vehicles-bn': '/bn/vehicles',
  'vehicle-grid': '/en/vehicles',
  'vehicle-grid-bn': '/bn/vehicles',
  'vehicle-detail': '/en/vehicles/toyota-corolla-axio-2021',
  'vehicle-detail-bn': '/bn/vehicles/toyota-corolla-axio-2021',
  'hero-parts': '/en/parts',
  'hero-parts-bn': '/bn/parts',
  'parts-grid': '/en/parts',
  'parts-grid-bn': '/bn/parts',
  'part-detail': '/en/parts/toyota-corolla-brake-pads-front',
  'part-detail-bn': '/bn/parts/toyota-corolla-brake-pads-front',
  'mobile-home': '/en',
  'mobile-vehicles': '/en/vehicles',
  'mobile-parts': '/en/parts',
  'mobile-vehicle-detail': '/en/vehicles/toyota-corolla-axio-2021',
  'mobile-part-detail': '/en/parts/toyota-corolla-brake-pads-front',
};

async function waitForHydration(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => document.fonts.ready);
  await page.waitForTimeout(1000);
}

async function hideDynamicElements(page: Page) {
  await page.addStyleTag({
    content: `
      ::-webkit-scrollbar { display: none; }
      html { -ms-overflow-style: none; scrollbar-width: none; }
      .lenis { scroll-behavior: auto !important; }
      *, *::before, *::after {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
      }
      [data-testid="cookie-banner"],
      [data-testid="chat-widget"],
      .fixed.bottom-4.right-4,
      .toast-container { display: none !important; }
    `,
  });
}

async function captureRoute(
  page: Page,
  name: string,
  route: string,
  viewport: 'desktop' | 'mobile',
  options: { fullPage?: boolean; clip?: { x: number; y: number; width: number; height: number } } = {}
) {
  const url = `${BASE_URL}${route}`;
  console.log(`📸 Capturing ${name} (${viewport})...`);
  
  await page.goto(url, { waitUntil: 'networkidle' });
  await waitForHydration(page);
  await hideDynamicElements(page);
  
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  
  const filename = `${name}-${viewport}.png`;
  const path = resolve(OUTPUT_DIR, filename);
  
  await page.screenshot({
    path,
    fullPage: options.fullPage ?? false,
    clip: options.clip,
    type: 'png',
  });
  
  console.log(`   ✅ Saved: ${filename}`);
}

async function captureComponent(page: Page, selector: string, name: string) {
  const element = await page.$(selector);
  if (!element) {
    console.warn(`⚠️  ${selector} not found for ${name}`);
    return;
  }
  await element.screenshot({ path: resolve(OUTPUT_DIR, `${name}.png`) });
  console.log(`   ✅ Saved component: ${name}.png`);
}

async function main() {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  
  const browser: Browser = await chromium.launch();
  
  try {
    const desktopContext = await browser.newContext({
      viewport: { width: VIEWPORTS.desktop.width, height: VIEWPORTS.desktop.height },
      deviceScaleFactor: 2,
    });
    const desktopPage = await desktopContext.newPage();
    
    for (const [name, route] of Object.entries(ROUTES)) {
      if (name.startsWith('mobile-')) continue;
      await captureRoute(desktopPage, name, route, 'desktop');
    }
    
    const mobileContext = await browser.newContext({
      viewport: { width: VIEWPORTS.mobile.width, height: VIEWPORTS.mobile.height },
      deviceScaleFactor: 3,
    });
    const mobilePage = await mobileContext.newPage();
    
    for (const [name, route] of Object.entries(ROUTES)) {
      if (!name.startsWith('mobile-')) continue;
      const cleanName = name.replace('mobile-', '');
      await captureRoute(mobilePage, cleanName, route, 'mobile');
    }
    
    console.log('\n📸 Capturing hero sections (above fold)...');
    const heroContext = await browser.newContext({
      viewport: { width: VIEWPORTS.desktop.width, height: VIEWPORTS.desktop.height },
      deviceScaleFactor: 2,
    });
    const heroPage = await heroContext.newPage();
    
    await captureRoute(heroPage, 'hero-home', '/en', 'desktop', {
      clip: { x: 0, y: 0, width: 2880, height: 900 },
    });
    await captureRoute(heroPage, 'hero-vehicles', '/en/vehicles', 'desktop', {
      clip: { x: 0, y: 0, width: 2880, height: 900 },
    });
    await captureRoute(heroPage, 'hero-parts', '/en/parts', 'desktop', {
      clip: { x: 0, y: 0, width: 2880, height: 900 },
    });
    
    await heroPage.goto(`${BASE_URL}/en/vehicles/toyota-corolla-axio-2021`);
    await waitForHydration(heroPage);
    await hideDynamicElements(heroPage);
    await captureRoute(heroPage, 'hero-vehicle-detail', '/en/vehicles/toyota-corolla-axio-2021', 'desktop', {
      clip: { x: 0, y: 0, width: 2880, height: 900 },
    });
    
    await heroPage.goto(`${BASE_URL}/en/parts/toyota-corolla-brake-pads-front`);
    await waitForHydration(heroPage);
    await hideDynamicElements(heroPage);
    await captureRoute(heroPage, 'hero-part-detail', '/en/parts/toyota-corolla-brake-pads-front', 'desktop', {
      clip: { x: 0, y: 0, width: 2880, height: 900 },
    });
    
    console.log('\n📸 Capturing individual components...');
    const componentContext = await browser.newContext({
      viewport: { width: VIEWPORTS.desktop.width, height: VIEWPORTS.desktop.height },
      deviceScaleFactor: 2,
    });
    const componentPage = await componentContext.newPage();
    
    await componentPage.goto(`${BASE_URL}/en/vehicles`);
    await waitForHydration(componentPage);
    await hideDynamicElements(componentPage);
    await captureComponent(componentPage, 'ul.grid.gap-6 li:first-child', 'vehicle-card-featured');
    await captureComponent(componentPage, 'ul.grid.gap-6 li:nth-child(2)', 'vehicle-card-normal');
    
    await componentPage.goto(`${BASE_URL}/en/parts`);
    await waitForHydration(componentPage);
    await hideDynamicElements(componentPage);
    await captureComponent(componentPage, 'div.grid.gap-6.lg\\:grid-cols-3 article:first-child', 'part-card-featured');
    await captureComponent(componentPage, 'div.grid.gap-6.lg\\:grid-cols-3 article:nth-child(2)', 'part-card-normal');
    
    await componentPage.goto(`${BASE_URL}/en/vehicles`);
    await waitForHydration(componentPage);
    await hideDynamicElements(componentPage);
    await componentPage.click('[aria-label="Filters"], button:has-text("Filters")');
    await componentPage.waitForTimeout(300);
    await captureComponent(componentPage, '[role="dialog"], .filter-panel, aside', 'filters-open');
    
    console.log('\n✨ All screenshots captured!');
    console.log(`📁 Output: ${OUTPUT_DIR}`);
    
  } finally {
    await browser.close();
  }
}

main().catch(console.error);