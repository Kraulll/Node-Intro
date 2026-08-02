const fs = require('fs');

// Define the cat function
function cat(path) {
  fs.readFile(path, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading file:', err.message);
      process.exit(1);
    }
    console.log(data);
  });
}

const path = process.argv[2];


cat(path);
