# Notes for coding agents

This repository is a database first and code second. Most contributions are edits to `data/*.yaml`.

When adding or changing data:

- Open the upstream release note, changelog or official docs page and read it. Do not write an entry from memory or from a summary.
- Put that page's URL in `source`. Release notes on GitHub (`/releases/tag/...`), official docs and the project's own announcement posts are fine. Forum threads, blogs and Reddit are not.
- Only add releases where an admin has to do something by hand. Write the action as an instruction.
- Quote every version (`"1.2.3"`). Use `requires` only when upstream says an intermediate version is mandatory.
- Give each app an `upstream:` list: its GitHub repo URL (releases are fetched from it) and/or official release notes pages. A workflow copies them to the `upstream-notes` branch twice a day. `checked:` is the newest upstream version already reviewed.
- Run `npm test` before proposing the change.

When changing code: `src/plan.js` and `src/version.js` also run in the browser, so they must not import anything from Node.
