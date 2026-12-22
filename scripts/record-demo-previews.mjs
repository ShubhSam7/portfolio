// Records the project preview clips from the live sites, as a visitor sees them.
// Needs Google Chrome, ffmpeg, and playwright-core (npm i -D playwright-core, or install it somewhere and set NODE_PATH).
// Run: node scripts/record-demo-previews.mjs [bolenglish|cipher|ai-travel-agent|second-brain|visitor-management]
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const directory = process.env.DEMO_OUT ?? fileURLToPath(new URL('../public/demo/', import.meta.url));
await mkdir(directory, { recursive: true });

const FPS = 30;
const VIEWPORT = { width: 1440, height: 900 };
const OUTPUT = { width: 1280, height: 800 };

// Each step: hold (seconds still), scroll by an offset over a duration, type into a field, or click something.
// `scroller` names the element that scrolls when it isn't the page itself.
const sites = [
  {
    id: 'bolenglish', url: 'https://bolenglish-snowy.vercel.app/', scroller: '.scroll-quiet',
    steps: [{ hold: 2 }, { scrollBy: 850, duration: 2.2 }, { click: 'button:has-text("live demo")' }, { hold: 5 }, { scrollBy: 780, duration: 2.2 }, { hold: 1.2 }, { scrollBy: 700, duration: 2.2 }, { hold: 1.2 }],
  },
  {
    id: 'ai-travel-agent', url: 'https://tripplanner-sand-six.vercel.app/',
    steps: [{ hold: 1.2 }, { type: 'input[aria-label^="Where do you want"]', text: 'Snowy villages in Spiti' }, { hold: 1 }, { scrollBy: 817, duration: 2.6 }, { hold: 2 }],
  },
  {
    id: 'cipher', url: 'https://cipher-sooty.vercel.app/',
    steps: [{ hold: 1.6 }, { scrollBy: 700, duration: 2.2 }, { hold: 1.2 }, { scrollBy: 800, duration: 2.2 }, { hold: 1.2 }, { scrollBy: 900, duration: 2.4 }, { hold: 1.2 }],
  },
  {
    id: 'second-brain', url: 'https://second-brain-frontend-rose.vercel.app/',
    steps: [{ hold: 1.6 }, { scrollBy: 620, duration: 2.2 }, { hold: 0.6 }, { type: 'input[placeholder^="Find an idea"]', text: 'design' }, { hold: 1.4 }, { scrollBy: 800, duration: 2.4 }, { hold: 1.2 }],
  },
  {
    id: 'visitor-management', url: 'https://vms-tau-gray.vercel.app/',
    steps: [{ hold: 1.8 }, { scrollBy: 800, duration: 2.2 }, { hold: 1.4 }, { scrollBy: 800, duration: 2.2 }, { hold: 1.4 }],
  },
];

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const only = process.argv[2];
const browser = await chromium.launch({ channel: 'chrome', headless: true });

for (const site of sites.filter(s => !only || s.id === only)) {
  const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  await page.goto(site.url, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  // Let entrance animations and lazy images settle, then pre-scroll once so lazy content loads.
  await page.waitForTimeout(1500);
  const total = site.steps.reduce((sum, s) => sum + (s.scrollBy ?? 0), 0);
  const scrollTo = y => page.evaluate(([y, selector]) => (selector ? document.querySelector(selector) : window).scrollTo(0, y), [y, site.scroller]);
  await scrollTo(total);
  await page.waitForTimeout(800);
  await scrollTo(0);
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await page.waitForTimeout(1200);

  const out = `${directory}${site.id}.mp4`;
  const ffmpeg = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', 'pipe:0', '-an',
    '-vf', `scale=${OUTPUT.width}:${OUTPUT.height}:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out],
    { stdio: ['pipe', 'ignore', 'inherit'] });
  const done = once(ffmpeg, 'close');
  const frame = async () => {
    const png = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ffmpeg.stdin.write(png)) await once(ffmpeg.stdin, 'drain');
  };

  let y = 0, first = true;
  for (const step of site.steps) {
    if (step.hold) {
      // Real time passes between frames so CSS animations keep moving.
      for (let i = 0; i < step.hold * FPS; i++) { await frame(); await page.waitForTimeout(1000 / FPS / 2); }
    } else if (step.scrollBy) {
      const from = y, n = Math.round(step.duration * FPS);
      for (let i = 1; i <= n; i++) {
        y = from + step.scrollBy * ease(i / n);
        await scrollTo(y);
        await frame();
      }
    } else if (step.type) {
      const box = page.locator(step.type).first();
      await box.click();
      for (const ch of step.text) { await box.press(ch === ' ' ? 'Space' : ch); await frame(); await frame(); await frame(); }
    }
    else if (step.click) await page.locator(step.click).first().click();
    if (first) {
      await scrollTo(0);
      await page.screenshot({ path: `${directory}${site.id}.jpg`, type: 'jpeg', quality: 86 });
      await scrollTo(y);
      first = false;
    }
  }
  ffmpeg.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error(`ffmpeg failed for ${site.id}`);
  await page.close();
  console.log(`Recorded ${site.id}`);
}
await browser.close();
