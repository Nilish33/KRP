const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
console.log('Scripts:', JSON.stringify(pkg.scripts, null, 2));
console.log('Dependencies:', Object.keys(pkg.dependencies || {}).slice(0, 20));
console.log('DevDependencies:', Object.keys(pkg.devDependencies || {}).slice(0, 20));