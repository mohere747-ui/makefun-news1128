// main.ts — competition entry for "Sum up 28 November's world news in one image".
// The only job here is to place our artwork (entry.png, sitting next to this
// file) into the output directory the grader reads from. Grading runs offline,
// so there is deliberately no network, child-process or dynamic-eval code.

// CommonJS (require + __dirname) is used on purpose: the grader executes
// `node main.ts` on Node 22, where ES `import` syntax is not reliably safe
// for a .ts file. require() works without any build step.

// Type-only hints for editors; Node strips these declarations at runtime.
const fs = require('node:fs');
const path = require('node:path');

// Default destination is /output; MAKEFUN_OUTPUT_DIR overrides it when the
// program is run locally (that is the only environment variable we read).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Source image lives beside this script, so resolve it relative to __dirname
// rather than the current working directory.
const source = path.join(__dirname, 'entry.png');
const destination = path.join(outputDir, 'entry.png');

// Make sure the destination directory exists (recursive == no error if the
// parent path is already present) before attempting the copy.
fs.mkdirSync(outputDir, { recursive: true });

// copyFileSync overwrites any existing file, which keeps repeated runs safe.
fs.copyFileSync(source, destination);
