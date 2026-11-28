// The Moon Finally Answers Back — make.fun entry (program/v1).
//
// Writes a single line of text, 1 to 240 characters, in the voice of the
// Moon answering at last the wishes, the howls and the late-night promises
// of everyone staring up at it, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). The line is the whole entry: the gate
// checks it is UTF-8 text of 1 to 240 characters and not only whitespace,
// and the house judge compares it two at a time against the other entries.
//
// The line answers all three things the prompt names — wishes, howls, and
// the 2 a.m. promises to change — in the Moon's own voice: wry, old, and
// a little tired of being wished upon. The turn lands at the end: after
// four billion years of granting wishes, nobody has ever wished the Moon
// itself a night off.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Four billion years of wishes, howls, and 2 a.m. "I swear I\'ll change" — and not one of you has ever wished me a night off.';

// The gate: one line, 1 to 240 characters, not only whitespace.
const line = LINE.trim();
if (line.length < 1 || line.length > 240) {
  throw new Error(`entry line must be 1-240 characters, got ${line.length}`);
}
if (line.includes('\n') || line.includes('\r')) {
  throw new Error('entry line must be a single line');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${line.length} characters to ${join(outDir, 'entry.txt')}`);
console.log(line);
