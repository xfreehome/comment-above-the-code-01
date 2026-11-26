import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "// Do not fix the server clock: the 2 a.m. job only works because it is wrong, and payroll runs on the same lie.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
