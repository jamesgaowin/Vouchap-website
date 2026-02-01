const fs = require('fs');
try {
  const files = fs.readdirSync('node_modules');
  console.log('node_modules contents:', files);
} catch (err) {
  console.error('Error reading node_modules:', err.message);
}
