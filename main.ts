// 28 November 2026 world news, distilled into one image.
// Copy the sibling entry.png into the grader's output directory.
const fs = require('node:fs');
const path = require('node:path');

// Destination folder, overridable by env, default /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true }); // safe if it already exists

// Resolve the source beside this script, not against the cwd.
const src = path.join(__dirname, 'entry.png');
const dest = path.join(outDir, 'entry.png');

// Raw copy: identical bytes on every run, no metadata changes.
fs.copyFileSync(src, dest);
