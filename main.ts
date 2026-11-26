// One Line, One Laugh — the entry.
//
// The whole entry is one line of text. This program writes it to
// /output/entry.txt (or MAKEFUN_OUTPUT_DIR when the sandbox names one),
// with no clock, no randomness and no network: two runs give identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'We put my grandfather in a home. He runs it now. We have to make an appointment to visit.';

// The gate takes 1 to 200 characters of UTF-8 text, and not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim() === '') {
  throw new Error(`the line fails the gate: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
// Buffer.from, not a string: the bytes are exactly the line, no BOM, no newline.
writeFileSync(join(outDir, 'entry.txt'), Buffer.from(LINE, 'utf8'));
