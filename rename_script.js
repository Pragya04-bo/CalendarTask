const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function exec(cmd) {
  console.log('Running:', cmd);
  execSync(cmd, { stdio: 'inherit' });
}

// 1. Rename hooks
exec('mv src/hooks/use-mobile.tsx src/hooks/useMobile.tsx');
exec('mv src/hooks/use-toast.ts src/hooks/useToast.ts');

// 2. Rename lib to utils
exec('mv src/lib src/utils');
exec('mv src/utils/calendarUtils.ts src/utils/calendar.ts');

