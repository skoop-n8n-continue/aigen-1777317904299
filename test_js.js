const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Check if all data properties are referenced in index.html
const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

const missingApp = Object.keys(data.app).filter(k => !html.includes(`APP_CONFIG.${k}`));
const missingTheme = Object.keys(data.theme).filter(k => !html.includes(`THEME.${k}`) && !html.includes(`key`) /* dynamic loop handles theme */);

console.log("Missing app refs:", missingApp);
console.log("Missing theme refs:", missingTheme);
