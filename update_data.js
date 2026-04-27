const fs = require('fs');

const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

data.app = {
  ...data.app,
  "backButtonText": "All Brands",
  "productsTitle": "Products",
  "exploreText": "Explore",
  "allFilterText": "All",
  "itemCountSingular": "item",
  "itemCountPlural": "items"
};

fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
