import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Set viewport size
  await page.setViewportSize({ width: 1920, height: 1080 });
  
  // Navigate to the page
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  
  // Wait a bit for any animations
  await page.waitForTimeout(1000);
  
  // Create screenshots directory
  const screenshotsDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }
  
  // 1. Hero section (top of page)
  await page.screenshot({ 
    path: path.join(screenshotsDir, '1-hero.png'),
    fullPage: false 
  });
  console.log('✓ Captured hero section');
  
  // 2. Gallery section
  const gallery = await page.locator('#gallery').first();
  if (await gallery.count() > 0) {
    await gallery.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ 
      path: path.join(screenshotsDir, '2-gallery.png'),
      fullPage: false 
    });
    console.log('✓ Captured gallery section');
  }
  
  // 3. Pricing section
  const pricing = await page.locator('#pricing').first();
  if (await pricing.count() > 0) {
    await pricing.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ 
      path: path.join(screenshotsDir, '3-pricing.png'),
      fullPage: false 
    });
    console.log('✓ Captured pricing section');
  }
  
  // 4. About section
  const about = await page.locator('#about').first();
  if (await about.count() > 0) {
    await about.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ 
      path: path.join(screenshotsDir, '4-about.png'),
      fullPage: false 
    });
    console.log('✓ Captured about section');
  }
  
  // 5. Testimonials section
  const testimonials = await page.locator('#testimonials').first();
  if (await testimonials.count() > 0) {
    await testimonials.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ 
      path: path.join(screenshotsDir, '5-testimonials.png'),
      fullPage: false 
    });
    console.log('✓ Captured testimonials section');
  }
  
  // 6. Contact section
  const contact = await page.locator('#contact').first();
  if (await contact.count() > 0) {
    await contact.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ 
      path: path.join(screenshotsDir, '6-contact.png'),
      fullPage: false 
    });
    console.log('✓ Captured contact section');
  }
  
  // 7. Footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(500);
  await page.screenshot({ 
    path: path.join(screenshotsDir, '7-footer.png'),
    fullPage: false 
  });
  console.log('✓ Captured footer section');
  
  // Full page screenshot
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ 
    path: path.join(screenshotsDir, '0-full-page.png'),
    fullPage: true 
  });
  console.log('✓ Captured full page');
  
  await browser.close();
  console.log('\n✅ All screenshots captured successfully!');
  console.log(`Screenshots saved to: ${screenshotsDir}`);
})();
