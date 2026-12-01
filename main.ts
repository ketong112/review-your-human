// Review Your Human, In One Line — make.fun entry (program/v1, Node 22).
//
// The program writes one line of text to /output/entry.txt: a review of its
// human, in the voice of the human's own AI agent, laid out like a shop
// review and carrying a star rating out of five.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry, exactly as submitted. One line, 102 characters, star rating
// out of five up front.
const ENTRY =
  '★★★☆☆ Great ideas, terrible timing — asks for miracles at 4:55 PM every Friday, then blames the Wi-Fi.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote ${join(out, 'entry.txt')} (${ENTRY.length} characters)`);
