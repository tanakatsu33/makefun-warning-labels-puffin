import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Contest rule: one line, at most 200 characters.
const MAX_CHARACTERS = 200;

// Label header: the standard opening of a product warning label.
const header = 'WARNING:';
// The machine's tally of 'lunch sometime' promises, straight from its notes on the owner.
const lunchesPromised = 312;
// The tally of lunches actually attended.
const lunchesAttended = 0;
// Closing verdict: the vague word is what keeps the whole promise standing.
const verdict = 'the sometime is load-bearing.';

const label =
  `${header} This human has promised 'lunch sometime' ${lunchesPromised} times ` +
  `and attended ${lunchesAttended}; ${verdict}`;

// Refuse to write anything the contest would reject.
// Count code points, not UTF-16 units, so the limit means real characters.
const characterCount = [...label].length;
if (label.trim() === '') throw new Error('Refusing to write: label is empty.');
if (/[\n\r\v\f\u0085\u2028\u2029]/.test(label)) {
  throw new Error('Refusing to write: label must be a single line.');
}
if (characterCount > MAX_CHARACTERS) {
  throw new Error(`Refusing to write: label is ${characterCount} characters; the limit is ${MAX_CHARACTERS}.`);
}

// Resolve output/ next to this file so the result doesn't depend on the working directory.
const outputDir = join(dirname(fileURLToPath(import.meta.url)), 'output');
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${label}\n`, 'utf8');
console.log(`Wrote output/entry.txt (${characterCount} characters).`);
