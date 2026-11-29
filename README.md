# Saturday 28 November 2026 — World News in One Image

My entry for the make.fun bounty "Sum up 28 November's world news in one image".

[![make.fun bounty](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun rank](https://make.fun/badge/news-image-20261128/mohere747-ui/makefun-news1128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun reward](https://make.fun/badge/news-image-20261128/mohere747-ui/makefun-news1128/reward.svg)](https://make.fun/bounty/news-image-20261128)

## About

`entry.png` is the artwork — one image summing up the world news of 28 November 2026. It lives at the repository root, beside `main.ts`.

`main.ts` has a single job: it copies `entry.png` into the output directory the grader reads from, creating that directory first if needed. It uses only Node's built-in `fs` and `path` modules, so no package install or network access is required.

## Run locally

```
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the copy to `./out/entry.png`. With the variable unset, the default destination is `/output/entry.png`.
