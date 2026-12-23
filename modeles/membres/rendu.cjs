// Rend visuel.html en PNG 2160 × 2700. Usage : NODE_PATH=$(npm root -g) node rendu.cjs <sortie.png> <membres> <telechargements>
const { chromium } = require("playwright");
const [sortie, membres, telechargements] = process.argv.slice(2);
(async () => {
  const navigateur = await chromium.launch();
  const page = await navigateur.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await page.goto(`file://${__dirname}/visuel.html`);
  const format = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
  await page.evaluate(([m, t]) => {
    document.querySelector("h1 b").textContent = m;
    document.querySelector("h2 b").textContent = t;
  }, [format(membres), format(telechargements)]);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.screenshot({ path: sortie });
  await navigateur.close();
})();
