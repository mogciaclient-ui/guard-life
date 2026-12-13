import { copyFile, mkdir } from 'node:fs/promises';

// Emit a real entry page so static hosts can serve /white without SPA rewrites.
const output = new URL('../dist/', import.meta.url);
await mkdir(new URL('white/', output), { recursive: true });
await copyFile(new URL('index.html', output), new URL('white/index.html', output));
