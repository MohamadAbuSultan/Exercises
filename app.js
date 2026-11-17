const fs = require('fs');

const content = "Hello from Node.js backend!";

fs.writeFileSync('welcome.txt', content);

console.log('File saved successfully!');
