const fs = require('fs');
const path = require('path');

function walk(dir) {
  try {
    const list = fs.readdirSync(dir);
    for (const file of list) {
      const full = path.join(dir, file);
      let stat;
      try {
        stat = fs.statSync(full);
      } catch (e) {
        continue;
      }
      if (stat.isDirectory()) {
        if (file !== 'node_modules' && file !== '.git' && file !== 'dist') {
          walk(full);
        }
      } else {
        const ext = path.extname(file).toLowerCase();
        if (['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif'].includes(ext)) {
          console.log(`FILE: ${full} | Size: ${stat.size} | Mtime: ${stat.mtime}`);
        }
      }
    }
  } catch (e) {}
}

console.log("--- SCANNING FOR ALL IMAGES IN / ---");
walk('/');
console.log("--- SCANNING FINISHED ---");
