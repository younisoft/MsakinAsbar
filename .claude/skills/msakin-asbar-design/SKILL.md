---
name: msakin-asbar-design
description: Use for any UI, page, styling or visual asset work on the Msakin Asbar (مساكن أسبار) site — brand colours, type, spacing, components, voice and imagery rules live in design-system/.
user-invocable: true
---

The Msakin Asbar Design System lives in this repository at `design-system/` (exported from Claude Design).

1. Read `design-system/readme.md` first: content voice, visual foundations, iconography, bilingual RTL/LTR rules.
2. Tokens: `design-system/tokens/*.css`. The live site loads the bundled copy `/tokens.css` before every other stylesheet, so new CSS should use `var(--…)` tokens (e.g. `--red`, `--ink`, `--surface-card`, `--r-card`, `--sh-card`, `--fs-body`) instead of raw hex/px values.
3. Components: `design-system/components/` (class names `ma-*` in `components.css`, React references in `*.jsx`, usage notes in `*.prompt.md`). The production site is static HTML/CSS, so copy the markup/CSS pattern, not the React.
4. Guideline cards (`design-system/guidelines/*.html`) and the UI kit (`design-system/ui_kits/website/`) are previews. Serve the repo root (`python3 -m http.server`) and open `/design-system/...` — asset paths are root-absolute (`/assets/...`).
5. After editing `design-system/tokens/`, run `python3 scripts/build-ds-tokens.py` to refresh `/tokens.css`.
6. Every Arabic change needs its English mirror under `/en/` (run `python3 scripts/build-ltr-css.py` for `*.ltr.css`).
