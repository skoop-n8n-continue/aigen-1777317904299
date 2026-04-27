const fs = require('fs');

// 1. Update data.json
let data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

if (data.theme) {
  data.theme.fontPrimary = "'Inter', sans-serif";
  data.theme.fontSecondary = "'Oswald', sans-serif";
  data.theme.fontUrl = "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap";
}

fs.writeFileSync('data.json', JSON.stringify(data, null, 2));

// 2. Update index.html
let html = fs.readFileSync('index.html', 'utf8');

// replace font links with JS injection
html = html.replace(/<link href="https:\/\/fonts.googleapis.com\/css2\?family=Oswald[^>]+>/, '<link id="fontLink" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">');

// use CSS vars for fonts
html = html.replace(/font-family:\s*'Inter',\s*sans-serif;/g, 'font-family: var(--fontPrimary, \'Inter\', sans-serif);');
html = html.replace(/font-family:\s*'Oswald',\s*sans-serif;/g, 'font-family: var(--fontSecondary, \'Oswald\', sans-serif);');

// update JS
const fontLogic = "if (THEME.fontUrl) { document.getElementById('fontLink').href = THEME.fontUrl; }";

html = html.replace(/const root = document\.documentElement;/, 'const root = document.documentElement;\n  ' + fontLogic);

fs.writeFileSync('index.html', html);
console.log("Fonts patched.");
