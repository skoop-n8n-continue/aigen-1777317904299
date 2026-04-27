const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// Replace Explore text
content = content.replace(
  /Explore \$\{b\.name\} <span style="opacity:\.7">›<\/span>/g,
  "${APP_CONFIG.exploreText || 'Explore'} ${b.name} <span style=\"opacity:.7\">›</span>"
);

// Replace "item(s)" pluralization
content = content.replace(
  /\`\$\{shown\} item\$\{shown !== 1 \? 's' : ''\}\`/g,
  "`${shown} ${shown !== 1 ? APP_CONFIG.itemCountPlural || 'items' : APP_CONFIG.itemCountSingular || 'item'}`"
);

content = content.replace(
  /\`\$\{products\.length\} item\$\{products\.length !== 1 \? 's' : ''\}\`/g,
  "`${products.length} ${products.length !== 1 ? APP_CONFIG.itemCountPlural || 'items' : APP_CONFIG.itemCountSingular || 'item'}`"
);

// Update renderBrands for hero, logo etc... We need back button
const renderProductsStart = content.indexOf('function renderProducts(products)');

const applyAppConfigFunc = `function applyAppConfig() {
  if (APP_CONFIG.title) document.title = APP_CONFIG.title;
  if (APP_CONFIG.headerLogo) document.querySelector('.hdr-logo').src = APP_CONFIG.headerLogo;
  if (APP_CONFIG.headerLogoAlt) document.querySelector('.hdr-logo').alt = APP_CONFIG.headerLogoAlt;
  
  if (APP_CONFIG.heroEyebrow) document.querySelector('.brands-hero-eyebrow').textContent = APP_CONFIG.heroEyebrow;
  if (APP_CONFIG.heroTitle) document.querySelector('.brands-hero h1').textContent = APP_CONFIG.heroTitle;
  if (APP_CONFIG.heroDesc) document.querySelector('.brands-hero p').textContent = APP_CONFIG.heroDesc;

  if (APP_CONFIG.backButtonText) {
    const btn = document.getElementById('backBtn');
    btn.innerHTML = \`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg> \${APP_CONFIG.backButtonText}\`;
  }
  
  if (APP_CONFIG.productsTitle) {
    document.querySelector('.products-title').textContent = APP_CONFIG.productsTitle;
  }
}`;

content = content.replace(/function applyAppConfig\(\) \{[\s\S]*?\n\}/, applyAppConfigFunc);

// Update allFilterText
content = content.replace(/const allTags = \['All', ...new Set\(b\.products\.flatMap\(p => p\.tags\)\)\];/, "const allTags = [APP_CONFIG.allFilterText || 'All', ...new Set(b.products.flatMap(p => p.tags))];");

content = content.replace(/\$\{t === 'All' \? 'on' : ''\}/g, "${t === (APP_CONFIG.allFilterText || 'All') ? 'on' : ''}");
content = content.replace(/\$\{t === 'All' \? chipStyle\(b\.color\) : ''\}/g, "${t === (APP_CONFIG.allFilterText || 'All') ? chipStyle(b.color) : ''}");

content = content.replace(/if \(tag === 'All' \|\| tags\.includes\(tag\)\)/g, "if (tag === (APP_CONFIG.allFilterText || 'All') || tags.includes(tag))");

content = content.replace(/let activeFilter = 'All';/, "let activeFilter = APP_CONFIG.allFilterText || 'All';");

content = content.replace(/activeFilter = 'All';/g, "activeFilter = APP_CONFIG.allFilterText || 'All';");


fs.writeFileSync('index.html', content);
