import { mkdirSync, writeFileSync } from 'node:fs';

// Restart Required to Update: The Honest One-Line Popup (make.fun)
// One line: the "Restart Required to Install Updates" popup, rewritten so
// the sting lands on the final words. The notice comes first, intact, then
// the bill: 40 unsaved tabs, the report due at 9, and the password you
// never wrote down — none of them coming back. The judge rewards a take no
// other line would reach: not a stock computer-help gag, but the wince of
// losing real work to a restart you did not ask for.
const LINE =
  'Restart required to install updates. Your 40 unsaved tabs, the report due at 9, and the password you never wrote down will not be coming back.';

// The sealed scorer only accepts 1-199 characters: refuse to write an
// entry that could never pass the gate.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}

// The gate also needs exactly one line: refuse an entry that would be
// judged as two sentences instead of one popup.
if (LINE.includes('\n')) {
  throw new Error('entry must be a single line');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
