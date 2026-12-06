# Msakin Asbar website

Static bilingual site (Arabic RTL at `/`, English LTR at `/en/`). No build step for pages except the generators in `scripts/`.

## Design system
The brand's design system is in `design-system/` (source: Claude Design project "Msakin Asbar Design System").
Follow it for any visual or copy change — start with `design-system/readme.md`, or use the `msakin-asbar-design` skill in `.claude/skills/`.

- Tokens: `design-system/tokens/*.css` → bundled into `/tokens.css` by `python3 scripts/build-ds-tokens.py`. `/tokens.css` is linked first on every page; use its `var(--…)` names in new CSS instead of raw values.
- `design-system/` is documentation only and is excluded from deploys (HostGator workflow and `.vercelignore`); `/tokens.css` is deployed.
- Generated pages (`services/`, `guides/`, legal pages, `en/`) come from `scripts/build-seo.py`; edit the script, not the HTML, for shared head/footer changes.
