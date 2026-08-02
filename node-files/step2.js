const fs = require('fs');
const axios = require('axios');
const process = require('process');

// --- Step1 function ---
function cat(path) {
  fs.readFile(path, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading file: ${err.message}`);
      process.exit(1);
    }
    console.log(data);
  });
}

// New Step 2 function
async function webCat(url) {
  try {
    const response = await axios.get(url);
    console.log(response.data);
  } catch (err) {
    console.error(`Error fetching URL: ${err.message}`);
    process.exit(1);
  }
}

const path = process.argv[2];

if (!path) {
  console.error('Error: Please provide a file path or URL.');
  process.exit(1);
}

if (path.startsWith('http://') || path.startsWith('https://')) {
  webCat(path);
} else {
  cat(path);
}
