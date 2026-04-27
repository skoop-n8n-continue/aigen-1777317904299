const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// Replace hardcoded BRANDS with empty array and fetch logic
const scriptStart = content.indexOf('/* ════════════════════════════\n   DATA\n════════════════════════════ */');
const scriptState = content.indexOf('/* ════════════════════════════\n   STATE\n════════════════════════════ */');

const newDataLogic = `/* ════════════════════════════
   DATA
════════════════════════════ */
let BRANDS = [];
let APP_CONFIG = {};

`;

content = content.substring(0, scriptStart) + newDataLogic + content.substring(scriptState);

// Replace INIT
const initStart = content.indexOf('/* ════════════════════════════\n   INIT\n════════════════════════════ */');
const initEnd = content.indexOf('/* ════════════════════════════\n   BRANDS SCREEN\n════════════════════════════ */');

const newInitLogic = `/* ════════════════════════════
   INIT
════════════════════════════ */
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    BRANDS = data.brands || [];
    APP_CONFIG = data.app || {};
    applyAppConfig();
    renderBrands();
  } catch (err) {
    console.error('Failed to load data.json', err);
  }
});

function applyAppConfig() {
  if (APP_CONFIG.title) document.title = APP_CONFIG.title;
  if (APP_CONFIG.headerLogo) document.querySelector('.hdr-logo').src = APP_CONFIG.headerLogo;
  if (APP_CONFIG.headerLogoAlt) document.querySelector('.hdr-logo').alt = APP_CONFIG.headerLogoAlt;
  
  if (APP_CONFIG.heroEyebrow) document.querySelector('.brands-hero-eyebrow').textContent = APP_CONFIG.heroEyebrow;
  if (APP_CONFIG.heroTitle) document.querySelector('.brands-hero h1').textContent = APP_CONFIG.heroTitle;
  if (APP_CONFIG.heroDesc) document.querySelector('.brands-hero p').textContent = APP_CONFIG.heroDesc;
}

`;

content = content.substring(0, initStart) + newInitLogic + content.substring(initEnd);

fs.writeFileSync('index.html', content);
