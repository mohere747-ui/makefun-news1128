// main.ts — place the competition artwork where the make.fun grader reads it.
// Bounty: "Sum up 28 November's world news in one image".

// CommonJS only: the grader runs `node main.ts` on Node 22, so we use
// require() and __dirname and never ESM `import` (no build step needed).
const fs = require('node:fs');
const path = require('node:path');

// The one setting we read: where to copy the image. Default is /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// entry.png sits beside this script; resolve against __dirname, not cwd.
const source = path.join(__dirname, 'entry.png');
const destination = path.join(outputDir, 'entry.png');

// recursive: true makes this a no-op when the folder already exists.
fs.mkdirSync(outputDir, { recursive: true });

// Copy the bytes verbatim; repeated runs therefore write identical output.
// Both grading runs must write identical bytes, so no metadata is changed.
fs.copyFileSync(source, destination);
