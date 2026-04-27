import { execSync } from 'node:child_process';

const isVercel = process.env.VERCEL === '1';
const isCI = process.env.CI === 'true';

if (isVercel || isCI) {
  console.log('[postbuild] Skipping react-snap on CI/Vercel to avoid headless Chrome dependency issues.');
  process.exit(0);
}

try {
  console.log('[postbuild] Running react-snap...');
  execSync('npx react-snap', { stdio: 'inherit' });
} catch (error) {
  console.error('[postbuild] react-snap failed.');
  process.exit(error?.status || 1);
}
