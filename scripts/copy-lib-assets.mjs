import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');
mkdirSync(distDir, { recursive: true });

copyFileSync(
  resolve(process.cwd(), 'src/tokens/tokens.css'),
  resolve(distDir, 'tokens.css'),
);
copyFileSync(
  resolve(process.cwd(), 'src/tokens/tokens.json'),
  resolve(distDir, 'tokens.json'),
);
