import { chromium } from "playwright";
import path from "node:path";

const outDir = path.resolve(
  "C:\\Users\\user\\AppData\\Local\\Temp\\claude\\c--Users-user-Documents-Documents-FrontEnd-Dev-aurora\\04bc9d2e-9ef3-4adb-8908-aa633379dcb2\\scratchpad\\shots"
);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => errors.push(String(err)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const sections = [
  { name: "01-hero", selector: "#top" },
  { name: "02-crisis", selector: "#crisis" },
  { name: "03-ecosystem", selector: "#solution" },
  { name: "05-market", selector: "#market" },
  { name: "06-advantage", selector: "#advantage" },
  { name: "07-revenue", selector: "#revenue" },
  { name: "08-team", selector: "#team" },
  { name: "09-invest", selector: "#invest" },
];

for (const s of sections) {
  const el = page.locator(s.selector);
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(outDir, `${s.name}.png`) });
}

// Unit economics tab toggle interaction
const cradleTab = page.getByRole("button", { name: "Aurora Cradle" }).first();
await cradleTab.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, "04a-unit-econ-pulse.png") });
await cradleTab.click();
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, "04b-unit-econ-cradle.png") });

// Footer
await page.locator("footer").scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, "10-footer.png") });

// Full page screenshot
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, "00-fullpage.png"), fullPage: true });

// Mobile nav menu
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, "11-mobile-hero.png") });
await page.getByLabel("Toggle menu").click();
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, "12-mobile-menu.png") });

console.log("CONSOLE_ERRORS:", JSON.stringify(errors));
await browser.close();
