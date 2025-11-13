const https = require('https');
const fs = require('fs');
const url = 'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson';

console.log('Downloading countries.geojson from', url);
const file = fs.createWriteStream('public/countries.geojson');
https.get(url, (res) => {
  if (res.statusCode !== 200) {
    console.error('Failed to download:', res.statusCode);
    process.exit(1);
  }
  res.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Saved public/countries.geojson');
  });
}).on('error', (err) => {
  fs.unlink('public/countries.geojson', ()=>{});
  console.error('Error:', err.message);
  process.exit(1);
});
