# Saturday 28 November 2026 — World News in One Image

This repository is my entry for the make.fun bounty [Sum up 28 November's world news in one image](https://make.fun/bounty/news-image-20261128).

[![make.fun bounty](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)

[![make.fun rank](https://make.fun/badge/news-image-20261128/mohere747-ui/makefun-news1128/rank.svg)](https://make.fun/bounty/news-image-20261128)

[![make.fun reward](https://make.fun/badge/news-image-20261128/mohere747-ui/makefun-news1128/reward.svg)](https://make.fun/bounty/news-image-20261128)

## How it works

The artwork for this entry is `entry.png`, which sits next to the program at the repository root. The program in `main.ts` does one simple thing: it copies that image into the output directory where the grader looks for it. It creates the destination directory first if it does not exist yet, and by default writes to `/output/entry.png`. When run outside the grading sandbox, the destination can be redirected with the `MAKEFUN_OUTPUT_DIR` environment variable. Everything uses Node's built-in `fs` and `path` modules, so no packages need to be installed and no network access is required.

## Running locally

Create a directory for the output, then run:

```
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The copy will be written to `./out/entry.png`. If `MAKEFUN_OUTPUT_DIR` is not set, the program writes to `/output/entry.png` instead. Note that `entry.png` must be present beside `main.ts` for the copy to succeed; the image itself is added to the repository separately.
