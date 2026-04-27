const fs = require('fs');

let data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

if (!data.theme) {
  data.theme = {
    "bg": "#080808",
    "bg2": "#101010",
    "bg3": "#161616",
    "bg4": "#1e1e1e",
    "border": "#232323",
    "border2": "#2e2e2e",
    "text": "#ffffff",
    "text2": "#999999",
    "text3": "#555555",
    "green": "#3d7a45",
    "green2": "#4caf50"
  };
}

fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
console.log("data.json updated");
