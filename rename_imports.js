const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir('src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // replace `@/lib/utils` with `@/utils`
    content = content.replace(/@\/lib\/utils/g, '@/utils');
    
    // replace `@/lib/calendarUtils` with `@/utils/calendar`
    content = content.replace(/@\/lib\/calendarUtils/g, '@/utils/calendar');

    // hook use-mobile
    content = content.replace(/@\/hooks\/use-mobile/g, '@/hooks/useMobile');
    
    // hook use-toast
    content = content.replace(/@\/hooks\/use-toast/g, '@/hooks/useToast');

    // Relative replacements when needed (like in components/ui where they might do ../../lib/utils)
    // Actually most are using @ alias.
    content = content.replace(/\.\.\/\.\.\/lib\/utils/g, '../../utils');
    content = content.replace(/\.\.\/lib\/utils/g, '../utils');

    if (content !== original) {
      console.log('Updated imports in', filePath);
      fs.writeFileSync(filePath, content);
    }
  }
});
