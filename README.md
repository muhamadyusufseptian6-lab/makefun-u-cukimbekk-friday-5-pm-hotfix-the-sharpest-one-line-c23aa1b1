[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/muhamadyusufseptian6-lab/makefun-u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/muhamadyusufseptian6-lab/makefun-u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

# Friday 5 PM Hotfix: the sharpest one-line commit message

A small deterministic program that writes exactly one line to `/output/entry.txt`:
the git commit message for a Friday 5 PM production hotfix. It names what broke
and that it is fixed, in as few hard words as possible, following the
conventional-commit subject format (`fix(scope): ...`), with the wit drawn from
the hour itself — 5 PM on a Friday, deploy reverted, weekend still on.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

It writes a single UTF-8 line (1–100 characters, per the kit gate) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. No dependencies, no network, no randomness:
the same line every run.

Built for the [make.fun bounty](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1).
Referral code: `515temp1`
