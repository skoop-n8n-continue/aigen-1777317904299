const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove hardcoded brand CSS variables and hover states
html = html.replace(/--skyy: #00d4ff;[\s\S]*?--foryst-glow: rgba\(232,93,30,0\.12\);/, '');

html = html.replace(/\.brand-card\[data-brand="skyy"\]:hover[\s\S]*?border-color: var\(--foryst\);}/, '');

// 2. Update INIT in script
const initRegex = /let APP_CONFIG = {};/g;
html = html.replace(initRegex, 'let APP_CONFIG = {};\nlet THEME = {};');

const fetchRegex = /APP_CONFIG = data\.app \|\| \{\};/g;
html = html.replace(fetchRegex, 'APP_CONFIG = data.app || {};\n    THEME = data.theme || {};\n    applyTheme();');

// 3. Add applyTheme function
const applyThemeCode = `
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return \`rgba(\${r}, \${g}, \${b}, \${alpha})\`;
}

function applyTheme() {
  const root = document.documentElement;
  for (const [key, val] of Object.entries(THEME)) {
    root.style.setProperty(\`--\${key}\`, val);
  }

  // Generate dynamic styles for brands
  let dynamicCSS = '';
  BRANDS.forEach(b => {
    if (b.color) {
      const glow = hexToRgba(b.color, 0.12);
      dynamicCSS += \`
        .brand-card[data-brand="\${b.id}"]:hover {
          box-shadow: 0 24px 60px \${glow}, 0 0 0 1px \${b.color};
          border-color: \${b.color};
        }
      \`;
    }
  });
  
  if (dynamicCSS) {
    const styleEl = document.createElement('style');
    styleEl.innerHTML = dynamicCSS;
    document.head.appendChild(styleEl);
  }
}
`;

html = html.replace(/function applyAppConfig\(\) {/, applyThemeCode + '\nfunction applyAppConfig() {');

fs.writeFileSync('index.html', html);
console.log("index.html patched.");
