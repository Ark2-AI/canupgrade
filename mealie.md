# Mealie upstream notes

Fetched 2026-12-12T20:26:35.962Z. Cite the Source URL of the section you used, never this file.

## https://github.com/mealie-recipes/mealie

### v3.33.0 - 2026-12-12
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.33.0

# 🍴🍴🍴🍴🍴🍴

⚠️⚠️⚠️ IMPORTANT SECURITY UPDATE ⚠️⚠️⚠️

Recently [several critical vulnerabilities have been published in `orjson`](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson). This PR replaces `orjson` with `meteorjson`, which is a fork of `orjson` with the vulnerabilities patched (thanks @giampierobono for the PR).

We recommend you update to this version of Mealie as soon as you can to resolve these security vulnerabilities.

In addition to the security update, this version comes with a few new features and a ton of other bug fixes, so grab it while it's hot!

## ✨ New features

- feat: use On Hand foods in the Recipe Finder when you select no food or tool @savor160 (#8952)
- feat: add slice, stalk, sheet, and drop to seeded units @111chap (#8991)
- feat: manually edit or clear last made date @michael-genson (#9403)

## 🐛 Bug fixes

- fix: skip TikTok post audio track in video transcription @Tanmai1808 (#9121)
- fix: apply newly-added aliases to later ingredients in the parser dialog @wrobelda (#9024)
- fix: ignore outdated responses in the recipe finder @Syogo-Suganoya (#9350)
- fix: keep recipe images when importing a migration twice @Syogo-Suganoya (#9349)
- fix: ignore outdated responses in the recipe list @michael-genson (#9352)
- fix: keep a stable order for tied rows across pages @Syogo-Suganoya (#9368)
- fix: convert recipe quantities when shopping list items merge units @SahilArate (#9371)
- fix: keep recipe references when an item update omits them @SahilArate (#9370)
- fix: sort cookbooks by position on the editor @frecklehead (#9398)
- fix: don't create "I made this" from meal plan if a manual entry exists @michael-genson (#9402)
- fix: invalid iCal file (empty line at end of file) @subNiels (#9125)
- fix(deps): replace orjson with meteorjson to fix orjson 3.13.0 advisories @giampierobono (#9439)

## 🧰 Maintenance

<details>
<summary>10 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#9341)
- chore(l10n): New Crowdin updates @hay-kot (#9347)
- chore(l10n): New Crowdin updates @hay-kot (#9357)
- chore(l10n): New Crowdin updates @hay-kot (#9364)
- chore(l10n): New Crowdin updates @hay-kot (#9375)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#9377)
- chore(l10n): New Crowdin updates @hay-kot (#9384)
- chore(l10n): New Crowdin updates @hay-kot (#9417)
- chore(l10n): New Crowdin updates @hay-kot (#9419)
- chore(l10n): New Crowdin updates @hay-kot (#9445)
</details>

## 📚 Documentation

- docs: update ingredient parser guide for the NLP parser @Teaz7 (#9272)

## ⬆️ Dependency updates

<details>
<summary>48 changes</summary>

- chore(deps): update dependency zensical to v0.1.4 @[renovate[bot]](https://github.com/apps/renovate) (#9338)
- fix(deps): update dependency httpx-curl-cffi to v0.1.7 @[renovate[bot]](https://github.com/apps/renovate) (#9340)
- chore(deps): update dependency lxml-html-clean to v0.4.7 [security] @[renovate[bot]](https://github.com/apps/renovate) (#9342)
- fix(deps): update dependency uvicorn to v0.55.0 @[renovate[bot]](https://github.com/apps/renovate) (#9346)
- chore(deps): update mise to v2026.11.15 @[renovate[bot]](https://github.com/apps/renovate) (#9354)
- fix(deps): update dependency lxml to v6.2.1 @[renovate[bot]](https://github.com/apps/renovate) (#9355)
- chore(deps): update dependency dompurify to v3.5.0 [security] @[renovate[bot]](https://github.com/apps/renovate) (#9358)
- chore(deps): update dependency pylint to v4.1.5 @[renovate[bot]](https://github.com/apps/renovate) (#9359)
- chore(deps): update dependency filelock to v4.3.0 [security] @[renovate[bot]](https://github.com/apps/renovate) (#9360)
- chore(deps): update dependency vue-i18n to v11.4.22 [security] @[renovate[bot]](https://github.com/apps/renovate) (#9361)
- chore(deps): update dependency coverage to v7.18.0 @[renovate[bot]](https://github.com/apps/renovate) (#9362)
- chore(deps): update dependency pnpm to v12.25.1 @[renovate[bot]](https://github.com/apps/renovate) (#9363)
- chore(deps): update mise to v2026.11.16 @[renovate[bot]](https://github.com/apps/renovate) (#9369)
- chore(deps): update dependency httpx2 to v2.17.0 @[renovate[bot]](https://github.com/apps/renovate) (#9372)
- fix(deps): update dependency openai to v3.61.0 @[renovate[bot]](https://github.com/apps/renovate) (#9376)
- chore(deps): update mise to v2026.12.0 @[renovate[bot]](https://github.com/apps/renovate) (#9378)
- chore(deps): update dependency uv to v0.13.11 @[renovate[bot]](https://github.com/apps/renovate) (#9383)
- chore(deps): update jdx/mise-action digest to 7e2b3c3 @[renovate[bot]](https://github.com/apps/renovate) (#9382)
- chore(deps): update dependency uv to v0.13.12 @[renovate[bot]](https://github.com/apps/renovate) (#9385)
- fix(deps): update dependency rapidfuzz to v3.14.7 @[renovate[bot]](https://github.com/apps/renovate) (#9386)
- chore(deps): update dependency pnpm to v12.26.0 @[renovate[bot]](https://github.com/apps/renovate) (#9388)
- fix(deps): update dependency bcrypt to v5.1.0 @[renovate[bot]](https://github.com/apps/renovate) (#9389)
- fix(deps): update dependency openai to v3.62.2 @[renovate[bot]](https://github.com/apps/renovate) (#9391)
- chore(deps): update mise to v2026.12.1 @[renovate[bot]](https://github.com/apps/renovate) (#9394)
- fix(deps): update dependency authlib to v1.9.11 @[renovate[bot]](https://github.com/apps/renovate) (#9396)
- chore(deps): update dependency zensical to v0.1.5 @[renovate[bot]](https://github.com/apps/renovate) (#9401)
- chore(deps): update dependency pipx:semgrep to v1.188.0 @[renovate[bot]](https://github.com/apps/renovate) (#9406)
- fix(deps): update dependency pydantic-settings to v2.16.4 @[renovate[bot]](https://github.com/apps/renovate) (#9408)
- chore(deps): update mise to v2026.12.2 @[renovate[bot]](https://github.com/apps/renovate) (#9407)
- fix(deps): update dependency openai to v3.63.0 @[renovate[bot]](https://github.com/apps/renovate) (#9409)
- chore(deps): update dependency httpx2 to v2.17.1 @[renovate[bot]](https://github.com/apps/renovate) (#9412)
- fix(deps): update dependency fastapi to v0.165.1 @[renovate[bot]](https://github.com/apps/renovate) (#9413)
- chore(deps): update dependency httpx2 to v2.18.0 @[renovate[bot]](https://github.com/apps/renovate) (#9421)
- chore(deps): update mise to v2026.12.3 @[renovate[bot]](https://github.com/apps/renovate) (#9420)
- chore(deps): update dependency pnpm to v12.27.0 @[renovate[bot]](https://github.com/apps/renovate) (#9422)
- chore(deps): update dependency uv to v0.13.13 @[renovate[bot]](https://github.com/apps/renovate) (#9423)
- chore(deps): update dependency uv to v0.13.13 @[renovate[bot]](https://github.com/apps/renovate) (#9424)
- fix(deps): update dependency sqlalchemy to v2.1.10 @[renovate[bot]](https://github.com/apps/renovate) (#9430)
- fix(deps): update dependency openai to v3.65.0 @[renovate[bot]](https://github.com/apps/renovate) (#9433)
- fix(deps): update dependency fastapi to v0.165.2 @[renovate[bot]](https://github.com/apps/renovate) (#9437)
- fix(deps): update dependency yt-dlp to v2026.12.6 @[renovate[bot]](https://github.com/apps/renovate) (#9438)
- chore(deps): update dependency types-pyyaml to v6.0.12.20261206 @[renovate[bot]](https://github.com/apps/renovate) (#9440)
- chore(deps): update mise to v2026.12.4 @[renovate[bot]](https://github.com/apps/renovate) (#9441)
- fix(deps): update dependency pypdf to v7.3.0 @[renovate[bot]](https://github.com/apps/renovate) (#9447)
- chore(deps): update mise to v2026.12.5 @[renovate[bot]](https://github.com/apps/renovate) (#9452)
- chore(deps): update dependency httpx2 to v2.18.1 @[renovate[bot]](https://github.com/apps/renovate) (#9451)
- fix(deps): update dependency uvicorn to v0.56.0 @[renovate[bot]](https://github.com/apps/renovate) (#9455)
- fix(deps): update dependency python-slugify to v9.2.1 @[renovate[bot]](https://github.com/apps/renovate) (#9454)
</details>

## 🙏 New Contributors

!!! Need to source this from GitHub's auto generated release notes !!!

# 🍴🍴🍴🍴🍴🍴

### v3.32.0 - 2026-12-02
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.32.0

# 🍴🍴🍴🍴🍴🍴

## 🎉 Highlights

- The homepage filters have been redesigned. You can now select more filters than before, as well as more advanced filters using the query filter builder:
<img width="991" height="210" alt="image" src="https://github.com/user-attachments/assets/1c498941-f9f6-4fad-aa83-040ca306bffb" />

- The favorites page has been replaced by a favorites filter on the homepage; your old links still work, but they will redirect you to the homepage
- You can now enable enriching non-AI-imported recipes with AI
- When importing with AI, you can now import from a variety of different document formats (PDF, Word, and more!)
- You can now copy/paste an image onto a recipe to replace the primary image, or as a source while importing a recipe via AI
- Meal plan entries now remember their order when re-arranged
- When you open or close the sidebar, your device will remember its previous state between sessions

## ✨ New features

- feat: enable logging out of Mealie to log out of OIDC provider @jimcullenaus (#8907)
- feat: Enrich non-AI imports with AI @michael-genson (#9168)
- feat: persist drag-and-drop meal ordering @LauraKotalczyk (#8749)
- feat: associated recipes in organizer edit dialogs @bferd (#8652)
- feat: import recipes from PDF, Word, ODT, and text documents @bferd (#8536)
- feat: keep recipe filters after the browser closes @fabian1512 (#9189)
- feat: add deciliter unit to seed data @janlupseg-ctrl (#8835)
- feat: redesign recipe explorer filters @michael-genson (#9290)
- feat: implement new filtering on recipe finder and on meal plan editor @michael-genson (#9327)
- feat: migrate favorites page to favorites filter @michael-genson (#9329)
- feat: remove auto search @michael-genson (#9331)
- feat: paste images from the clipboard @MrKevHunter (#9215)
- feat: remember sidebar state and support URL overrides @torbenvanassche (#8886)

## 🐛 Bug fixes

- fix: use the correct i18n key for an empty group name @savor160 (#9163)
- fix: count extra amount confidence in the NLP note confidence @Yi-111-a (#9208)
- fix: set warn loglevel for fontTools @p0lycarpio (#9232)
- fix: clarify the server side base URL success text @Yi-111-a (#9231)
- fix: send the openai parser value from the admin debug parser page @Yi-111-a (#9238)
- fix: keep search filter menu open when the iOS keyboard opens @arthurfourteaupro (#9230)
- fix: ignore stale recipe search results @ZanLexisz (#8999)
- fix: remove dependency on translation value for test @michael-genson (#9264)
- fix: await signup link before sending invitation email @Yi-111-a (#8852)
- fix: edit cookbooks in a dialog like when creating them @Syogo-Suganoya (#8950)
- fix: keep aspect ratio of HelloFresh images imported from URL @Syogo-Suganoya (#8949)
- fix: give the recipes of a deleted user to another user in their group @Juice-de-Orange (#9249)
- fix: retain tools from JSON-LD recipe imports @pcbeingused33 (#9158)
- fix: start reverse proxy sign-in when login is reached from a public page @bferd (#8800)
- fix: find the URL in shared text that also holds a title @Eliot5566 (#9244)
- fix: allow changing recipe owner from recipe update payloads @apollo1220 (#9054)
- fix: add accessible names to ingredient and shopping list checkboxes @Deepanjal-s (#9164)
- fix: name reverse proxy authentication in the site settings check @Eliot5566 (#9223)
- fix: load foods and tools in the recipe finder on direct page load @michael-genson (#9291)

## 🧰 Maintenance

<details>
<summary>16 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#9148)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#9154)
- chore(l10n): New Crowdin updates @hay-kot (#9156)
- chore(l10n): New Crowdin updates @hay-kot (#9165)
- chore(l10n): New Crowdin updates @hay-kot (#9174)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#9236)
- chore(l10n): New Crowdin updates @hay-kot (#9182)
- chore(l10n): New Crowdin updates @hay-kot (#9277)
- chore(l10n): New Crowdin updates @hay-kot (#9280)
- chore(l10n): New Crowdin updates @hay-kot (#9283)
- chore(l10n): New Crowdin updates @hay-kot (#9286)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#9297)
- chore(l10n): New Crowdin updates @hay-kot (#9298)
- chore(l10n): New Crowdin updates @hay-kot (#9316)
- chore(l10n): New Crowdin updates @hay-kot (#9332)
- chore(l10n): New Crowdin updates @hay-kot (#9336)
</details>

## 📚 Documentation

- docs: document recipe media access as intended behavior @hay-kot (#9146)
- docs: remove the "Disable Ingredient Amounts" step from the FAQ @Ololadestephen (#9212)
- docs: clarify hover/tooltip usage in contribution guidelines @michael-genson (#9328)

## ⬆️ Dependency updates

<details>
<summary>91 changes</summary>

- fix(deps): pin curl-cffi as a direct dependency @hay-kot (#9145)
- fix(deps): update dependency apprise to v2.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#9147)
- chore(deps): update mise to v2026.11.5 @[renovate[bot]](https://github.com/apps/renovate) (#9149)
- fix(deps): update dependency openai to v3.48.0 @[renovate[bot]](https://github.com/apps/renovate) (#9152)
- fix(deps): update dependency ingredient-parser-nlp to v2.10.0 @[renovate[bot]](https://github.com/apps/renovate) (#9151)
- chore(deps): update dependency pnpm to v12.19.0 @[renovate[bot]](https://github.com/apps/renovate) (#9155)
- fix(deps): update dependency openai to v3.49.0 @[renovate[bot]](https://github.com/apps/renovate) (#9157)
- chore(deps): update peter-evans/create-pull-request digest to 3ffccac @[renovate[bot]](https://github.com/apps/renovate) (#9160)
- chore(deps): update mise to v2026.11.6 @[renovate[bot]](https://github.com/apps/renovate) (#9161)
- chore(deps): update jdxcode/mise docker tag to v2026.11.6 @[renovate[bot]](https://github.com/apps/renovate) (#9166)
- fix(deps): update dependency fastapi to v0.162.3 @[renovate[bot]](https://github.com/apps/renovate) (#9167)
- fix(deps): update dependency fastapi to v0.162.4 @[renovate[bot]](https://github.com/apps/renovate) (#9170)
- chore(deps): update dependency zensical to v0.1.1 @[renovate[bot]](https://github.com/apps/renovate) (#9169)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#9172)
- chore(deps): update dependency pipx:semgrep to v1.185.0 @[renovate[bot]](https://github.com/apps/renovate) (#9171)
- chore(deps): update dependency types-pyyaml to v6.0.12.20261111 @[renovate[bot]](https://github.com/apps/renovate) (#9180)
- chore(deps): update mise to v2026.11.7 @[renovate[bot]](https://github.com/apps/renovate) (#9186)
- chore(deps): update node.js to e18c3cc @[renovate[bot]](https://github.com/apps/renovate) (#9185)
- chore(deps): update dependency pnpm to v12.20.0 @[renovate[bot]](https://github.com/apps/renovate) (#9188)
- fix(deps): update dependency fastapi to v0.162.5 @[renovate[bot]](https://github.com/apps/renovate) (#9187)
- chore(deps): update dependency ruff to v0.17.5 @[renovate[bot]](https://github.com/apps/renovate) (#9193)
- chore(deps): update dependency coverage to v7.17.3 @[renovate[bot]](https://github.com/apps/renovate) (#9192)
- chore(deps): update dependency uv to v0.13.8 @[renovate[bot]](https://github.com/apps/renovate) (#9194)
- chore(deps): update dependency pytest-asyncio to v1.5.0 @[renovate[bot]](https://github.com/apps/renovate) (#9195)
- fix(deps): update dependency openai to v3.50.0 @[renovate[bot]](https://github.com/apps/renovate) (#9197)
- chore(deps): update mise to v2026.11.8 @[renovate[bot]](https://github.com/apps/renovate) (#9199)
- fix(deps): update dependency pydantic-settings to v2.16.3 @[renovate[bot]](https://github.com/apps/renovate) (#9202)
- fix(deps): update dependency openai to v3.51.0 @[renovate[bot]](https://github.com/apps/renovate) (#9204)
- chore(deps): update release-drafter/release-drafter digest to d1a19e6 @[renovate[bot]](https://github.com/apps/renovate) (#9209)
- fix(deps): update dependency fastapi to v0.163.0 @[renovate[bot]](https://github.com/apps/renovate) (#9201)
- chore(deps): update dependency pylint to v4.1.4 @[renovate[bot]](https://github.com/apps/renovate) (#9210)
- fix(deps): update dependency authlib to v1.9.6 @[renovate[bot]](https://github.com/apps/renovate) (#9211)
- fix(deps): update dependency fastapi to v0.163.1 @[renovate[bot]](https://github.com/apps/renovate) (#9214)
- chore(deps): update dependency pnpm to v12.21.0 @[renovate[bot]](https://github.com/apps/renovate) (#9203)
- fix(deps): update dependency recipe-scrapers to v15.14.0 @[renovate[bot]](https://github.com/apps/renovate) (#9216)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20261116 @[renovate[bot]](https://github.com/apps/renovate) (#9220)
- chore(deps): update dependency httpx2 to v2.16.1 @[renovate[bot]](https://github.com/apps/renovate) (#9219)
- chore(deps): update dependency types-pyyaml to v6.0.12.20261113 @[renovate[bot]](https://github.com/apps/renovate) (#9198)
- chore(deps): update mise to v2026.11.9 @[renovate[bot]](https://github.com/apps/renovate) (#9227)
- chore(deps): update dependency httpx2 to v2.16.2 @[renovate[bot]](https://github.com/apps/renovate) (#9226)
- fix(deps): update dependency authlib to v1.9.8 @[renovate[bot]](https://github.com/apps/renovate) (#9228)
- fix(deps): update dependency python-multipart to v0.0.34 @[renovate[bot]](https://github.com/apps/renovate) (#9229)
- fix(deps): update dependency sqlalchemy to v2.1.9 @[renovate[bot]](https://github.com/apps/renovate) (#9234)
- fix(deps): update dependency python-slugify to v9.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#9235)
- fix(deps): update dependency openai to v3.52.0 @[renovate[bot]](https://github.com/apps/renovate) (#9237)
- chore(deps): update dependency uv to v0.13.9 @[renovate[bot]](https://github.com/apps/renovate) (#9239)
- chore(deps): update dependency zensical to v0.1.2 @[renovate[bot]](https://github.com/apps/renovate) (#9242)
- fix(deps): update dependency fastapi to v0.163.2 @[renovate[bot]](https://github.com/apps/renovate) (#9243)
- chore(deps): update dependency pipx:semgrep to v1.186.0 @[renovate[bot]](https://github.com/apps/renovate) (#9246)
- fix(deps): update dependency authlib to v1.9.9 @[renovate[bot]](https://github.com/apps/renovate) (#9245)
- fix(deps): update dependency openai to v3.54.0 @[renovate[bot]](https://github.com/apps/renovate) (#9247)
- fix(deps): update dependency openai to v3.55.0 @[renovate[bot]](https://github.com/apps/renovate) (#9248)
- chore(deps): update mise to v2026.11.10 @[renovate[bot]](https://github.com/apps/renovate) (#9251)
- chore(deps): update actions/create-github-app-token digest to f418cff @[renovate[bot]](https://github.com/apps/renovate) (#9250)
- chore(deps): update dependency pnpm to v12.22.0 @[renovate[bot]](https://github.com/apps/renovate) (#9253)
- fix(deps): update dependency openai to v3.55.1 @[renovate[bot]](https://github.com/apps/renovate) (#9252)
- fix(deps): update dependency fastapi to v0.165.0 @[renovate[bot]](https://github.com/apps/renovate) (#9255)
- chore(deps): update dependency ruff to v0.17.6 @[renovate[bot]](https://github.com/apps/renovate) (#9256)
- fix(deps): update dependency pydantic to v2.14.4 @[renovate[bot]](https://github.com/apps/renovate) (#9257)
- fix(deps): update dependency openai to v3.57.0 @[renovate[bot]](https://github.com/apps/renovate) (#9258)
- chore(deps): update mise to v2026.11.11 @[renovate[bot]](https://github.com/apps/renovate) (#9262)
- fix(deps): update dependency apprise to v2.3.0 @[renovate[bot]](https://github.com/apps/renovate) (#9263)
- fix(deps): update dependency authlib to v1.9.10 @[renovate[bot]](https://github.com/apps/renovate) (#9261)
- chore(deps): update dependency coverage to v7.17.4 @[renovate[bot]](https://github.com/apps/renovate) (#9265)
- chore(deps): update dependency zensical to v0.1.3 @[renovate[bot]](https://github.com/apps/renovate) (#9260)
- fix(deps): update dependency pyyaml to v6.0.4 @[renovate[bot]](https://github.com/apps/renovate) (#9267)
- chore(deps): update jdx/mise-action digest to 924e7c5 @[renovate[bot]](https://github.com/apps/renovate) (#9275)
- chore(deps): update mise to v2026.11.12 @[renovate[bot]](https://github.com/apps/renovate) (#9276)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20261122 @[renovate[bot]](https://github.com/apps/renovate) (#9278)
- chore(deps): update dependency pnpm to v12.23.0 @[renovate[bot]](https://github.com/apps/renovate) (#9281)
- chore(deps): update dependency coverage to v7.17.5 @[renovate[bot]](https://github.com/apps/renovate) (#9285)
- fix(deps): update dependency striprtf to v0.0.35 @[renovate[bot]](https://github.com/apps/renovate) (#9287)
- fix(deps): update dependency pypdf to v6.21.4 [security] @[renovate[bot]](https://github.com/apps/renovate) (#9288)
- fix(deps): update dependency pypdf to v7 @[renovate[bot]](https://github.com/apps/renovate) (#9289)
- fix(deps): update dependency openai to v3.58.0 @[renovate[bot]](https://github.com/apps/renovate) (#9292)
- chore(deps): update dependency types-pyyaml to v6.0.12.20261122 @[renovate[bot]](https://github.com/apps/renovate) (#9279)
- chore(deps): update mise to v2026.11.13 @[renovate[bot]](https://github.com/apps/renovate) (#9295)
- fix(deps): update dependency yt-dlp to v2026.11.23 @[renovate[bot]](https://github.com/apps/renovate) (#9296)
- chore(deps): update mise to v2026.11.14 @[renovate[bot]](https://github.com/apps/renovate) (#9303)
- chore(deps): update github-actions @[renovate[bot]](https://github.com/apps/renovate) (#9305)
- chore(deps): update node.js to f8e5d4b @[renovate[bot]](https://github.com/apps/renovate) (#9307)
- fix(deps): update dependency openai to v3.59.0 @[renovate[bot]](https://github.com/apps/renovate) (#9308)
- chore(deps): update dependency uv to v0.13.10 @[renovate[bot]](https://github.com/apps/renovate) (#9309)
- chore(deps): update dependency pipx:semgrep to v1.187.0 @[renovate[bot]](https://github.com/apps/renovate) (#9310)
- fix(deps): update dependency pillow-heif to v1.9.0 @[renovate[bot]](https://github.com/apps/renovate) (#9311)
- fix(deps): update dependency openai to v3.60.0 @[renovate[bot]](https://github.com/apps/renovate) (#9320)
- chore(deps): update dependency pnpm to v12.24.0 @[renovate[bot]](https://github.com/apps/renovate) (#9323)
- fix(deps): update dependency httpx to v0.29.0 @[renovate[bot]](https://github.com/apps/renovate) (#9325)
- fix(deps): update dependency pypdf to v7.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#9326)
- fix(deps): update dependency httpx-curl-cffi to v0.1.6 @michael-genson (#9330)
- fix(deps): update dependency lxml to v6.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#9337)
</details>

## 🙏 New Contributors

!!! Need to source this from GitHub's auto generated release notes !!!

# 🍴🍴🍴🍴🍴🍴

### v3.31.0 - 2026-11-13
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.31.0

# 🍴🍴🍴🍴🍴🍴

## 🎉 Highlights

- **Security fixes.** This release fixes a batch of security issues, mostly around data access between groups and households, private recipe visibility on public pages, password reset links, and oversized uploads. We recommend everyone update. Security advisories with details will follow shortly after the release.
- **Export to PDF.** You can now export recipes and cookbooks as PDFs, right from the recipe menu or a cookbook page. (#9060)
- **Days view in the meal planner.** A new view lets you plan day by day, next to the existing week view. (#9087)
- **Cleaner AI imports.** AI recipe imports now produce tidier notes and more complete instructions. (#9132, #9133)
- **Faster large lists.** The recipe list, large list endpoints, and the timeline do far less work, which makes big collections noticeably quicker. (#9055, #9118, #9119)
- **Things to know when upgrading:**
  - Request bodies are now capped by `MAX_UPLOAD_SIZE_MB` (default `1024`). Larger uploads, such as big migrations or backups, return a 413 until you raise it. (#9116)
  - Password reset links now expire after `PASSWORD_RESET_TOKEN_TIME` hours (default `1`). (#9045)
  - New `APPRISE_ALLOWED_SCHEMAS` setting limits which notification services notifiers can use. (#9052)
  - The recipe API no longer returns `cookTime`. The upgrade moves any existing values into `performTime`, which the UI already shows as "Cook Time", and older clients can still send `cookTime`. (#9011)


## ✨ New features

- feat: export recipes and cookbooks to PDF @hay-kot (#9060)
- feat: add a days view to the meal planner @michael-genson (#9087)
- feat: share one recipe filter field list across cookbooks, meal plan rules and the recipe finder @Xyolyp (#8592)
- feat: add gallery navigation to recipe image lightbox @bferd (#8450)
- feat: add markdown support to cookbook page description @jd-567 (#8700)
- feat: add a temporary share link merge field to recipe actions @Juice-de-Orange (#8895)
- feat: Remove extra noise in AI-imported notes @michael-genson (#9133)
- feat: Enrich instructions during AI recipe import @michael-genson (#9132)

## 🐛 Bug fixes

- fix: convert sodium and cholesterol written as grams to milligrams @kevin9327 (#8956)
- fix: reject comments on recipes outside the caller's group @hay-kot (#8966)
- fix: keep updates from moving rows to another group or household @hay-kot (#8965)
- fix: reject shopping list writes that target another household's list @hay-kot (#8968)
- fix: reject meal plan entries that use a recipe from another group @hay-kot (#8967)
- fix: restrict timeline event changes to the author or an admin @hay-kot (#8969)
- fix: enforce explore visibility outside the user query filter @hay-kot (#8974)
- fix: keep error toasts open for 10 seconds @Xyolyp (#8982)
- fix: pass column aliases when filtering recipe suggestions @ben-bacs (#8984)
- fix: apply visibility rules to SPA recipe metadata @hay-kot (#8997)
- fix: check recipe update permission in bulk actions and asset routes @hay-kot (#8998)
- fix: validate email address on the user profile form @hay-kot (#9009)
- fix: keep line breaks inside imported recipe steps @hay-kot (#9010)
- fix: add a scheme to the OIDC redirect URI when BASE_URL has none @hay-kot (#9012)
- fix: drop the recipe cook_time column and use perform_time @hay-kot (#9011)
- fix: create new recipes without placeholder ingredient and step @hay-kot (#9041)
- fix: keep linked ingredients and notes when merging instruction steps @hay-kot (#9043)
- fix: keep AI provider secrets bound to their base URL @hay-kot (#9044)
- fix: prevent shopping list title from overflowing actions on overview page @GerbenJavado (#9030)
- fix: scope auto_init related-row lookups to the caller group @hay-kot (#8972)
- fix: speed up the recipe list query @hay-kot (#9055)
- fix: add APPRISE_ALLOWED_SCHEMAS and document notifier SSRF posture @hay-kot (#9052)
- fix: filter the explore page on a recipe card tag click @hay-kot (#9059)
- fix: expire password reset links and send reset email in background @hay-kot (#9045)
- fix: re-disable autocapitalization on shopping list entry @michael-genson (#9073)
- fix: Restore full "save label" button size @michael-genson (#9074)
- fix: parse dialog background color @michael-genson (#9075)
- fix: typos in Dockerfile and recipe page comment @Evico85 (#9070)
- fix: focus newly added ingredient row in recipe editor @gustaf-a (#8741)
- fix: show that nutrition values are per serving @hay-kot (#9081)
- fix: resolve recipe organizers by slug when the name collides @Yi-111-a (#8600)
- fix: load shared recipes without cartesian joins @fannta1990 (#9111)
- fix: escalate to FlareSolverr when a fetched page yields no recipe @hussnainahmedd (#8631)
- fix: keep queued shopping list changes when a write fails @LembkeM (#9018)
- fix: show an error when a request fails before it reaches Mealie @Xyolyp (#8981)
- fix: keep recipe description inside the info card on mobile @vulinh1704 (#8879)
- fix: ignore case when checking for an existing alias @wrobelda (#9025)
- fix: send transcription prompt as user message in chat fallback @cobalt-kite12 (#8843)
- fix: preserve recipe rename navigation when clearing optional query flags @Busy-SweetPotato (#8834)
- fix: preserve commas in quoted query filter values @ZanLexisz (#8990)
- fix: limit upload size and archive extraction in imports @hay-kot (#9116)
- fix: reduce queries and event loop blocks in large list endpoints @hay-kot (#9118)
- fix: stop the timeline from fetching every recipe on scroll @hay-kot (#9119)
- fix: block stored HTML injection and lint against raw HTML sinks @hay-kot (#9129)
- fix: adapt label text colour to the label background @Yi-111-a (#8805)

## 🧰 Maintenance

<details>
<summary>26 changes</summary>

- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8931)
- chore(l10n): New Crowdin updates @hay-kot (#8933)
- chore(l10n): New Crowdin updates @hay-kot (#8938)
- chore(l10n): New Crowdin updates @hay-kot (#8947)
- chore(l10n): New Crowdin updates @hay-kot (#8960)
- chore(l10n): New Crowdin updates @hay-kot (#8975)
- chore(l10n): New Crowdin updates @hay-kot (#8994)
- chore(l10n): New Crowdin updates @hay-kot (#9005)
- chore(l10n): New Crowdin updates @hay-kot (#9017)
- chore(l10n): New Crowdin updates @hay-kot (#9031)
- chore: use mise.toml as the one source for toolchain versions @hay-kot (#9039)
- chore: name schemas by stage and make response types strict @hay-kot (#9046)
- chore(l10n): New Crowdin updates @hay-kot (#9056)
- chore: replace Taskfile with mise tasks @hay-kot (#9040)
- chore: pin GitHub Actions to commit SHAs and run mypy once @hay-kot (#9061)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#9065)
- chore(l10n): New Crowdin updates @hay-kot (#9067)
- chore: warm the E2E image cache from mealie-next @hay-kot (#9062)
- chore(l10n): New Crowdin updates @hay-kot (#9083)
- chore(l10n): New Crowdin updates @hay-kot (#9091)
- chore(l10n): New Crowdin updates @hay-kot (#9099)
- chore(auto): Update pre-commit hooks @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8948)
- chore(l10n): New Crowdin updates @hay-kot (#9120)
- chore(l10n): New Crowdin updates @hay-kot (#9122)
- chore(l10n): New Crowdin updates @hay-kot (#9135)
- chore(l10n): New Crowdin updates @hay-kot (#9139)
</details>

## 📚 Documentation

- docs: correct typo 'inevitable' -> 'inevitably' @ningkexin96 (#8934)
- docs: move contributor guide to CONTRIBUTING.md @hay-kot (#9037)
- docs: fix OIDC_USER_GROUP description and OIDC group links @ZainnQureshii (#9078)
- docs: fix old FAQ reference links @michael-genson (#9115)

## 🔨 Internal development

- dev: add Playwright MCP and a frontend e2e skill for agents @hay-kot (#9038)
- dev: Add commenting guidelines for LLM contributors @michael-genson (#9077)
- dev: fix renovate auto-approvals @michael-genson (#9107)
- dev: Expand CONTRIBUTING.md writing style @michael-genson (#9109)

## ⬆️ Dependency updates

<details>
<summary>61 changes</summary>

- fix(deps): update dependency yt-dlp to v2026.10.26 @[renovate[bot]](https://github.com/apps/renovate) (#8930)
- chore(deps): update dependency ruff to v0.17.3 @[renovate[bot]](https://github.com/apps/renovate) (#8932)
- fix(deps): update dependency openai to v3.40.0 @[renovate[bot]](https://github.com/apps/renovate) (#8937)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8943)
- chore(deps): update dependency pytest to v9.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#8942)
- fix(deps): update dependency pydantic-settings to v2.16.2 @[renovate[bot]](https://github.com/apps/renovate) (#8957)
- fix(deps): update dependency tzdata to v2026.6 @[renovate[bot]](https://github.com/apps/renovate) (#8958)
- fix(deps): update dependency paho-mqtt to v2 @[renovate[bot]](https://github.com/apps/renovate) (#8959)
- chore(deps): update dependency mypy to v2.4.1 @[renovate[bot]](https://github.com/apps/renovate) (#8963)
- chore(deps): update node.js to e7add2a @[renovate[bot]](https://github.com/apps/renovate) (#8888)
- fix(deps): update dependency openai to v3.41.0 @[renovate[bot]](https://github.com/apps/renovate) (#8970)
- chore(deps): update node.js to e7add2a @[renovate[bot]](https://github.com/apps/renovate) (#8971)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20261029 @[renovate[bot]](https://github.com/apps/renovate) (#8978)
- fix(deps): update dependency pydantic to v2.14.2 @[renovate[bot]](https://github.com/apps/renovate) (#8983)
- chore(deps): update dependency types-pyyaml to v6.0.12.20261030 @[renovate[bot]](https://github.com/apps/renovate) (#8988)
- chore(deps): update dependency types-requests to v2.33.0.20261030 @[renovate[bot]](https://github.com/apps/renovate) (#8989)
- fix(deps): update dependency openai to v3.42.0 @[renovate[bot]](https://github.com/apps/renovate) (#8996)
- chore(deps): update dependency zensical to v0.0.74 @[renovate[bot]](https://github.com/apps/renovate) (#8995)
- fix(deps): update dependency python-multipart to v0.0.33 @[renovate[bot]](https://github.com/apps/renovate) (#9013)
- fix(deps): update dependency python-dateutil to v4 @[renovate[bot]](https://github.com/apps/renovate) (#9022)
- chore(deps): update dependency pytest-asyncio to v1.4.1.post1 @[renovate[bot]](https://github.com/apps/renovate) (#9027)
- fix(deps): update dependency authlib to v1.9.2 @[renovate[bot]](https://github.com/apps/renovate) (#9028)
- fix(deps): update dependency openai to v3.42.1 @[renovate[bot]](https://github.com/apps/renovate) (#9029)
- chore(deps): update dependency pnpm to v12 @[renovate[bot]](https://github.com/apps/renovate) (#9048)
- chore(deps): update node to v26 @[renovate[bot]](https://github.com/apps/renovate) (#9049)
- chore(deps): update node.js to v26 @[renovate[bot]](https://github.com/apps/renovate) (#9058)
- chore(deps): update dependency pipx:semgrep to v1.183.0 @[renovate[bot]](https://github.com/apps/renovate) (#9057)
- chore(deps): update github-actions @[renovate[bot]](https://github.com/apps/renovate) (#9063)
- chore(deps): update github-actions (major) @[renovate[bot]](https://github.com/apps/renovate) (#9064)
- chore(deps): update dependency uv to v0.13.7 @[renovate[bot]](https://github.com/apps/renovate) (#9066)
- fix(deps): update dependency authlib to v1.9.3 @[renovate[bot]](https://github.com/apps/renovate) (#9069)
- chore(deps): update dependency types-pyyaml to v6.0.12.20261103 @[renovate[bot]](https://github.com/apps/renovate) (#9068)
- chore(deps): update dependency coverage to v7.17.1 @[renovate[bot]](https://github.com/apps/renovate) (#9071)
- chore(deps): update mise to v2026.11.0 @[renovate[bot]](https://github.com/apps/renovate) (#9072)
- fix(deps): update dependency sqlalchemy to v2.1.7 @[renovate[bot]](https://github.com/apps/renovate) (#9084)
- fix(deps): update dependency openai to v3.44.0 @[renovate[bot]](https://github.com/apps/renovate) (#9085)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#9086)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#9088)
- fix(deps): update dependency openai to v3.45.0 @[renovate[bot]](https://github.com/apps/renovate) (#9090)
- fix(deps): update dependency sqlalchemy to v2.1.8 @[renovate[bot]](https://github.com/apps/renovate) (#9089)
- fix(deps): update dependency authlib to v1.9.4 @[renovate[bot]](https://github.com/apps/renovate) (#9093)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20261104 @[renovate[bot]](https://github.com/apps/renovate) (#9092)
- chore(deps): update dependency coverage to v7.17.2 @[renovate[bot]](https://github.com/apps/renovate) (#9100)
- chore(deps): update mise to v2026.11.1 @[renovate[bot]](https://github.com/apps/renovate) (#9101)
- chore(deps): update dependency pnpm to v12.18.0 @[renovate[bot]](https://github.com/apps/renovate) (#9047)
- fix(deps): update dependency openai to v3.46.0 @[renovate[bot]](https://github.com/apps/renovate) (#9102)
- fix(deps): update dependency paho-mqtt to v2.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#9103)
- fix(deps): update dependency pydantic to v2.14.3 @[renovate[bot]](https://github.com/apps/renovate) (#9104)
- chore(deps): update mise to v2026.11.2 @[renovate[bot]](https://github.com/apps/renovate) (#9108)
- chore(deps): pin dependencies @[renovate[bot]](https://github.com/apps/renovate) (#9079)
- chore(deps): update github-actions (major) @[renovate[bot]](https://github.com/apps/renovate) (#9080)
- chore(deps): update dependency zensical to v0.1.0 @[renovate[bot]](https://github.com/apps/renovate) (#9110)
- chore(deps): update dependency ruff to v0.17.4 @[renovate[bot]](https://github.com/apps/renovate) (#9112)
- fix(deps): update dependency authlib to v1.9.5 @[renovate[bot]](https://github.com/apps/renovate) (#9113)
- chore(deps): update dependency pipx:semgrep to v1.184.0 @[renovate[bot]](https://github.com/apps/renovate) (#9114)
- chore(deps): update mise to v2026.11.3 @[renovate[bot]](https://github.com/apps/renovate) (#9123)
- fix(deps): update dependency fastapi to v0.162.1 @[renovate[bot]](https://github.com/apps/renovate) (#9140)
- chore(deps): pin jdx/mise-action action to b44d12e @[renovate[bot]](https://github.com/apps/renovate) (#9130)
- fix(deps): update dependency ingredient-parser-nlp to v2.9.2 @[renovate[bot]](https://github.com/apps/renovate) (#9128)
- fix(deps): update dependency fastapi to v0.162.2 @[renovate[bot]](https://github.com/apps/renovate) (#9144)
- chore(deps): update mise to v2026.11.4 @[renovate[bot]](https://github.com/apps/renovate) (#9143)
</details>

## 🙏 New Contributors

!!! Need to source this from GitHub's auto generated release notes !!!

# 🍴🍴🍴🍴🍴🍴

### v3.30.0 - 2026-10-31
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.30.0

# 🎃🎃🎃🎃🎃🎃

Happy Halloween! Hopefully everyone's got some spooky recipes to try out today.

## 🎉 Highlights

- You can now fully customize AI prompts in-app, with far greater control. You can choose to append to existing prompts, completely replace prompts, and add custom global instructions which are added to _every_ prompt which produces recipe data. The old `OPENAI_CUSTOM_PROMPT_DIR` env var has been removed, but if you had any custom prompts they will be imported into the new format automatically.
- Instructions can now have individual durations. This means you can specify a particular step takes "10 minutes", for example.
- Meal plan entries can now be created for the entire week, rather than a particular day/time. Great for when you know you're going to make something this week, but you're not sure when yet.
<img width="1000" alt="image" src="https://github.com/user-attachments/assets/63775091-9187-4362-9942-1a0ea99b4293" />


## ✨ New features

- feat: In-app AI prompt customization @michael-genson (#8736)
- feat: declare route permissions with a require() dependency @hay-kot (#8763)
- feat: enforce route permission helpers with semgrep in CI @hay-kot (#8769)
- feat: Sort recipes by total time @NutzerXY (#8692)
- feat: import a pasted Mealie recipe export with its full structure @Rouzax (#8651)
- feat: add centiliter to seeded ingredient units @Tibood (#8766)
- feat: Show recipe owner @michael-genson (#8823)
- feat: add OIDC_VERIFY_X509_STRICT setting and adjust SSL verification… @diepeterpan (#8715)
- feat: Instruction durations @granto (#8705)
- feat: weekly meal planning @michael-genson (#8836)
- feat: customize ical @michael-genson (#8909)
- feat: manage timeline event image @michael-genson (#8928)

## 🐛 Bug fixes

- fix: scope migration imports to the group and limit archive size @hay-kot (#8761)
- fix: restrict i18n locale lookup to bundled translation files @hay-kot (#8759)
- fix: require can_organize to manage units, tools, labels, recipe actions @hay-kot (#8783)
- fix: Un-approve Crowdin translations to allow community to vote on them @michael-genson (#8787)
- fix: load food/unit aliases with the page; index-friendly food filter @zf6fm64s8j-bit (#8675)
- fix: preserve recipe image when upload validation fails @YibingZhang325 (#8506)
- fix: keep servings and yield quantity when translating AI-imported recipes @LembkeM (#8636)
- fix: translate mealplan timeline event subjects by locale @Frank-Ping (#8664)
- fix: restore the 404 redirects for /r/ recipe links (Nuxt 3 error page) @mrhard9090 (#8568)
- fix: bump sqlalchemy @michael-genson (#8798)
- fix: Bump ingredient-parser-nlp @michael-genson (#8801)
- fix: show an error when a user lacks permission for an action @michael-genson (#8808)
- fix: show an error when a recipe asset upload is rejected @michael-genson (#8809)
- fix: accept the signed-in user's own username and email in validators @michael-genson (#8811)
- fix: switch `filter_by` statements to explicit expressions to properly resolve proxy attrs @michael-genson (#8814)
- fix: validate image type on recipe hero image upload @bferd (#8498)
- fix: reject an unrecognized DB_ENGINE instead of using SQLite @Yi-111-a (#8605)
- fix: set the cover image on recipes created from AI images @pcbeingused333 (#8739)
- fix: scale merged duplicate ingredients when adding a recipe to a shopping list @pcbeingused333 (#8764)
- fix: match multi-word foods when the brute parser splits off an unknown unit @gustaf-a (#8744)
- fix: report blocked recipe action targets instead of dropping them silently @Hellraiser28 (#8747)
- fix: Consistent spacing for recipe cards with/without tags @michael-genson (#8824)
- fix: Switch expired token delete to a batch delete @michael-genson (#8825)
- fix: don't copy file modes @NyCodeGHG (#8867)
- fix: require can_manage_household to manage notifiers and webhooks @hay-kot (#8885)
- fix: refresh OIDC avatars from stable URLs @nzyz995 (#8588)
- fix: listen on IPv4 and IPv6 by default @mvanhorn (#8569)
- fix: backfill missing AI provider settings @michael-genson (#8924)

## 🧰 Maintenance

<details>
<summary>25 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#8772)
- chore(l10n): New Crowdin updates @hay-kot (#8778)
- chore(l10n): New Crowdin updates @hay-kot (#8784)
- chore(l10n): New Crowdin updates @hay-kot (#8793)
- chore(l10n): New Crowdin updates @hay-kot (#8804)
- chore(l10n): New Crowdin updates @hay-kot (#8807)
- chore(l10n): New Crowdin updates @hay-kot (#8816)
- chore(l10n): New Crowdin updates @hay-kot (#8817)
- chore(l10n): New Crowdin updates @hay-kot (#8829)
- chore(l10n): New Crowdin updates @hay-kot (#8831)
- chore(l10n): New Crowdin updates @hay-kot (#8841)
- chore(l10n): New Crowdin updates @hay-kot (#8845)
- chore(l10n): New Crowdin updates @hay-kot (#8853)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8861)
- chore(l10n): New Crowdin updates @hay-kot (#8862)
- chore(l10n): New Crowdin updates @hay-kot (#8875)
- chore(l10n): New Crowdin updates @hay-kot (#8894)
- chore(l10n): New Crowdin updates @hay-kot (#8900)
- chore(l10n): New Crowdin updates @hay-kot (#8902)
- chore(l10n): New Crowdin updates @hay-kot (#8904)
- chore(l10n): New Crowdin updates @hay-kot (#8906)
- chore(l10n): New Crowdin updates @hay-kot (#8908)
- chore(l10n): New Crowdin updates @hay-kot (#8916)
- chore(l10n): New Crowdin updates @hay-kot (#8923)
- chore(auto): Update pre-commit hooks @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8876)
</details>

## 📚 Documentation

- docs: encode the page URL in the import bookmarklet @michael-genson (#8810)

## 🔨 Internal development

- dev: check every declared route permission against real users @hay-kot (#8767)
- dev: Migrate backend CI/CD checks to match pre-commit @michael-genson (#8802)
- dev: fix test which relies on specific Crowdin translations @michael-genson (#8887)

## ⬆️ Dependency updates

<details>
<summary>54 changes</summary>

- chore(deps): update dependency zensical to v0.0.70 @[renovate[bot]](https://github.com/apps/renovate) (#8765)
- chore(deps): update dependency pre-commit to v4.7.0 @[renovate[bot]](https://github.com/apps/renovate) (#8771)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8786)
- fix(deps): update dependency openai to v3.31.0 @[renovate[bot]](https://github.com/apps/renovate) (#8791)
- fix(deps): update dependency authlib to v1.9.0 @[renovate[bot]](https://github.com/apps/renovate) (#8792)
- fix(deps): update dependency fastapi to v0.143.1 @[renovate[bot]](https://github.com/apps/renovate) (#8794)
- fix(deps): update dependency pydantic-settings to v2.16.0 @[renovate[bot]](https://github.com/apps/renovate) (#8795)
- fix(deps): update dependency authlib to v1.9.1 @[renovate[bot]](https://github.com/apps/renovate) (#8796)
- chore(deps): update node.js to 1407820 @[renovate[bot]](https://github.com/apps/renovate) (#8803)
- fix(deps): update dependency fastapi to v0.143.2 @[renovate[bot]](https://github.com/apps/renovate) (#8812)
- chore(deps): update dependency ruff to v0.17.1 @[renovate[bot]](https://github.com/apps/renovate) (#8815)
- fix(deps): update dependency fastapi to v0.143.3 @[renovate[bot]](https://github.com/apps/renovate) (#8820)
- chore(deps): update dependency zensical to v0.0.71 @[renovate[bot]](https://github.com/apps/renovate) (#8819)
- fix(deps): update dependency sqlalchemy to v2.1.5 @[renovate[bot]](https://github.com/apps/renovate) (#8827)
- fix(deps): update dependency openai to v3.32.0 @[renovate[bot]](https://github.com/apps/renovate) (#8828)
- fix(deps): update dependency openai to v3.33.0 @[renovate[bot]](https://github.com/apps/renovate) (#8830)
- fix(deps): update dependency openai to v3.34.0 @[renovate[bot]](https://github.com/apps/renovate) (#8839)
- fix(deps): update dependency fastapi to v0.143.5 @[renovate[bot]](https://github.com/apps/renovate) (#8846)
- fix(deps): update dependency fastapi to v0.146.0 @[renovate[bot]](https://github.com/apps/renovate) (#8850)
- chore(deps): update dependency httpx2 to v2.14.0 @[renovate[bot]](https://github.com/apps/renovate) (#8849)
- fix(deps): update dependency recipe-scrapers to v15.13.0 @[renovate[bot]](https://github.com/apps/renovate) (#8851)
- fix(deps): update dependency fastapi to v0.148.0 @[renovate[bot]](https://github.com/apps/renovate) (#8854)
- fix(deps): update dependency pint to v0.26.2 @[renovate[bot]](https://github.com/apps/renovate) (#8857)
- chore(deps): update dependency httpx2 to v2.15.1 @[renovate[bot]](https://github.com/apps/renovate) (#8858)
- fix(deps): update dependency fastapi to v0.150.0 @[renovate[bot]](https://github.com/apps/renovate) (#8860)
- chore(deps): update dependency setuptools to v84.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#8859)
- fix(deps): update dependency fastapi to v0.151.0 @[renovate[bot]](https://github.com/apps/renovate) (#8863)
- fix(deps): update dependency pydantic-settings to v2.16.1 @[renovate[bot]](https://github.com/apps/renovate) (#8865)
- fix(deps): update dependency fastapi to v0.152.0 @[renovate[bot]](https://github.com/apps/renovate) (#8866)
- fix(deps): update dependency openai to v3.35.1 @[renovate[bot]](https://github.com/apps/renovate) (#8842)
- fix(deps): update dependency pillow to v13 [security] @[renovate[bot]](https://github.com/apps/renovate) (#8822)
- fix(deps): update dependency fastapi to v0.154.0 @[renovate[bot]](https://github.com/apps/renovate) (#8870)
- chore(deps): update dependency setuptools to v84.2.1 @[renovate[bot]](https://github.com/apps/renovate) (#8871)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8873)
- fix(deps): update dependency fastapi to v0.156.4 @[renovate[bot]](https://github.com/apps/renovate) (#8872)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8874)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20261021 @[renovate[bot]](https://github.com/apps/renovate) (#8877)
- fix(deps): update dependency openai to v3.36.0 @[renovate[bot]](https://github.com/apps/renovate) (#8883)
- fix(deps): update dependency sqlalchemy to v2.1.6 @[renovate[bot]](https://github.com/apps/renovate) (#8884)
- fix(deps): update dependency yt-dlp to v2026.10.21 @[renovate[bot]](https://github.com/apps/renovate) (#8889)
- fix(deps): update dependency openai to v3.36.1 @[renovate[bot]](https://github.com/apps/renovate) (#8891)
- fix(deps): update dependency alembic to v1.20.1 @[renovate[bot]](https://github.com/apps/renovate) (#8890)
- fix(deps): update dependency python-dateutil to v3 @[renovate[bot]](https://github.com/apps/renovate) (#8892)
- chore(deps): update dependency ruff to v0.17.2 @[renovate[bot]](https://github.com/apps/renovate) (#8896)
- chore(deps): update dependency coverage to v7.17.0 @[renovate[bot]](https://github.com/apps/renovate) (#8897)
- fix(deps): update dependency openai to v3.37.0 @[renovate[bot]](https://github.com/apps/renovate) (#8898)
- chore(deps): update dependency zensical to v0.0.72 @[renovate[bot]](https://github.com/apps/renovate) (#8901)
- chore(deps): update dependency httpx2 to v2.16.0 @[renovate[bot]](https://github.com/apps/renovate) (#8881)
- fix(deps): update dependency apprise to v2.1.0 @[renovate[bot]](https://github.com/apps/renovate) (#8905)
- fix(deps): update dependency fastapi to v0.162.0 @[renovate[bot]](https://github.com/apps/renovate) (#8880)
- chore(deps): update dependency pytest-asyncio to v1.4.1 @[renovate[bot]](https://github.com/apps/renovate) (#8910)
- chore(deps): update dependency zensical to v0.0.73 @[renovate[bot]](https://github.com/apps/renovate) (#8925)
- fix(deps): update dependency openai to v3.38.0 @[renovate[bot]](https://github.com/apps/renovate) (#8926)
- fix(deps): update dependency openai to v3.39.0 @[renovate[bot]](https://github.com/apps/renovate) (#8929)
</details>

## 🙏 New Contributors

* @LembkeM made their first contribution in https://github.com/mealie-recipes/mealie/pull/8636
* @NutzerXY made their first contribution in https://github.com/mealie-recipes/mealie/pull/8692
* @Yi-111-a made their first contribution in https://github.com/mealie-recipes/mealie/pull/8605
* @pcbeingused333 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8739
* @gustaf-a made their first contribution in https://github.com/mealie-recipes/mealie/pull/8744
* @Hellraiser28 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8747
* @Tibood made their first contribution in https://github.com/mealie-recipes/mealie/pull/8766
* @diepeterpan made their first contribution in https://github.com/mealie-recipes/mealie/pull/8715
* @granto made their first contribution in https://github.com/mealie-recipes/mealie/pull/8705
* @NyCodeGHG made their first contribution in https://github.com/mealie-recipes/mealie/pull/8867
* @mvanhorn made their first contribution in https://github.com/mealie-recipes/mealie/pull/8569

# 🎃🎃🎃🎃🎃🎃

### v3.29.0 - 2026-10-17
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.29.0

# 🍴🍴🍴🍴🍴🍴

Another big update packed with hotly-requested features and tons of bug fixes. Grab it while it's hot!

## 🎉 Highlights

- You can now automatically convert recipes on the fly between metric and Imperial units:
<img width="585" height="348" alt="image" src="https://github.com/user-attachments/assets/a377fda4-6a96-4db9-920a-72ef0412f916" />

---

- Recipe times are now structured. This enables better searches (such as looking for recipes you can make within 30 minutes):
<img width="1021" height="245" alt="image" src="https://github.com/user-attachments/assets/332ac2eb-9e06-4062-b789-f15efdf094e1" />

---

- Shopping list entry is vastly simplified: you can type _anything_ into the simple entry box and Mealie will suggest items from your food store. If there's a match, you will add the food; if not, you'll add the exact term as a note. No more clunky entry where you have to guess where you need to type something:
<img width="998" height="241" alt="image" src="https://github.com/user-attachments/assets/0ae83a69-5b94-4c78-bb04-b7224ec51d0e" />
<img width="961" height="288" alt="image" src="https://github.com/user-attachments/assets/985d01b2-8c53-4d6f-99f7-bd6e0cac4907" />

---

- You can now subscribe to your meal planner as an iCal calendar feed. Once turned on, anyone with the iCal link can subscribe without any additional auth. This means you can add your meal plans to your favorite calendar app (Google Calendar, Apple Calendar, Home Assistant, etc.):
<img width="3980" height="2132" alt="image" src="https://github.com/user-attachments/assets/a32f9324-673b-427a-9cba-45ee984107fd" />

---

- We now support auth through a reverse proxy. [Check out the docs](https://mealie.io/documentation/getting-started/installation/backend-config/#reverse-proxy-auth) on how to configure this for your instance.
- We've expanded our theme customization to include branding, allowing you to set a custom name and custom logo for your instance. [Check out the docs](https://mealie.io/documentation/getting-started/installation/backend-config/#branding) for more info.

## ✨ New features

- feat: convert between metric/imperial units @michael-genson (#8292)
- feat: search the items on a shopping list @PulfordJ (#8275)
- feat: structured recipe times @michael-genson (#8539)
- feat: Filter by recipe time on cookbooks, meal plan rules, and recipe finder @michael-genson (#8561)
- feat: add missing value options to recipe filters @feilongcheng (#8454)
- feat: organizer improvements for foods, tools, and labels @bferd (#8225)
- feat: support public (secretless) native OIDC clients for Google and Microsoft @DmitriiSer (#8653)
- feat: add QR code to recipe share dialog @elliot-ultra (#8558)
- feat: meal plan serving scale and shopping list quick add @nightvisi0n (#8701)
- feat: Simpler shopping list entry @michael-genson (#8719)
- feat: admin permissions UI consistency and tooltips @bferd (#8429)
- feat: reverse proxy auth @danepowell (#8183)
- feat: support customizing app icon, favicon, banner title, and HTML title @jspeyside (#8078)
- feat: Subscribe to the meal plan as an iCal calendar feed @anandghegde (#8461)

## 🐛 Bug fixes

- fix: allow re-importing a recipe zip into the same instance @Rouzax (#8468)
- fix: restore nullable webhook scheduled_time under Python 3.14 @michael-genson (#8537)
- fix: exclude development dependencies from production exports @kquinsland01 (#8538)
- fix: preserve identity fields and fix slug when saving JSON-edited recipes @audiophonicz (#7785)
- fix: show API validation errors @YibingZhang325 (#8230)
- fix: keep share dialog buttons on screen on narrow screens @elliot-ultra (#8556)
- fix: classify create/url imports on the landing URL @xiaofang2016 (#8547)
- fix: redirect logged-out users to login from pages that require it @derekdiliu (#8532)
- fix: fall back to legacy clipboard copy in insecure contexts @elliot-ultra (#8490)
- fix: prevent timeline edit form submission on Enter @nzyz995 (#8470)
- fix: remove invalid disabled prop from invite copy button @nzyz995 (#8469)
- fix: avoid retranslating CRUD table headers @nzyz995 (#8460)
- fix: reuse safeValidate and await token form validation @Luna-81 (#8455)
- fix: format JSON-LD recipe ingredients for external parsers @YibingZhang325 (#8393)
- fix: align recipe time rows at narrow widths @YibingZhang325 (#8091)
- fix: keep recipe references on checked shopping list items @SulimanAbdulrazzaq (#8509)
- fix: prevent stale AI provider fetch from clobbering the edit form @xdaxer (#8452)
- fix: use correct i18n key for PermissionDenied message @deeumiya-huang (#8597)
- fix: show the Chowdown file structure in the migration example @mrhard9090 (#8566)
- fix: restore exception details in migration reports @lotusk (#8585)
- fix: rename "OpenAI" strings to generic in frontend @p0lycarpio (#8618)
- fix: separate Markdown paragraphs in recipe text @mrhard9090 (#8626)
- fix: stop the release check from hanging when GitHub is unreachable @derekdiliu (#8634)
- fix: Allow video assets @michael-genson (#8685)
- fix: apply household visibility preference to recipes imported from zip @Luna-81 (#8557)
- fix: show the query filter on meal plan rule cards @derekdiliu (#8531)
- fix: keep a step section open while its title is being edited @henry1113nz (#8512)
- fix: instruct vision prompt to extract ingredients from instructions when list is missing (#6410) @data-pivot (#8542)
- fix: delete orphaned legacy cookbook/plan-rule join table rows @bferd (#8350)
- fix: remove aggregate recipe last made data @zhangli091011 (#7907)
- fix: preserve configured proxy trust through startup @kquinsland01 (#8540)
- fix: prevent orphan quantities and premature line breaks in ingredient list @GerbenJavado (#8479)
- fix: stop startup when configured secret files are invalid @kquinsland01 (#8541)
- fix: test audio-only AI providers with a transcription request @lotusk (#8587)
- fix: allow more than ten recipes with the same name @YibingZhang325 (#8505)
- fix: skip unparseable nutrition values during unit conversion @YibingZhang325 (#8378)
- fix: don't treat unnamed measurement as ingredient substitution @bferd (#8502)
- fix: evaluate LDAP_ADMIN_FILTER as the query account, not the logging-in user @Saadanjum0 (#8678)
- fix: use trigram indexes for fuzzy recipe search on Postgres @zf6fm64s8j-bit (#8673)
- fix: return redirects from permission route middlewares @hippi345 (#8677)
- fix: accept OpenAI-compatible responses with unknown service_tier (Groq) @mrhard9090 (#8565)
- fix: unwrap schema.org Text nodes in clean_ingredients @thunter009 (#8683)
- fix: let Renovate refresh the python base digest, and refresh it now @Gerrrt (#8689)

## 🧰 Maintenance

<details>
<summary>30 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#8546)
- chore(l10n): New Crowdin updates @hay-kot (#8553)
- chore(l10n): New Crowdin updates @hay-kot (#8559)
- chore(l10n): New Crowdin updates @hay-kot (#8562)
- chore(l10n): New Crowdin updates @hay-kot (#8574)
- chore(l10n): New Crowdin updates @hay-kot (#8586)
- chore(l10n): New Crowdin updates @hay-kot (#8599)
- chore(l10n): New Crowdin updates @hay-kot (#8601)
- chore(l10n): New Crowdin updates @hay-kot (#8607)
- chore(l10n): New Crowdin updates @hay-kot (#8612)
- chore(l10n): New Crowdin updates @hay-kot (#8621)
- chore(l10n): New Crowdin updates @hay-kot (#8624)
- chore(l10n): New Crowdin updates @hay-kot (#8627)
- chore(l10n): New Crowdin updates @hay-kot (#8641)
- chore(l10n): New Crowdin updates @hay-kot (#8650)
- chore(l10n): New Crowdin updates @hay-kot (#8655)
- chore(l10n): New Crowdin updates @hay-kot (#8656)
- chore(l10n): New Crowdin updates @hay-kot (#8668)
- chore(l10n): New Crowdin updates @hay-kot (#8674)
- chore(l10n): New Crowdin updates @hay-kot (#8691)
- chore(l10n): New Crowdin updates @hay-kot (#8694)
- chore(l10n): New Crowdin updates @hay-kot (#8702)
- chore(l10n): New Crowdin updates @hay-kot (#8708)
- chore(l10n): New Crowdin updates @hay-kot (#8718)
- chore(l10n): New Crowdin updates @hay-kot (#8720)
- chore(l10n): New Crowdin updates @hay-kot (#8727)
- chore(l10n): New Crowdin updates @hay-kot (#8732)
- chore(l10n): New Crowdin updates @hay-kot (#8737)
- chore(l10n): New Crowdin updates @hay-kot (#8750)
- chore(l10n): New Crowdin updates @hay-kot (#8755)
</details>

## 📚 Documentation

- docs: remove obsolete OIDC_SIGNING_ALGORITHM setting @MahishaKannan (#8686)

## ⬆️ Dependency updates

<details>
<summary>58 changes</summary>

- fix(deps): update dependency openai to v3.17.0 @[renovate[bot]](https://github.com/apps/renovate) (#8563)
- fix(deps): update dependency pillow-heif to v1.8.0 @[renovate[bot]](https://github.com/apps/renovate) (#8573)
- chore(deps): update dependency zensical to v0.0.64 @[renovate[bot]](https://github.com/apps/renovate) (#8575)
- fix(deps): update dependency python-slugify to v9.1.1 @[renovate[bot]](https://github.com/apps/renovate) (#8576)
- fix(deps): update dependency ingredient-parser-nlp to v2.8.0 @[renovate[bot]](https://github.com/apps/renovate) (#8580)
- fix(deps): update dependency openai to v3.18.0 @[renovate[bot]](https://github.com/apps/renovate) (#8581)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8584)
- fix(deps): update dependency openai to v3.19.0 @[renovate[bot]](https://github.com/apps/renovate) (#8583)
- chore(deps): update dependency pylint to v4.0.9 @[renovate[bot]](https://github.com/apps/renovate) (#8591)
- chore(deps): update dependency httpx2 to v2.13.1 @[renovate[bot]](https://github.com/apps/renovate) (#8590)
- fix(deps): update dependency openai to v3.19.2 @[renovate[bot]](https://github.com/apps/renovate) (#8595)
- fix(deps): update dependency pyjwt to v2.15.0 @[renovate[bot]](https://github.com/apps/renovate) (#8596)
- chore(deps): update dependency zensical to v0.0.65 @[renovate[bot]](https://github.com/apps/renovate) (#8602)
- chore(deps): update dependency ruff to v0.16.9 @[renovate[bot]](https://github.com/apps/renovate) (#8606)
- fix(deps): update dependency uvicorn to v0.54.0 @[renovate[bot]](https://github.com/apps/renovate) (#8613)
- fix(deps): update dependency apprise to v2 @[renovate[bot]](https://github.com/apps/renovate) (#8619)
- chore(deps): update dependency coverage to v7.16.2 @[renovate[bot]](https://github.com/apps/renovate) (#8622)
- fix(deps): update dependency python-slugify to v9.1.2 @[renovate[bot]](https://github.com/apps/renovate) (#8625)
- chore(deps): update dependency zensical to v0.0.66 @[renovate[bot]](https://github.com/apps/renovate) (#8629)
- fix(deps): update dependency openai to v3.20.0 @[renovate[bot]](https://github.com/apps/renovate) (#8630)
- fix(deps): update dependency pyjwt to v2.15.1 @[renovate[bot]](https://github.com/apps/renovate) (#8632)
- chore(deps): update dependency pylint to v4.0.10 @[renovate[bot]](https://github.com/apps/renovate) (#8638)
- fix(deps): update dependency openai to v3.22.0 @[renovate[bot]](https://github.com/apps/renovate) (#8640)
- fix(deps): update dependency fastapi to v0.142.0 @[renovate[bot]](https://github.com/apps/renovate) (#8639)
- fix(deps): update dependency fastapi to v0.142.1 @[renovate[bot]](https://github.com/apps/renovate) (#8642)
- chore(deps): update dependency pylint to v4.1.1 @[renovate[bot]](https://github.com/apps/renovate) (#8643)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8645)
- fix(deps): update dependency openai to v3.22.1 @[renovate[bot]](https://github.com/apps/renovate) (#8644)
- chore(deps): update dependency zensical to v0.0.67 @[renovate[bot]](https://github.com/apps/renovate) (#8646)
- fix(deps): update dependency fastapi to v0.142.2 @[renovate[bot]](https://github.com/apps/renovate) (#8647)
- fix(deps): update dependency python-dotenv to v1.2.4 @[renovate[bot]](https://github.com/apps/renovate) (#8654)
- chore(deps): update dependency ruff to v0.16.10 @[renovate[bot]](https://github.com/apps/renovate) (#8657)
- chore(deps): update dependency mypy to v2.4.0 @[renovate[bot]](https://github.com/apps/renovate) (#8658)
- fix(deps): update dependency openai to v3.23.0 @[renovate[bot]](https://github.com/apps/renovate) (#8659)
- fix(deps): update dependency openai to v3.24.0 @[renovate[bot]](https://github.com/apps/renovate) (#8665)
- chore(deps): update dependency pylint to v4.1.2 @[renovate[bot]](https://github.com/apps/renovate) (#8669)
- fix(deps): update dependency tzdata to v2026.5 @[renovate[bot]](https://github.com/apps/renovate) (#8671)
- fix(deps): update dependency apprise to v2.0.1 @[renovate[bot]](https://github.com/apps/renovate) (#8676)
- chore(deps): update dependency zensical to v0.0.68 @[renovate[bot]](https://github.com/apps/renovate) (#8688)
- chore(deps): update dependency types-requests to v2.33.0.20261006 @[renovate[bot]](https://github.com/apps/renovate) (#8693)
- chore(deps): update node.js to 3d27e5c @[renovate[bot]](https://github.com/apps/renovate) (#8695)
- fix(deps): update dependency openai to v3.25.0 @[renovate[bot]](https://github.com/apps/renovate) (#8696)
- fix(deps): update dependency python-slugify to v9.1.3 @[renovate[bot]](https://github.com/apps/renovate) (#8698)
- fix(deps): update dependency openai to v3.26.0 @[renovate[bot]](https://github.com/apps/renovate) (#8699)
- fix(deps): update dependency orjson to v3.13.0 @[renovate[bot]](https://github.com/apps/renovate) (#8704)
- fix(deps): update dependency fastapi to v0.142.3 @[renovate[bot]](https://github.com/apps/renovate) (#8703)
- fix(deps): update dependency fastapi to v0.142.4 @[renovate[bot]](https://github.com/apps/renovate) (#8707)
- fix(deps): update dependency openai to v3.26.1 @[renovate[bot]](https://github.com/apps/renovate) (#8710)
- fix(deps): update dependency fastapi to v0.143.0 @[renovate[bot]](https://github.com/apps/renovate) (#8711)
- chore(deps): update dependency zensical to v0.0.69 @[renovate[bot]](https://github.com/apps/renovate) (#8716)
- fix(deps): update dependency pydantic to v2.14.0 @[renovate[bot]](https://github.com/apps/renovate) (#8717)
- fix(deps): update dependency openai to v3.27.0 @[renovate[bot]](https://github.com/apps/renovate) (#8723)
- chore(deps): update dependency ruff to v0.17.0 - autoclosed @[renovate[bot]](https://github.com/apps/renovate) (#8726)
- fix(deps): update dependency openai to v3.28.0 @[renovate[bot]](https://github.com/apps/renovate) (#8728)
- chore(deps): update dependency pylint to v4.1.3 @[renovate[bot]](https://github.com/apps/renovate) (#8742)
- fix(deps): update dependency pillow-heif to v1.8.1 @[renovate[bot]](https://github.com/apps/renovate) (#8745)
- fix(deps): update dependency openai to v3.29.0 @[renovate[bot]](https://github.com/apps/renovate) (#8746)
- fix(deps): update dependency pydantic to v2.14.1 @[renovate[bot]](https://github.com/apps/renovate) (#8751)
</details>

## 🙏 New Contributors

* @kquinsland01 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8538
* @PulfordJ made their first contribution in https://github.com/mealie-recipes/mealie/pull/8275
* @audiophonicz made their first contribution in https://github.com/mealie-recipes/mealie/pull/7785
* @SulimanAbdulrazzaq made their first contribution in https://github.com/mealie-recipes/mealie/pull/8509
* @xdaxer made their first contribution in https://github.com/mealie-recipes/mealie/pull/8452
* @mrhard9090 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8566
* @nightvisi0n made their first contribution in https://github.com/mealie-recipes/mealie/pull/8701
* @data-pivot made their first contribution in https://github.com/mealie-recipes/mealie/pull/8542
* @danepowell made their first contribution in https://github.com/mealie-recipes/mealie/pull/8183
* @zhangli091011 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7907
* @jspeyside made their first contribution in https://github.com/mealie-recipes/mealie/pull/8078
* @thunter009 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8683
* @Saadanjum0 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8678
* @zf6fm64s8j-bit made their first contribution in https://github.com/mealie-recipes/mealie/pull/8673
* @hippi345 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8677
* @MahishaKannan made their first contribution in https://github.com/mealie-recipes/mealie/pull/8686
* @Gerrrt made their first contribution in https://github.com/mealie-recipes/mealie/pull/8689
* @anandghegde made their first contribution in https://github.com/mealie-recipes/mealie/pull/8461

# 🍴🍴🍴🍴🍴🍴

### v3.28.0 - 2026-09-24
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.28.0

# 🍴🍴🍴🍴🍴🍴

With the popularity of agentic AI, pull requests are popping and the contributors list keeps growing! Lots of exciting features and bug fixes in this release, and it's only been a week since the last one. Thanks to all our contributors, new and old!

## 🎉 Highlights

- The food seed data has been overhauled. Foods now properly link to labels and are closely coupled (i.e. when you seed foods, you also get their labels). They've also been slimmed down dramatically (>2,000 down to about 500) and cleaned up (typos, nonsense foods, etc.). New instances should have a much better start. Languages which don't use plurals in recipe managers (e.g. Korean) will also not seed plural food data.

- You can now drag and drop images directly from websites into your recipe instructions. Previously you'd have to download them first, but now Mealie will handle all that for you.

- We've upgraded to Python 3.14. For all users, you should see some marginal improvements to backend performance. For embedded users (e.g. through Home Assistant): if you were having issues with auth (such as being logged out all the time) we now implement [CHIPS](https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies/Partitioned_cookies) which should help!

## ✨ New features

- feat: filter cookbooks by food label @Xyolyp (#8385)
- feat: shopping list condensed view @kylerk (#8402)
- feat: refactor, reduce, and repair food seed data @hay-kot (#8482)
- feat: support drag-and-drop images from web @michael-genson (#8493)
- feat: ignore plurals when they're not translated @michael-genson (#8516)
- feat: use partitioned cookies to support embedded auth @michael-genson (#8522)

## 🐛 Bug fixes

- fix: add explicitly selected on-hand ingredients to the shopping list @chiliec (#8441)
- fix: show nutrition values with units in editor @justadityaraj (#8209)
- fix: allow SMTP encryption without authentication @justadityaraj (#8210)
- fix: labels get-by-id returns 404 instead of 500 for missing id @bferd (#8227)
- fix: correct type mismatches in ShoppingListItem and RecipeDataAliasManagerDialog @deeumiya-huang (#8355)
- fix: discard alias edits when the alias manager dialog is cancelled @chiliec (#8383)
- fix: import recipe notes from Paprika archives @lotusk (#8384)
- fix: use relative redirects for SPA directory routes @lotusk (#8410)
- fix: clamp recipe finder missing item limits @YibingZhang325 (#8239)
- fix: default the recipe name when an AI import returns a blank one @adman234 (#8343)
- fix: reject whitespace-only recipe comments @chiliec (#8295)
- fix: Exporting using ZIP file results in empty fields @xiaofang2016 (#8083)
- fix: localize meal plan rule summaries and notifications @Frank-Ping (#8102)
- fix: restore household in recipe context menu @derekdiliu (#8446)
- fix: admin unable to edit recipes in other households (#7810) @bferd (#8018)
- fix: show registration API error messages @YibingZhang325 (#8103)
- fix: support FB share URLs with redirecting @xiaofang2016 (#8443)
- fix: report image upload failures instead of failing silently @henry1113nz (#8437)
- fix: set original_text for nlp and brute parsed ingredients @chiliec (#8458)
- fix: clarify migrations are for other applications, not Mealie upgrades @henry1113nz (#8289)
- fix: allow non-ASCII characters in SMTP credentials @lotusk (#8397)
- fix: align ingredient checkbox and text to top baseline @GerbenJavado (#8457)

## 🧰 Maintenance

<details>
<summary>12 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#8440)
- chore(l10n): New Crowdin updates @hay-kot (#8449)
- chore(l10n): New Crowdin updates @hay-kot (#8456)
- chore(l10n): New Crowdin updates @hay-kot (#8462)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8467)
- chore: migrate documentation from MkDocs to Zensical @hay-kot (#7716)
- chore(l10n): New Crowdin updates @hay-kot (#8476)
- chore: speed up the backend test suite @hay-kot (#8477)
- chore: speed up the PR CI image build and job setup @hay-kot (#8478)
- chore(l10n): New Crowdin updates @hay-kot (#8492)
- chore(l10n): New Crowdin updates @hay-kot (#8523)
- chore(l10n): New Crowdin updates @hay-kot (#8533)
</details>

## 📚 Documentation

- docs: remove Netlify deployment @hay-kot (#8471)

## 🔨 Internal development

- dev: Remove sponsor option from feature request discussion template. @michael-genson (#8474)
- dev: run tests in parallel with pytest-xdist @bestxmg (#8473)
- dev: upgrade to Python 3.14 @michael-genson (#8521)
- dev: fix household mismatch in test @michael-genson (#8526)

## ⬆️ Dependency updates

<details>
<summary>21 changes</summary>

- fix(deps): update dependency tzdata to v2026.4 @[renovate[bot]](https://github.com/apps/renovate) (#8438)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8321)
- chore(deps): update dependency coverage to v7.16.1 @[renovate[bot]](https://github.com/apps/renovate) (#8453)
- fix(deps): update dependency uvicorn to v0.53.0 @[renovate[bot]](https://github.com/apps/renovate) (#8459)
- chore(deps): update dependency httpx2 to v2.13.0 @[renovate[bot]](https://github.com/apps/renovate) (#8463)
- fix(deps): update dependency sqlalchemy to v2.0.53 @[renovate[bot]](https://github.com/apps/renovate) (#8465)
- fix(deps): update dependency openai to v3.14.0 @[renovate[bot]](https://github.com/apps/renovate) (#8466)
- chore(deps): update dependency zensical to v0.0.62 @[renovate[bot]](https://github.com/apps/renovate) (#8475)
- fix(deps): update dependency sqlalchemy to v2.0.54 @[renovate[bot]](https://github.com/apps/renovate) (#8480)
- fix(deps): update dependency openai to v3.14.1 @[renovate[bot]](https://github.com/apps/renovate) (#8484)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8485)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8486)
- fix(deps): update dependency python-ldap to v3.4.8 @[renovate[bot]](https://github.com/apps/renovate) (#8495)
- chore(deps): update dependency ruff to v0.16.8 @[renovate[bot]](https://github.com/apps/renovate) (#8501)
- fix(deps): update dependency openai to v3.15.0 @[renovate[bot]](https://github.com/apps/renovate) (#8508)
- fix(deps): update dependency openai to v3.16.0 @[renovate[bot]](https://github.com/apps/renovate) (#8518)
- fix(deps): update dependency openai to v3.16.1 @[renovate[bot]](https://github.com/apps/renovate) (#8520)
- fix(deps): update dependency python-slugify to v9.1.0 @[renovate[bot]](https://github.com/apps/renovate) (#8525)
- fix(deps): update dependency openai to v3.16.2 @[renovate[bot]](https://github.com/apps/renovate) (#8524)
- chore(deps): update dependency zensical to v0.0.63 @[renovate[bot]](https://github.com/apps/renovate) (#8534)
- chore(deps): update node.js to 64af381 @[renovate[bot]](https://github.com/apps/renovate) (#8535)
</details>

## 🙏 New Contributors

* @xiaofang2016 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8083
* @Frank-Ping made their first contribution in https://github.com/mealie-recipes/mealie/pull/8102
* @kylerk made their first contribution in https://github.com/mealie-recipes/mealie/pull/8402
* @GerbenJavado made their first contribution in https://github.com/mealie-recipes/mealie/pull/8457

# 🍴🍴🍴🍴🍴🍴

### v3.27.0 - 2026-09-17
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.27.0

# 🍴🍴🍴🍴🍴🍴

This release contains a few critical bug fixes for the previous version, as well as new connectivity testing for AI providers for non-admins.

## ✨ New features

- feat: add connectivity test for AI providers @elliot-ultra (#8123)

## 🐛 Bug fixes

- fix: forward attributes to recipe info card image @nzyz995 (#8399)
- fix: avoid useAsyncData in recipe timeline scroll handler @nzyz995 (#8400)
- fix: prevent recipe card tags from overlapping title @vmiwa (#8416)
- fix: respect household recipeDisableComments preference on recipe page @Luna-81 (#8424)
- fix: cURL fails when IPv6 isn't supported @michael-genson (#8425)
- fix: fall back to servings for recipe yield display @Tsuji-Hub (#7881)
- fix: prevent duplicate iOS camera photos from overwriting recipe step assets @RisonG (#8111)
- fix: make TypeScript generation deterministic @justadityaraj (#8356)
- fix: replace "mealplan" with "meal plan" @michael-genson (#8427)
- fix: keep instruction section and step headings when importing @Rouzax (#8331)
- fix: keep caller-supplied id when creating a model via auto_init @chiliec (#8432)

## 🧰 Maintenance

<details>
<summary>6 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#8406)
- chore(l10n): New Crowdin updates @hay-kot (#8412)
- chore(l10n): New Crowdin updates @hay-kot (#8413)
- chore(l10n): New Crowdin updates @hay-kot (#8420)
- chore(l10n): New Crowdin updates @hay-kot (#8428)
- chore(l10n): New Crowdin updates @hay-kot (#8435)
</details>

## ⬆️ Dependency updates

<details>
<summary>9 changes</summary>

- chore(deps): update dependency types-pyyaml to v6.0.12.20260906 @[renovate[bot]](https://github.com/apps/renovate) (#8364)
- fix(deps): update dependency openai to v3.11.0 @[renovate[bot]](https://github.com/apps/renovate) (#8407)
- chore(deps): update node.js to 6dac556 @[renovate[bot]](https://github.com/apps/renovate) (#8408)
- fix(deps): update dependency psycopg2-binary to v2.9.13 @[renovate[bot]](https://github.com/apps/renovate) (#8409)
- fix(deps): update dependency openai to v3.13.0 @[renovate[bot]](https://github.com/apps/renovate) (#8419)
- chore(deps): update dependency ruff to v0.16.7 - autoclosed @[renovate[bot]](https://github.com/apps/renovate) (#8418)
- fix(deps): update dependency pint to v0.26.1 @[renovate[bot]](https://github.com/apps/renovate) (#8421)
- fix(deps): update dependency pyjwt to v2.14.0 @[renovate[bot]](https://github.com/apps/renovate) (#8426)
- fix(deps): update dependency alembic to v1.20.0 @[renovate[bot]](https://github.com/apps/renovate) (#8433)
</details>

## 🙏 New Contributors

* @vmiwa made their first contribution in https://github.com/mealie-recipes/mealie/pull/8416
* @Tsuji-Hub made their first contribution in https://github.com/mealie-recipes/mealie/pull/7881
* @RisonG made their first contribution in https://github.com/mealie-recipes/mealie/pull/8111
* @Rouzax made their first contribution in https://github.com/mealie-recipes/mealie/pull/8331

# 🍴🍴🍴🍴🍴🍴

### v3.26.0 - 2026-09-14
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.26.0

# 🍴🍴🍴🍴🍴🍴

Welcome to the latest release of Mealie! We have tons of new features packed into this one, as well as a large collection of bug fixes. Check them out below 👇 

### 🚨 BREAKING CHANGE

Mealie now checks where its own outgoing requests are going. Anything the server fetches on your behalf, such as importing a recipe from a URL, downloading a recipe image, sending a webhook, or running a recipe action, is only allowed to reach addresses on the public internet.

Webhooks and recipe actions were not checked before, and the checks on recipe imports were narrower than they are now. If any of these pointed at something on your own network, they will stop working after this update.

If you need a target on your own network to keep working, allow it explicitly with `HTTP_ALLOW_LIST`, which accepts hostnames or CIDRs. To keep a Tailscale host reachable, for example:
```
HTTP_ALLOW_LIST=100.64.0.0/10
```

For more information, [check out the docs](https://docs.mealie.io/documentation/getting-started/installation/backend-config/#security) and the in-app announcement.

## 🎉 Highlights

You can now add substitutions to your ingredients. We support two kinds of substitutions:
#### Recipe-specific substitutions:
<img width="486" height="182" alt="image" src="https://github.com/user-attachments/assets/dd005f62-3dc3-42c3-87ba-0250e6ca39cd" />
<img width="971" height="246" alt="image" src="https://github.com/user-attachments/assets/0fdefb2b-a91e-42c0-a293-742518446a96" />


#### Common substitutions (not tied to specific recipe, edited on the data management page):
<img width="449" height="148" alt="image" src="https://github.com/user-attachments/assets/0da29c8e-7808-443f-b27e-a6e4cd1fb951" />
<img width="545" height="385" alt="image" src="https://github.com/user-attachments/assets/59b66069-e361-404d-ae44-0f63b94a1b99" />

Substitutions are (optionally) considered in the recipe finder, too!
<img width="438" height="335" alt="image" src="https://github.com/user-attachments/assets/470557f0-5dd8-4546-a624-c8f63204de2b" />

---

You can now link recipe notes to individual steps:
<img width="990" height="229" alt="image" src="https://github.com/user-attachments/assets/b26e51ad-b696-4a2e-94d6-b66b8d31952c" />
<img width="1389" height="587" alt="image" src="https://github.com/user-attachments/assets/2dc5087f-8890-4109-bcd8-661cda888ff8" />


## 🚨 Breaking changes

- fix: harden server-initiated HTTP against SSRF and DNS rebinding @hay-kot (#7914)

## ✨ New features

- feat: use OIDC avatars @doenke (#7624)
- feat: Bottom sheets @miah120 (#7939)
- feat: ingredient substitutions @michael-genson (#8265)
- feat: adjust ingredient spacing @michael-genson (#8318)
- feat: pluralize substitutions if main ingredient is pluralized @michael-genson (#8317)
- feat: filter meal plan rules by food label @Xyolyp (#8126)
- feat: add recipe note linking to recipe instructions @jallier (#7591)
- feat: Show calendar hint when adding to meal plan @miah120 (#8274)

## 🐛 Bug fixes

- fix: shopping list entry fixes @michael-genson (#8280)
- fix: QueryFilter improvements @p0lycarpio (#8281)
- fix: cascade group deletion to households and recipes @derekdiliu (#8283)
- fix: correct MultiPurposeLabel.foods/shopping_list_items relationship cardinality @bferd (#8226)
- fix: update bulk add dialog translations on locale change @feilongcheng (#8097)
- fix: prevent OpenAI ingredient parser from splitting plus quantities @roastedTomato (#8138)
- fix: harden server-initiated HTTP against SSRF and DNS rebinding @hay-kot (#7914)
- fix: harden public filtering @michael-genson (#8286)
- fix: show progress on ingredient parser review buttons @Xyolyp (#8172)
- fix: import Recipe Keeper categories and yields @henry1113nz (#8299)
- fix: Allow submenus to be accessed via keyboard and mobile @miah120 (#8300)
- fix: coerce null food/unit description to empty string @chiliec (#8309)
- fix: filter related fields with EXISTS instead of joins @derekdiliu (#8297)
- fix: substitution recipe ref handling @michael-genson (#8311)
- fix: inconsistent token usage @michael-genson (#8314)
- fix: fix missing images / keep recipes.image in sync with the images on disk @ImanuelBertrand (#8276)
- fix: ignore blank Paprika ingredient lines @justadityaraj (#8213)
- fix: ingredient note spacing with swap icon @michael-genson (#8315)
- fix: pin pnpm version for corepack @roastedTomato (#8322)
- fix: prevent random sort click-through @YibingZhang325 (#8325)
- fix: update recipe creation page translations on locale change @feilongcheng (#8273)
- fix: wrap long URLs in recipe card descriptions @feilongcheng (#8330)
- fix: auto_init merges model_config.exclude with default {"id"} instead of replacing it @blue-mtn-dog (#8336)
- fix: fix notifier UI form reactivity @michael-genson (#8341)
- fix: preserve recipe ingredient navigation state @roastedTomato (#8323)
- fix: apply a submitted API key when updating an AI provider @adman234 (#8344)
- fix: remove stacked variant on number inputs @p0lycarpio (#8359)
- fix: prevent creating shopping lists with empty names and disable submit button @Luna-81 (#8363)
- fix: aggregate to-many orderings instead of joining @derekdiliu (#8332)
- fix: don't default to the English-only parser in other languages @Xyolyp (#8173)
- fix: return a 422 instead of a 500 when a recipe PUT omits the name @henry1113nz (#8298)
- fix: rescue markdown-fenced responses when a provider ignores strict schema output @lcs-crr (#8133)
- fix: Show permission error ,when food creation fails @Luna-81 (#8370)
- fix: webhooks dont fire around midnight @michael-genson (#8379)
- fix: Add permission checks for Group & Household members, hide totalUsers card for non-managers @Luna-81 (#8348)

## 🧰 Maintenance

<details>
<summary>14 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#8287)
- chore(l10n): New Crowdin updates @hay-kot (#8304)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8305)
- chore(l10n): New Crowdin updates @hay-kot (#8307)
- chore(l10n): New Crowdin updates @hay-kot (#8316)
- chore(l10n): New Crowdin updates @hay-kot (#8328)
- chore(l10n): New Crowdin updates @hay-kot (#8335)
- chore(l10n): New Crowdin updates @hay-kot (#8340)
- chore(l10n): New Crowdin updates @hay-kot (#8347)
- chore(l10n): New Crowdin updates @hay-kot (#8371)
- chore(l10n): New Crowdin updates @hay-kot (#8374)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8380)
- chore(l10n): New Crowdin updates @hay-kot (#8381)
- chore(l10n): New Crowdin updates @hay-kot (#8386)
</details>

## 📚 Documentation

- docs: clarify secondary theme color usage @nzyz995 (#8310)

## 🔨 Internal development

- dev: add docker-in-docker to dev container @michael-genson (#8303)
- dev: publish more logs for OIDC E2E error @michael-genson (#8313)

## ⬆️ Dependency updates

<details>
<summary>14 changes</summary>

- fix(deps): update dependency authlib to v1.8.0 @[renovate[bot]](https://github.com/apps/renovate) (#8284)
- fix(deps): update dependency rapidfuzz to v3.14.6 @[renovate[bot]](https://github.com/apps/renovate) (#8288)
- fix(deps): update dependency apprise to v1.13.1 @[renovate[bot]](https://github.com/apps/renovate) (#8291)
- fix(deps): update dependency pillow-heif to v1.6.0 @[renovate[bot]](https://github.com/apps/renovate) (#8301)
- fix(deps): update dependency openai to v3.7.0 @[renovate[bot]](https://github.com/apps/renovate) (#8320)
- fix(deps): update dependency lxml to v6.1.3 @[renovate[bot]](https://github.com/apps/renovate) (#8333)
- chore(deps): update dependency ruff to v0.16.6 @[renovate[bot]](https://github.com/apps/renovate) (#8342)
- fix(deps): update dependency openai to v3.8.0 @[renovate[bot]](https://github.com/apps/renovate) (#8345)
- fix(deps): update dependency alembic to v1.19.2 @[renovate[bot]](https://github.com/apps/renovate) (#8351)
- chore(deps): update dependency types-requests to v2.33.0.20260906 @[renovate[bot]](https://github.com/apps/renovate) (#8365)
- fix(deps): update dependency pillow-heif to v1.7.0 @[renovate[bot]](https://github.com/apps/renovate) (#8366)
- fix(deps): update dependency openai to v3.9.0 @[renovate[bot]](https://github.com/apps/renovate) (#8390)
- fix(deps): update dependency python-slugify to v9 @[renovate[bot]](https://github.com/apps/renovate) (#8391)
- fix(deps): update dependency openai to v3.10.0 @[renovate[bot]](https://github.com/apps/renovate) (#8394)
</details>

## 🙏 New Contributors
* @doenke made their first contribution in https://github.com/mealie-recipes/mealie/pull/7624
* @roastedTomato made their first contribution in https://github.com/mealie-recipes/mealie/pull/8138
* @Xyolyp made their first contribution in https://github.com/mealie-recipes/mealie/pull/8172
* @svathsa21 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8296
* @blue-mtn-dog made their first contribution in https://github.com/mealie-recipes/mealie/pull/8336
* @adman234 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8344
* @jallier made their first contribution in https://github.com/mealie-recipes/mealie/pull/7591

# 🍴🍴🍴🍴🍴🍴

### v3.25.1 - 2026-09-04
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.25.1

# 🍴🍴🍴🍴🍴🍴

Patch release to fix auth issues when embedding Mealie in an iframe.

## 🐛 Bug fixes

- fix: translate recipe time units according to locale @deeumiya-huang (#8268)
- fix: remove unsupported partitioned cookie @michael-genson (#8278)

## 🧰 Maintenance

- chore(l10n): New Crowdin updates @hay-kot (#8270)

## ⬆️ Dependency updates

- chore(deps): update dependency coverage to v7.16.0 @[renovate[bot]](https://github.com/apps/renovate) (#8266)
- fix(deps): update dependency openai to v3.6.0 @[renovate[bot]](https://github.com/apps/renovate) (#8267)
- chore(deps): update dependency pylint to v4.0.8 @[renovate[bot]](https://github.com/apps/renovate) (#8279)

## 🙏 New Contributors

* @deeumiya-huang made their first contribution in https://github.com/mealie-recipes/mealie/pull/8268

# 🍴🍴🍴🍴🍴🍴

### v3.25.0 - 2026-09-02
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.25.0

# 🍴🍴🍴🍴🍴🍴

This release comes with an overhaul to Mealie's internal auth, making it more inline with what you generally expect, specifically with "Remember Me" and `TOKEN_TIME`.

- Tokens now refresh automatically before they expire. As long as you use the app before your token expires, it will automatically be refreshed with a new token. What this means for users is that you won't be logged-out mid-session, and you shouldn't have to log-in periodically unless you haven't used the app in some time (see `TOKEN_TIME` changes).
- Once you close your tab/browser/session, you will be logged-out. To stay logged-in between sessions, check "Remember Me" when logging in. Since this is the _opposite_ behavior of how logins worked before this change, "Remember Me" is checked by default to help ease the learning curve.
- `TOKEN_TIME` now defines how long a session will last before expiring. Many instances previously set this value arbitrarily high to prevent users from being logged-out. Now with auto-refresh this is unnecessary, and can be substantially lowered (we recommend turning this down to at most 168 hours, i.e. one week).

#### ⚠️⚠️⚠️ IMPORTANT BREAKING CHANGE FOR APP DEVELOPERS ⚠️⚠️⚠️
`GET /api/auth/refresh` has been removed, and is instead now a `POST` API.

## 🎉 Highlights

- Overhauled internal auth (see above)
- You can now delete unused organizers from the data management page
- You can now leverage a recipe's rating in meal plan rules, cookbooks, and the recipe finder
- Clicking on a recipe's image or asset will show the the fully expanded image
- The Meal Planner UI has been reworked to make it easier to use

## 🚨 Breaking changes

- feat: add token refresh, fix remember me, and fix Safari token expiration @michael-genson (#8200)

## ✨ New features

- feat: add token refresh, fix remember me, and fix Safari token expiration @michael-genson (#8200)
- feat: organizer improvements — recipeCount, merge endpoint, delete unused UI @bferd (#7829)
- feat: Shopping list focus polishes @miah120 (#7890)
- feat: add rating as a query filter field @dominikrein (#7966)
- feat: click-to-expand lightbox for recipe hero image and asset images @bferd (#7933)
- feat: improve registration UX by coloring Next button based on form validity @Luna-81 (#8233)
- feat: Improve recipe parsing ui @miah120 (#7984)
- feat: rank exact and prefix matches above substring matches in food search @dyllan500 (#7781)
- feat: Meal Planner UI Improvements @miah120 (#7946)
- feat: add autofocus to RecipeSelector input field @torbenvanassche (#8262)

## 🐛 Bug fixes

- fix: fallback to regular HTML if video download fails @michael-genson (#8203)
- fix: Improve keyboard navigation of search results @mbianucci (#7869)
- fix: allow deleting a user who both rated and favorited a recipe (#8121) @chiliec (#8131)
- fix: wrap timeline event subjects @YibingZhang325 (#8218)
- fix: Account for on hand items when adding a recipe to a shopping list @miah120 (#7912)
- fix: close long-lived token auth transaction @stieglma (#7897)
- fix: stamp timeline events at request time, not process start @alexander-wenzel-dev (#7896)
- fix: repoint shopping list items when merging a food or unit @henry1113nz (#8146)
- fix: parse day- and week-only ISO 8601 durations in recipe time cleaner @TowyTowy (#7895)
- fix: strip trailing footnote markers from parsed ingredient names @henry1113nz (#8145)
- fix: hide "No Label" heading when copying an unlabeled shopping list @brent20 (#7905)
- fix: Add bottom padding to prevent fab overlapping content @miah120 (#7940)
- fix: resize images before AI import to avoid provider size limits @chiliec (#8241)
- fix: Keep instruction sticky in ingredient linker @miah120 (#7925)
- fix: skip image request when a recipe has no image @henry1113nz (#8075)
- fix: preserve source language in AI recipe parsing @x0x0b (#8236)
- fix: refetch organizer data pages on visit to avoid stale data @lotusk (#8260)

## 🧰 Maintenance

<details>
<summary>14 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#8171)
- chore(l10n): New Crowdin updates @hay-kot (#8206)
- chore(l10n): New Crowdin updates @hay-kot (#8207)
- chore(l10n): New Crowdin updates @hay-kot (#8212)
- chore(l10n): New Crowdin updates @hay-kot (#8216)
- chore(l10n): New Crowdin updates @hay-kot (#8217)
- chore(l10n): New Crowdin updates @hay-kot (#8219)
- chore(l10n): New Crowdin updates @hay-kot (#8229)
- chore(l10n): New Crowdin updates @hay-kot (#8234)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8244)
- chore(l10n): New Crowdin updates @hay-kot (#8237)
- chore(l10n): New Crowdin updates @hay-kot (#8253)
- chore(l10n): New Crowdin updates @hay-kot (#8257)
- chore(l10n): New Crowdin updates @hay-kot (#8261)
</details>

## 📚 Documentation

- docs: Add advice when backup is successful but keeps user logged out @qlassalle (#7919)

## 🔨 Internal development

- dev: don't clobber devEngines.packageManager.version on release bump @lotusk (#8258)
- dev: fix mangled pnpm version @michael-genson (#8264)

## ⬆️ Dependency updates

<details>
<summary>10 changes</summary>

- fix(deps): update dependency openai to v3.3.1 @[renovate[bot]](https://github.com/apps/renovate) (#8201)
- fix(deps): update dependency yt-dlp to v2026.8.19 @[renovate[bot]](https://github.com/apps/renovate) (#8205)
- fix(deps): update dependency apprise to v1.13.0 @[renovate[bot]](https://github.com/apps/renovate) (#8208)
- chore(deps): update dependency ruff to v0.16.4 @[renovate[bot]](https://github.com/apps/renovate) (#8211)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8248)
- fix(deps): update dependency openai to v3.4.0 @[renovate[bot]](https://github.com/apps/renovate) (#8251)
- fix(deps): update dependency openai to v3.5.0 @[renovate[bot]](https://github.com/apps/renovate) (#8252)
- chore(deps): update dependency ruff to v0.16.5 @[renovate[bot]](https://github.com/apps/renovate) (#8255)
- chore(deps): update node.js to be23f54 @[renovate[bot]](https://github.com/apps/renovate) (#8256)
- fix(deps): update dependency pydantic to v2.13.5 @[renovate[bot]](https://github.com/apps/renovate) (#8263)
</details>

## 🙏 New Contributors

* @mbianucci made their first contribution in https://github.com/mealie-recipes/mealie/pull/7869
* @chiliec made their first contribution in https://github.com/mealie-recipes/mealie/pull/8131
* @YibingZhang325 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8218
* @stieglma made their first contribution in https://github.com/mealie-recipes/mealie/pull/7897
* @qlassalle made their first contribution in https://github.com/mealie-recipes/mealie/pull/7919
* @henry1113nz made their first contribution in https://github.com/mealie-recipes/mealie/pull/8146
* @dominikrein made their first contribution in https://github.com/mealie-recipes/mealie/pull/7966
* @brent20 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7905
* @dyllan500 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7781
* @x0x0b made their first contribution in https://github.com/mealie-recipes/mealie/pull/8236
* @torbenvanassche made their first contribution in https://github.com/mealie-recipes/mealie/pull/8262

# 🍴🍴🍴🍴🍴🍴

### v3.24.0 - 2026-08-24
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.24.0

# 🍴🍴🍴🍴🍴🍴

## 🎉 Highlights

- The meal planner features a much-improved recipe selector when editing entries directly:
<img width="1020" height="664" alt="Screenshot 2026-08-24 at 11 28 34 AM" src="https://github.com/user-attachments/assets/ac427920-2f8f-4eba-9ed2-41742d3eb876" />

- Several improvements have been made to lower idle RAM usage and speed up startup time.

## ✨ New features

- feat: improve meal planner editor @michael-genson (#8152)
- feat: remove share text @michael-genson (#8168)
- feat: Added support for disable services @Choromanski (#7434)
- feat: add optional linked ingredients to print view @BWagener (#7632)
- feat: lazy module loading and deferred pydantic build @michelezoncheddu (#7316)
- feat: allow user to specify cookiefile for yt-dlp @space192 (#7363)
- feat: add URL-backed cook mode for recipe pages @micsco (#7287)

## 🐛 Bug fixes

- fix: registration with seed data returns a 500 @justadityaraj (#8170)
- fix: return HTTP 200 for SPA fallback responses @roadhero (#7656)

## 🧰 Maintenance

<details>
<summary>7 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#8135)
- chore(l10n): New Crowdin updates @hay-kot (#8144)
- chore(l10n): New Crowdin updates @hay-kot (#8155)
- chore(l10n): New Crowdin updates @hay-kot (#8161)
- chore: remove unused translations and unused icons @michael-genson (#8169)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8185)
- chore: resolve warnings and update some older deps @michael-genson (#8193)
</details>

## 🔨 Internal development

- dev: switch to pnpm and update devcontainer @p0lycarpio (#7663)
- dev: renamed and moved github copilot-specific repository context to AGENTS.md, which is harness-agnostic @lcs-crr (#8134)
- dev: relax pnpm pin @michael-genson (#8189)

## ⬆️ Dependency updates

<details>
<summary>19 changes</summary>

- chore(deps): update dependency ruff to v0.16.3 @[renovate[bot]](https://github.com/apps/renovate) (#8136)
- fix(deps): update dependency uvicorn to v0.52.3 @[renovate[bot]](https://github.com/apps/renovate) (#8137)
- fix(deps): update dependency orjson to v3.12.0 @[renovate[bot]](https://github.com/apps/renovate) (#8153)
- fix(deps): update dependency openai to v3.1.0 @[renovate[bot]](https://github.com/apps/renovate) (#8157)
- chore(deps): update dependency types-pyyaml to v6.0.12.20260815 @[renovate[bot]](https://github.com/apps/renovate) (#8158)
- chore(deps): update dependency mypy to v2.3.1 @[renovate[bot]](https://github.com/apps/renovate) (#8159)
- chore(deps): update dependency dompurify to v3.4.11 [security] @[renovate[bot]](https://github.com/apps/renovate) (#8164)
- chore(deps): update dependency dompurify to v3.4.13 [security] @[renovate[bot]](https://github.com/apps/renovate) (#8167)
- chore(deps): update dependency axios to v1.18.0 [security] @[renovate[bot]](https://github.com/apps/renovate) (#8166)
- chore(deps): update dependency nuxt to v4.5.1 [security] @[renovate[bot]](https://github.com/apps/renovate) (#8165)
- fix(deps): update dependency python-dotenv to v1.2.3 @[renovate[bot]](https://github.com/apps/renovate) (#8174)
- fix(deps): update dependency openai to v3.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#8182)
- chore(deps): update dependency httpx2 to v2.11.0 @[renovate[bot]](https://github.com/apps/renovate) (#8186)
- chore(deps): update dependency httpx2 to v2.12.0 @[renovate[bot]](https://github.com/apps/renovate) (#8187)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8191)
- fix(deps): update dependency openai to v3.3.0 @[renovate[bot]](https://github.com/apps/renovate) (#8190)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8192)
- fix(deps): update dependency lxml to v6.1.2 @[renovate[bot]](https://github.com/apps/renovate) (#8195)
- fix(deps): update dependency uvicorn to v0.52.4 @[renovate[bot]](https://github.com/apps/renovate) (#8196)
</details>

## 🙏 New Contributors

* @lcs-crr made their first contribution in https://github.com/mealie-recipes/mealie/pull/8134
* @BWagener made their first contribution in https://github.com/mealie-recipes/mealie/pull/7632
* @justadityaraj made their first contribution in https://github.com/mealie-recipes/mealie/pull/8170
* @space192 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7363
* @micsco made their first contribution in https://github.com/mealie-recipes/mealie/pull/7287
* @roadhero made their first contribution in https://github.com/mealie-recipes/mealie/pull/7656

# 🍴🍴🍴🍴🍴🍴

### v3.23.1 - 2026-08-18
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.23.1

# 🍴🍴🍴🍴🍴🍴

Quick fix to a few hints on the new AI page.

## 🐛 Bug fixes

- fix: update outdated hints/docs @michael-genson (#8130)

# 🍴🍴🍴🍴🍴🍴

### v3.23.0 - 2026-08-18
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.23.0

# 🍴🍴🍴🍴🍴🍴

## 🎉 Highlights

### Simplified AI Imports

Importing recipes with AI has been vastly improved. Rather than several disparate import pages, you now import recipes with AI via the universal "Import with AI" page:
<img width="943" height="627" alt="image" src="https://github.com/user-attachments/assets/e31de7c0-1911-4243-91a0-2ec5100a9eb1" />

From here you can also choose several options previously only featured on a handful of pages:
<img width="339" height="219" alt="image" src="https://github.com/user-attachments/assets/e3174eac-0662-4344-b714-9caf1444cac6" />

The internals of how your providers are called has been rewritten as well to break up import tasks into separate calls to your provider, shrinking context windows and producing more consistent results.

### Native OIDC endpoints

We now have native OIDC endpoints for OIDC services which only work via passkey (or otherwise don't rely on the browser session), such as Pocket ID and authentik. These should now work for you out of the box (see: https://github.com/mealie-recipes/mealie/pull/7804).

## ✨ New features

- feat: add re-roll button to meal planner entries @smashngrabb (#7348)
- feat: add native OIDC endpoints for mobile/desktop clients @DmitriiSer (#7804)
- feat: Unified AI recipe page @michael-genson (#8043)
- feat: skip expiring share link for fully-public groups/households @bferd (#7941)
- feat: Update ingredient parsing text @michael-genson (#8066)
- feat: Refine AI import page @michael-genson (#8067)
- feat: Jump from toast @miah120 (#7986)

## 🐛 Bug fixes

- fix: handle HowToSection missing itemListElement in clean_instructions @ishirbhan (#7616)
- fix: typo in en-US food seed data @sevmonster (#7750)
- fix: recipe image lost after using "Get" (fetch by URL) then saving @bferd (#8021)
- fix: revalidate stale group/household preferences cache and settings forms @bferd (#8022)
- fix: fix public check for recipe sharing @michael-genson (#8055)
- fix: improve IntegrityError message for unique constraint violations @nzyz995 (#8050)
- fix: Allow psycopg2-binary to be optional again @michael-genson (#8065)
- fix: prevent recipe tags from hiding card actions @feilongcheng (#8028)
- fix: keep the whole image visible after rotating it in the image cropper @derekdiliu (#8016)
- fix: prevent registration with empty group name @Luna-81 (#8105)
- fix: reset ingredient parser dialog state when reopening @derekdiliu (#8106)
- fix: cascade delete a user's meal plans and shopping lists @lotusk (#8120)
- fix: prevent meal planner recipe card menu from being clipped in narrow columns @elliot-ultra (#8117)
- fix: await validation before creating admin user @ARYA8532 (#8118)

## 🧰 Maintenance

<details>
<summary>28 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7970)
- chore(l10n): New Crowdin updates @hay-kot (#7978)
- chore(l10n): New Crowdin updates @hay-kot (#7982)
- chore(l10n): New Crowdin updates @hay-kot (#7987)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7993)
- chore(l10n): New Crowdin updates @hay-kot (#7995)
- chore(l10n): New Crowdin updates @hay-kot (#8002)
- chore(l10n): New Crowdin updates @hay-kot (#8009)
- chore(l10n): New Crowdin updates @hay-kot (#8015)
- chore(l10n): New Crowdin updates @hay-kot (#8025)
- chore(l10n): New Crowdin updates @hay-kot (#8029)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8037)
- chore(l10n): New Crowdin updates @hay-kot (#8039)
- chore(l10n): New Crowdin updates @hay-kot (#8048)
- chore(l10n): New Crowdin updates @hay-kot (#8056)
- chore(l10n): New Crowdin updates @hay-kot (#8061)
- chore(l10n): New Crowdin updates @hay-kot (#8069)
- chore(l10n): New Crowdin updates @hay-kot (#8073)
- chore(l10n): New Crowdin updates @hay-kot (#8077)
- chore(l10n): New Crowdin updates @hay-kot (#8079)
- chore(l10n): New Crowdin updates @hay-kot (#8086)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#8101)
- chore(l10n): New Crowdin updates @hay-kot (#8104)
- chore(l10n): New Crowdin updates @hay-kot (#8107)
- chore: treat all warnings as errors in pytest unless explicitly ignored. @bestxmg (#8094)
- chore: fix frontend lint @michael-genson (#8112)
- chore(l10n): New Crowdin updates @hay-kot (#8122)
- chore(l10n): New Crowdin updates @hay-kot (#8128)
</details>

## 🔨 Internal development

- dev: bump dev image to trixie @michael-genson (#7968)
- dev: fix all the warning in pytest @bestxmg (#8033)
- dev: bind-mount dev postgres data to dev/data/postgres @lotusk (#8046)
- dev: Shopping list unit test @miah120 (#7969)

## ⬆️ Dependency updates

<details>
<summary>42 changes</summary>

- fix(deps): update dependency openai to v2.48.0 @[renovate[bot]](https://github.com/apps/renovate) (#7972)
- chore(deps): update dependency types-pyyaml to v6.0.12.20260724 @[renovate[bot]](https://github.com/apps/renovate) (#7975)
- fix(deps): update dependency fastapi to v0.140.0 @[renovate[bot]](https://github.com/apps/renovate) (#7981)
- chore(deps): update dependency ruff to v0.16.0 @michael-genson (#7983)
- fix(deps): update dependency fastapi to v0.140.7 @[renovate[bot]](https://github.com/apps/renovate) (#7989)
- fix(deps): update dependency openai to v2.49.0 @[renovate[bot]](https://github.com/apps/renovate) (#7992)
- fix(deps): update dependency fastapi to v0.140.8 @[renovate[bot]](https://github.com/apps/renovate) (#7996)
- fix(deps): update dependency fastapi to v0.140.9 @[renovate[bot]](https://github.com/apps/renovate) (#7997)
- fix(deps): update dependency fastapi to v0.140.13 @[renovate[bot]](https://github.com/apps/renovate) (#7998)
- fix(deps): update dependency openai to v2.50.0 @[renovate[bot]](https://github.com/apps/renovate) (#7999)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8000)
- fix(deps): update dependency fastapi to v0.141.0 @[renovate[bot]](https://github.com/apps/renovate) (#8004)
- fix(deps): update dependency uvicorn to v0.52.0 @[renovate[bot]](https://github.com/apps/renovate) (#8005)
- fix(deps): update dependency fastapi to v0.141.1 @[renovate[bot]](https://github.com/apps/renovate) (#8006)
- chore(deps): update dependency ruff to v0.16.1 @[renovate[bot]](https://github.com/apps/renovate) (#7971)
- fix(deps): update dependency openai to v2.51.0 @[renovate[bot]](https://github.com/apps/renovate) (#8008)
- fix(deps): update dependency openai to v2.52.0 @[renovate[bot]](https://github.com/apps/renovate) (#8017)
- fix(deps): update dependency uvicorn to v0.52.1 @[renovate[bot]](https://github.com/apps/renovate) (#8023)
- chore(deps): update dependency coverage to v7.15.3 @[renovate[bot]](https://github.com/apps/renovate) (#8031)
- chore(deps): update dependency dompurify to v3.4.13 [security] @[renovate[bot]](https://github.com/apps/renovate) (#8032)
- fix(deps): update dependency openai to v2.52.1 @[renovate[bot]](https://github.com/apps/renovate) (#8035)
- fix(deps): update dependency openai to v2.53.0 @[renovate[bot]](https://github.com/apps/renovate) (#8036)
- chore(deps): update dependency httpx2 to v2.9.1 @[renovate[bot]](https://github.com/apps/renovate) (#8038)
- fix(deps): update dependency alembic to v1.19.0 @[renovate[bot]](https://github.com/apps/renovate) (#8041)
- chore(deps): update node.js to 934240a @[renovate[bot]](https://github.com/apps/renovate) (#8054)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8042)
- chore(deps): update dependency coverage to v7.15.4 @[renovate[bot]](https://github.com/apps/renovate) (#8062)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260807 @[renovate[bot]](https://github.com/apps/renovate) (#8070)
- fix(deps): update dependency pydantic-settings to v2.15.0 @[renovate[bot]](https://github.com/apps/renovate) (#8071)
- chore(deps): update dependency ruff to v0.16.2 @[renovate[bot]](https://github.com/apps/renovate) (#8072)
- fix(deps): update dependency alembic to v1.19.1 @[renovate[bot]](https://github.com/apps/renovate) (#8080)
- chore(deps): update dependency setuptools to v84 @[renovate[bot]](https://github.com/apps/renovate) (#8081)
- fix(deps): update dependency recipe-scrapers to v15.12.0 @[renovate[bot]](https://github.com/apps/renovate) (#8082)
- chore(deps): update dependency httpx2 to v2.10.0 @[renovate[bot]](https://github.com/apps/renovate) (#8085)
- chore(deps): update dependency pylint to v4.0.7 @[renovate[bot]](https://github.com/apps/renovate) (#8090)
- chore(deps): update dependency pre-commit to v4.6.2 @[renovate[bot]](https://github.com/apps/renovate) (#8099)
- fix(deps): update dependency openai to v2.54.0 @[renovate[bot]](https://github.com/apps/renovate) (#8108)
- fix(deps): update dependency sqlalchemy to v2.0.52 @[renovate[bot]](https://github.com/apps/renovate) (#8109)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8110)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#8114)
- fix(deps): update dependency openai to v3 @[renovate[bot]](https://github.com/apps/renovate) (#8113)
- fix(deps): update dependency uvicorn to v0.52.2 @[renovate[bot]](https://github.com/apps/renovate) (#8129)
</details>

## 🙏 New Contributors

* @smashngrabb made their first contribution in https://github.com/mealie-recipes/mealie/pull/7348
* @ishirbhan made their first contribution in https://github.com/mealie-recipes/mealie/pull/7616
* @sevmonster made their first contribution in https://github.com/mealie-recipes/mealie/pull/7750
* @bestxmg made their first contribution in https://github.com/mealie-recipes/mealie/pull/8033
* @DmitriiSer made their first contribution in https://github.com/mealie-recipes/mealie/pull/7804
* @lotusk made their first contribution in https://github.com/mealie-recipes/mealie/pull/8046
* @nzyz995 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8050
* @feilongcheng made their first contribution in https://github.com/mealie-recipes/mealie/pull/8028
* @derekdiliu made their first contribution in https://github.com/mealie-recipes/mealie/pull/8016
* @Luna-81 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8105
* @elliot-ultra made their first contribution in https://github.com/mealie-recipes/mealie/pull/8117
* @ARYA8532 made their first contribution in https://github.com/mealie-recipes/mealie/pull/8118

# 🍴🍴🍴🍴🍴🍴

### v3.22.0 - 2026-07-28
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.22.0

# 🍴🍴🍴🍴🍴🍴

The previous version of Mealie ([v3.21.0](https://github.com/mealie-recipes/mealie/releases/tag/v3.21.0)) introduced a ⚠️BREAKING CHANGE⚠️ for instances using OIDC: Mealie now requires your OIDC provider to confirm the user's email address before allowing the login. This prevents an unverified, self-asserted email address from being used to match (and sign in) to an existing Mealie account.

If an identity provider does not emit the `email_verified` claim, logins now fail. If you cannot configure your identity provider to include the `email_verified` claim, you can set `OIDC_REQUIRES_EMAIL_VERIFICATION` to `false` (this is not recommended per the above security concerns). [See the docs](https://docs.mealie.io/documentation/getting-started/authentication/oidc-v2/#email-verification) for more details.

## 🎉 Highlights

New to this release, many improvements have been made to make importing recipes more reliable. Mealie does a better job of looking like a real browser, rotates between several browser signatures, and retries more intelligently when a site pushes back. This works out of the box, with no configuration.

For sites sitting behind extra bot protection (such as Cloudflare) server admins have two additional controls:
- Proxy support, which routes recipe and image requests through a proxy. This helps with sites that block your server's IP address.
- FlareSolverr support, which hands the page to a real headless browser as a last resort. This helps with challenges that Mealie can't get past on its own.

Both require additional configuration to work. Mealie does not ship or manage either one. You supply the proxy, and host FlareSolverr yourself (it runs nicely as a sidecar container). See the [configuration docs](https://docs.mealie.io/documentation/getting-started/installation/backend-config/#recipe-scraper) for the settings, setup details, and an example compose file.

## ✨ New features

- feat: Improve scraper resiliency and add both proxy and FlareSolverr support @michael-genson (#7953)
- feat: Add feedback for bad JSON in HTML-JSON page @michael-genson (#7956)
- feat: Announce OIDC email change and announce new scraper capabilities @michael-genson (#7963)

## 🐛 Bug fixes

- fix: Clear InputLabelType item-id as null instead of empty string @lehnerpat (#7950)

## 🧰 Maintenance

<details>
<summary>5 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7943)
- chore(l10n): New Crowdin updates @hay-kot (#7945)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7948)
- chore(l10n): New Crowdin updates @hay-kot (#7952)
- chore(l10n): New Crowdin updates @hay-kot (#7960)
</details>

## 🔨 Internal development

- dev: Update front end unit test dependencies @miah120 (#7949)

## ⬆️ Dependency updates

<details>
<summary>5 changes</summary>

- chore(deps): update dependency js-yaml to v5.2.2 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7951)
- chore(deps): update dependency pre-commit to v4.6.1 @[renovate[bot]](https://github.com/apps/renovate) (#7955)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7958)
- fix(deps): update dependency pillow-heif to v1.5.0 @[renovate[bot]](https://github.com/apps/renovate) (#7959)
- fix(deps): update dependency openai to v2.47.0 @[renovate[bot]](https://github.com/apps/renovate) (#7962)
</details>

# 🍴🍴🍴🍴🍴🍴

### v3.21.0 - 2026-07-23
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.21.0

# 🍴🍴🍴🍴🍴🍴

This release brings a couple new features and a slew of bug fixes.

## ✨ New features

- feat: Added sitewide statistics @Choromanski (#7322)
- feat: ui fixes & backup link on onboarding screen @p0lycarpio (#7743)
- feat: floating save button when editing recipe @DeepReef11 (#7320)

## 🐛 Bug fixes

- fix: Manually implement nltk.downloader using cURL @michael-genson (#7817)
- fix: clear cached recipe actions on logout to prevent cross-user leak @shved270189 (#7815)
- fix: shopping list UI improvements @p0lycarpio (#7215)
- fix: Fix embedded tokens not persisting across sessions @michael-genson (#7860)
- fix: re-enable automatic merges with crowding CI @hay-kot (#7886)
- fix: preserve deep link when redirecting to login @henricook (#7876)
- fix: truncate scraped recipe slug to filesystem-safe length @TowyTowy (#7862)
- fix: handle IntegrityError with 409 conflict response @gitolicious (#7712)
- fix: prevent empty bulk add from clearing import URLs @ft4453080 (#7820)
- fix: wrap long words in timeline to prevent horizontal scroll @shved270189 (#7819)
- fix: scope bulk update/delete repository methods to caller's group/household @hay-kot (#7899)
- fix: harden LDAP and OIDC authentication providers @hay-kot (#7902)
- fix: restrict user ratings and favorites reads to the requesting user @hay-kot (#7903)
- fix: Fix flaky ratings on mobile @michael-genson (#7916)
- fix: Simplify rating logic @michael-genson (#7918)
- fix: New Asset dialog Type dropdown broken by Vuetify 4.1.2 item slot… @bferd (#7931)
- fix: Replace shadowed `ref` var name when adding recipe to shopping list @michael-genson (#7937)

## 🧰 Maintenance

<details>
<summary>20 changes</summary>

- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7818)
- chore(l10n): New Crowdin updates @hay-kot (#7805)
- chore(l10n): New Crowdin updates @hay-kot (#7824)
- chore(l10n): New Crowdin updates @hay-kot (#7836)
- chore(l10n): New Crowdin updates @hay-kot (#7837)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7842)
- chore(l10n): New Crowdin updates @hay-kot (#7839)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7870)
- chore(l10n): New Crowdin updates @hay-kot (#7853)
- chore(l10n): New Crowdin updates @hay-kot (#7871)
- chore(l10n): New Crowdin updates @hay-kot (#7891)
- chore(l10n): New Crowdin updates @hay-kot (#7894)
- chore(l10n): New Crowdin updates @hay-kot (#7904)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7906)
- chore(l10n): New Crowdin updates @hay-kot (#7908)
- chore(l10n): New Crowdin updates @hay-kot (#7911)
- chore(l10n): New Crowdin updates @hay-kot (#7915)
- chore(l10n): New Crowdin updates @hay-kot (#7920)
- chore(l10n): New Crowdin updates @hay-kot (#7923)
- chore(l10n): New Crowdin updates @hay-kot (#7930)
</details>

## 📚 Documentation

- docs: clarify manage and organize permissions @archit-goyal (#7823)

## 🔨 Internal development

- dev: Skip template check on Crowdin PRs @michael-genson (#7854)
- dev: Add GH CLI to devcontainer @michael-genson (#7857)

## ⬆️ Dependency updates

<details>
<summary>39 changes</summary>

- chore(deps): remove unused aiofiles dependency @lukehsiao (#7872)
- chore(deps): update nltk to 3.10.0 @hay-kot (#7901)
- chore(deps): update dependency coverage to v7.14.3 @[renovate[bot]](https://github.com/apps/renovate) (#7816)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7822)
- chore(deps): update dependency ruff to v0.15.19 @[renovate[bot]](https://github.com/apps/renovate) (#7821)
- fix(deps): update dependency openai to v2.44.0 @[renovate[bot]](https://github.com/apps/renovate) (#7830)
- chore(deps): update dependency ruff to v0.15.20 @[renovate[bot]](https://github.com/apps/renovate) (#7832)
- fix(deps): update dependency alembic to v1.18.5 @[renovate[bot]](https://github.com/apps/renovate) (#7833)
- fix(deps): update dependency fastapi to v0.138.1 @[renovate[bot]](https://github.com/apps/renovate) (#7834)
- fix(deps): update dependency fastapi to v0.138.2 @[renovate[bot]](https://github.com/apps/renovate) (#7841)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7846)
- fix(deps): update dependency pillow to v12.3.0 @[renovate[bot]](https://github.com/apps/renovate) (#7848)
- fix(deps): update dependency fastapi to v0.139.0 @[renovate[bot]](https://github.com/apps/renovate) (#7849)
- chore(deps): update dependency coverage to v7.15.0 @[renovate[bot]](https://github.com/apps/renovate) (#7855)
- fix(deps): update dependency typing-extensions to v4.16.0 @[renovate[bot]](https://github.com/apps/renovate) (#7856)
- chore(deps): update node.js to 392e1e2 @[renovate[bot]](https://github.com/apps/renovate) (#7858)
- fix(deps): update dependency uvicorn to v0.50.0 @[renovate[bot]](https://github.com/apps/renovate) (#7861)
- chore(deps): update dependency setuptools to v83 @[renovate[bot]](https://github.com/apps/renovate) (#7865)
- fix(deps): update dependency apprise to v1.12.0 @[renovate[bot]](https://github.com/apps/renovate) (#7864)
- fix(deps): update dependency yt-dlp to v2026.7.4 @[renovate[bot]](https://github.com/apps/renovate) (#7866)
- fix(deps): update dependency uvicorn to v0.50.1 @[renovate[bot]](https://github.com/apps/renovate) (#7867)
- fix(deps): update dependency uvicorn to v0.50.2 @[renovate[bot]](https://github.com/apps/renovate) (#7868)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7874)
- chore(deps): update dependency mypy to v2.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#7873)
- fix(deps): update dependency uvicorn to v0.51.0 @[renovate[bot]](https://github.com/apps/renovate) (#7875)
- chore(deps): update node.js to d5adb04 @[renovate[bot]](https://github.com/apps/renovate) (#7878)
- fix(deps): update dependency openai to v2.45.0 @[renovate[bot]](https://github.com/apps/renovate) (#7882)
- chore(deps): update dependency ruff to v0.15.21 @[renovate[bot]](https://github.com/apps/renovate) (#7884)
- chore(deps): update node.js to 5711a0d @[renovate[bot]](https://github.com/apps/renovate) (#7883)
- fix(deps): update dependency tzdata to v2026.3 @[renovate[bot]](https://github.com/apps/renovate) (#7887)
- chore(deps): update dependency types-requests to v2.33.0.20260712 @[renovate[bot]](https://github.com/apps/renovate) (#7889)
- chore(deps): update dependency coverage to v7.15.1 @[renovate[bot]](https://github.com/apps/renovate) (#7892)
- chore(deps): update dependency mypy to v2.3.0 @[renovate[bot]](https://github.com/apps/renovate) (#7898)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7913)
- chore(deps): update dependency coverage to v7.15.2 @[renovate[bot]](https://github.com/apps/renovate) (#7917)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260716 @[renovate[bot]](https://github.com/apps/renovate) (#7921)
- fix(deps): update dependency fastapi to v0.139.1 @[renovate[bot]](https://github.com/apps/renovate) (#7922)
- fix(deps): update dependency fastapi to v0.139.2 @[renovate[bot]](https://github.com/apps/renovate) (#7927)
- chore(deps): update dependency ruff to v0.15.22 @[renovate[bot]](https://github.com/apps/renovate) (#7926)
- fix(deps): update dependency openai to v2.46.0 @[renovate[bot]](https://github.com/apps/renovate) (#7928)
- chore(deps): update dependency mkdocs-material to v9.7.7 @[renovate[bot]](https://github.com/apps/renovate) (#7932)
</details>

## 🙏 New Contributors

* @shved270189 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7815
* @archit-goyal made their first contribution in https://github.com/mealie-recipes/mealie/pull/7823
* @lukehsiao made their first contribution in https://github.com/mealie-recipes/mealie/pull/7872
* @TowyTowy made their first contribution in https://github.com/mealie-recipes/mealie/pull/7862
* @ft4453080 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7820
* @bferd made their first contribution in https://github.com/mealie-recipes/mealie/pull/7931

# 🍴🍴🍴🍴🍴🍴

### v3.20.1 - 2026-06-26
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.20.1

# 🍴🍴🍴🍴🍴🍴

Patch release to fix a bug with the number inputs not rendering its value until the value changes.

## 🐛 Bug fixes

- fix: Invisible quantities @michael-genson (#7811)

## ⬆️ Dependency updates

<details>
<summary>4 changes</summary>

- fix(deps): update dependency pydantic-settings to v2.14.2 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7782)
- chore(deps): update node.js to fdddfb3 @[renovate[bot]](https://github.com/apps/renovate) (#7803)
- fix(deps): update dependency fastapi to v0.138.0 @[renovate[bot]](https://github.com/apps/renovate) (#7806)
- chore(deps): update dependency coverage to v7.14.2 @[renovate[bot]](https://github.com/apps/renovate) (#7807)
</details>

# 🍴🍴🍴🍴🍴🍴

### v3.20.0 - 2026-06-24
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.20.0

# 🍴🍴🍴🍴🍴🍴

This release contains several fixes and security updates, including a fix for the recipe parser which should hopefully make it more consistent on some less-trusted networks.

## ✨ New features

- feat: Enhanced PR Lint/Validation @Choromanski (#7329)
- feat: warn when deleting foods used in recipes @ZacharySchaffter (#7117)
- feat: Added version info to backup file @Choromanski (#7416)

## 🐛 Bug fixes

- fix: add missing dependencies in package.json @p0lycarpio (#7709)
- fix: support CSV/TXT upload and add validation for Plan to Eat import (#6360) @hay-kot (#7622)
- fix: harden recipe content against stored XSS (chips, instructions, asset media) @hay-kot (#7719)
- fix: default ingredient_references on RecipeInstruction init @alexander-wenzel-dev (#7732)
- fix: Upgrade pytest-asyncio @michael-genson (#7746)
- fix: refactor cookie settings for Home Assistant i-frame login @cheebreezee (#7741)
- fix: Various lint issues @michael-genson (#7766)
- fix: send default_headers with curl_cffi impersonation (fixes 403 on WAF sites) @xenoputtss (#7792)

## 🧰 Maintenance

<details>
<summary>11 changes</summary>

- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7713)
- chore: add 5-day dependency cooling period for supply-chain hardening @hay-kot (#7718)
- chore: drop unused python dependencies aniso8601 and appdirs @hay-kot (#7717)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7734)
- chore(l10n): New Crowdin updates @hay-kot (#7747)
- chore(l10n): New Crowdin updates @hay-kot (#7749)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7757)
- chore(l10n): New Crowdin updates @hay-kot (#7756)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7784)
- chore(l10n): New Crowdin updates @hay-kot (#7765)
- chore(l10n): New Crowdin updates @hay-kot (#7791)
</details>

## 📚 Documentation

- docs: fix broken link to backend configuration in AI providers page @BuildmodeOne (#7793)

## 🔨 Internal development

- dev: Improve support for front end unit tests @miah120 (#7163)

## ⬆️ Dependency updates

<details>
<summary>30 changes</summary>

- chore(deps): update dependency pytest-asyncio to v1.4.0 @[renovate[bot]](https://github.com/apps/renovate) (#7694)
- chore(deps): update dependency vitest to v4 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7723)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7742)
- fix(deps): update dependency python-multipart to v0.0.32 @[renovate[bot]](https://github.com/apps/renovate) (#7729)
- fix(deps): update dependency apprise to v1.11.0 @[renovate[bot]](https://github.com/apps/renovate) (#7728)
- fix(deps): update dependency uvicorn to v0.49.0 @[renovate[bot]](https://github.com/apps/renovate) (#7744)
- chore(deps): update dependency ruff to v0.15.16 @[renovate[bot]](https://github.com/apps/renovate) (#7726)
- fix(deps): update dependency openai to v2.41.0 @[renovate[bot]](https://github.com/apps/renovate) (#7733)
- chore(deps): update node.js to 9c1d881 @[renovate[bot]](https://github.com/apps/renovate) (#7748)
- chore(deps): update node.js to 40ad9f3 @[renovate[bot]](https://github.com/apps/renovate) (#7752)
- fix(deps): update dependency beautifulsoup4 to v4.15.0 @[renovate[bot]](https://github.com/apps/renovate) (#7753)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7759)
- fix(deps): update dependency yt-dlp to v2026.6.9 @[renovate[bot]](https://github.com/apps/renovate) (#7758)
- fix(deps): update dependency openai to v2.41.1 @[renovate[bot]](https://github.com/apps/renovate) (#7761)
- fix(deps): update dependency pillow-heif to v1.4.0 @[renovate[bot]](https://github.com/apps/renovate) (#7762)
- chore(deps): update dependency ruff to v0.15.17 @[renovate[bot]](https://github.com/apps/renovate) (#7763)
- chore(deps): update dependency dompurify to v3.4.11 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7772)
- chore(deps): update node.js to 032e78d @[renovate[bot]](https://github.com/apps/renovate) (#7773)
- chore(deps): update dependency pytest to v9.1.0 @[renovate[bot]](https://github.com/apps/renovate) (#7776)
- chore(deps): update dependency pylint to v4.0.6 @[renovate[bot]](https://github.com/apps/renovate) (#7777)
- fix(deps): update dependency fastapi to v0.137.1 @[renovate[bot]](https://github.com/apps/renovate) (#7778)
- fix(deps): update dependency sqlalchemy to v2.0.51 @[renovate[bot]](https://github.com/apps/renovate) (#7783)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7788)
- fix(deps): update dependency openai to v2.42.0 @[renovate[bot]](https://github.com/apps/renovate) (#7787)
- fix(deps): update dependency openai to v2.43.0 @[renovate[bot]](https://github.com/apps/renovate) (#7794)
- fix(deps): update dependency fastapi to v0.137.2 @[renovate[bot]](https://github.com/apps/renovate) (#7796)
- chore(deps): update dependency ruff to v0.15.18 @[renovate[bot]](https://github.com/apps/renovate) (#7797)
- chore(deps): update node.js to 012c19a @[renovate[bot]](https://github.com/apps/renovate) (#7799)
- chore(deps): update node.js to 733e1c0 @[renovate[bot]](https://github.com/apps/renovate) (#7800)
- chore(deps): update dependency pytest to v9.1.1 @[renovate[bot]](https://github.com/apps/renovate) (#7801)
</details>

## 🙏 New Contributors

* @alexander-wenzel-dev made their first contribution in https://github.com/mealie-recipes/mealie/pull/7732
* @cheebreezee made their first contribution in https://github.com/mealie-recipes/mealie/pull/7741
* @xenoputtss made their first contribution in https://github.com/mealie-recipes/mealie/pull/7792
* @BuildmodeOne made their first contribution in https://github.com/mealie-recipes/mealie/pull/7793

# 🍴🍴🍴🍴🍴🍴

### v3.19.2 - 2026-05-29
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.19.2

# 🍴🍴🍴🍴🍴🍴

This release contains a fix for users with an empty `.secret` file not being able to log-in with local auth. Your `.secret` file will be regenerated with a valid value. Note that this will invalidate existing tokens, including API keys.

## 🐛 Bug fixes

- fix: Ensure secret key is not empty @michael-genson (#7701)

## 🔨 Internal development

- dev: Set renovarte bot PRs to "immediate" @michael-genson (#7690)

## ⬆️ Dependency updates

<details>
<summary>6 changes</summary>

- fix(deps): update dependency fastapi to v0.136.3 @[renovate[bot]](https://github.com/apps/renovate) (#7692)
- chore(deps): update dependency coverage to v7.14.1 @[renovate[bot]](https://github.com/apps/renovate) (#7691)
- fix(deps): update dependency uvicorn to v0.48.0 @[renovate[bot]](https://github.com/apps/renovate) (#7696)
- fix(deps): update dependency sqlalchemy to v2.0.50 @[renovate[bot]](https://github.com/apps/renovate) (#7693)
- fix(deps): update dependency ingredient-parser-nlp to v2.7.0 @[renovate[bot]](https://github.com/apps/renovate) (#7695)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7697)
</details>

# 🍴🍴🍴🍴🍴🍴

### v3.19.1 - 2026-05-27
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.19.1

# 🍴🍴🍴🍴🍴🍴

This update fixes a bug with recipe actions not loading. Also included are several dependency updates.

## 🐛 Bug fixes

- fix: Make most recipe action columns filterable @michael-genson (#7689)

## 🧰 Maintenance

- chore(l10n): New Crowdin updates @hay-kot (#7660)
- chore(l10n): New Crowdin updates @hay-kot (#7661)
- chore(l10n): New Crowdin updates @hay-kot (#7687)

## 🔨 Internal development

- dev: Disable approvals for lockfile maintenance PR creation @michael-genson (#7666)

## ⬆️ Dependency updates

<details>
<summary>19 changes</summary>

- chore(deps): update dependency nuxt to v4.4.6 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7667)
- chore(deps): update dependency types-pyyaml to v6.0.12.20260518 @[renovate[bot]](https://github.com/apps/renovate) (#7670)
- fix(deps): update dependency pydantic-settings to v2.14.1 @[renovate[bot]](https://github.com/apps/renovate) (#7674)
- fix(deps): update dependency lxml to v6.1.1 @[renovate[bot]](https://github.com/apps/renovate) (#7679)
- fix(deps): update dependency python-multipart to v0.0.29 @[renovate[bot]](https://github.com/apps/renovate) (#7675)
- fix(deps): update dependency uvicorn to v0.47.0 @[renovate[bot]](https://github.com/apps/renovate) (#7684)
- fix(deps): update dependency requests to v2.34.2 @[renovate[bot]](https://github.com/apps/renovate) (#7683)
- chore(deps): update dependency coverage to v7.14.0 @[renovate[bot]](https://github.com/apps/renovate) (#7676)
- chore(deps): update dependency mypy to v2.1.0 @[renovate[bot]](https://github.com/apps/renovate) (#7681)
- fix(deps): update dependency pyjwt to v2.13.0 @[renovate[bot]](https://github.com/apps/renovate) (#7682)
- chore(deps): lock file maintenance @[renovate[bot]](https://github.com/apps/renovate) (#7685)
- fix(deps): update dependency pydantic to v2.13.4 @[renovate[bot]](https://github.com/apps/renovate) (#7673)
- chore(deps): update node.js to 8530f76 @[renovate[bot]](https://github.com/apps/renovate) (#7668)
- fix(deps): update dependency openai to v2.38.0 @[renovate[bot]](https://github.com/apps/renovate) (#7677)
- chore(deps): update dependency types-requests to v2.33.0.20260518 @[renovate[bot]](https://github.com/apps/renovate) (#7671)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260518 @[renovate[bot]](https://github.com/apps/renovate) (#7669)
- fix(deps): update dependency orjson to v3.11.9 @[renovate[bot]](https://github.com/apps/renovate) (#7672)
- fix(deps): update dependency python-ldap to v3.4.7 @[renovate[bot]](https://github.com/apps/renovate) (#7680)
- chore(deps): update dependency ruff to v0.15.14 @[renovate[bot]](https://github.com/apps/renovate) (#7678)
</details>

# 🍴🍴🍴🍴🍴🍴

### v3.19.0 - 2026-05-24
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.19.0

# 🍴🍴🍴🍴🍴🍴

❗❗❗This release contains important security fixes in the query filter API. For more information, see: #7629

## 🎉 Highlights

This release adds more flexible, in-app management of AI providers. You can now add multiple AI providers for different tasks (e.g. one provider for general use, and one provider for importing recipes from videos). These providers can be mixed between completely unrelated services (e.g. OpenAI, Azure, locally-hosted via Ollama, etc.).
<img width="500" alt="image" src="https://github.com/user-attachments/assets/e740f213-5045-41f2-84d7-4cc2de81417e" />

Existing settings configured via environment variables (e.g. `OPENAI_API_KEY`) will automatically be imported one time upon upgrading your instance. For more information, check out [the PR](https://github.com/mealie-recipes/mealie/pull/7650) or the in-app announcement!

## ✨ New features

- feat: In-app AI Provider Configuration @michael-genson (#7650)

## 🐛 Bug fixes

- fix: Inconsistent "from an image" vs "from images" translation @michael-genson (#7642)
- fix: Protect sensitive data in query filter API (GHSA-8m57-7cv5-rjp8) @michael-genson (#7629)
- fix: enforce organize-group-data permission on food/tag/category mutations @hay-kot (#7651)
- fix: Prevent swiping AND scrolling on shopping list @michael-genson (#7659)

## 🧰 Maintenance

<details>
<summary>6 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7643)
- chore(l10n): New Crowdin updates @hay-kot (#7646)
- chore(l10n): New Crowdin updates @hay-kot (#7649)
- chore(l10n): New Crowdin updates @hay-kot (#7652)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7655)
- chore(l10n): New Crowdin updates @hay-kot (#7653)
</details>

# 🍴🍴🍴🍴🍴🍴

### v3.18.0 - 2026-05-20
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.18.0

# 🍴🍴🍴🍴🍴🍴

## ✨ New features

- feat: Improve new shopping list UI @michael-genson (#7600)
- feat: Remember screen lock preference @michael-genson (#7609)

## 🐛 Bug fixes

- fix: Query Filter Builder "Advanced" bug @michael-genson (#7599)
- fix: make PWA share target functional on Android Chrome @zdenek-stursa (#7468)
- fix: redirect to login and validate input on password reset flow @zdenek-stursa (#7521)
- fix: Update backend normalization to match search normalization logic @michael-genson (#7603)
- fix: Update OpenAI recipe parse prompt to return the same number of ingredients as given @michael-genson (#7604)
- fix: redirect to new slug URL after recipe rename @zdenek-stursa (#7522)
- fix: prevent double-scaling of sub-recipe ingredients in shopping list @zdenek-stursa (#7537)
- fix: Infinite API request loop on empty stores @michael-genson (#7613)
- fix: downgrade OIDC missing-claims log from ERROR to DEBUG (#6801) @hay-kot (#7620)
- fix: use locale for Recipe Created timeline event (#4497) @hay-kot (#7623)
- fix: block scriptable asset extensions and force Content-Disposition: attachment (GHSA-gfwc-pjx4-mg9p) @hay-kot (#7626)
- fix: enforce ownership check on recipe deletion (GHSA-x5v9-9jvh-7c7q) @hay-kot (#7625)

## 🧰 Maintenance

<details>
<summary>8 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7571)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7595)
- chore(l10n): New Crowdin updates @hay-kot (#7589)
- chore(l10n): New Crowdin updates @hay-kot (#7605)
- chore(l10n): New Crowdin updates @hay-kot (#7608)
- chore: update SECURITY.md for GitHub private vulnerability reporting @hay-kot (#7612)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7637)
- chore(l10n): New Crowdin updates @hay-kot (#7617)
</details>

## ⬆️ Dependency updates

<details>
<summary>7 changes</summary>

- chore(deps): update dependency mypy to v2 @[renovate[bot]](https://github.com/apps/renovate) (#7584)
- chore(deps): update dependency types-requests to v2.33.0.20260503 @[renovate[bot]](https://github.com/apps/renovate) (#7587)
- chore(deps): update node.js to 34f0eb9 @[renovate[bot]](https://github.com/apps/renovate) (#7590)
- chore(deps): update node.js to 050bf2b @[renovate[bot]](https://github.com/apps/renovate) (#7592)
- fix(deps): update dependency authlib to v1.7.1 @[renovate[bot]](https://github.com/apps/renovate) (#7593)
- fix(deps): update dependency openai to v2.34.0 @[renovate[bot]](https://github.com/apps/renovate) (#7594)
- fix(deps): update dependency authlib to v1.7.2 @[renovate[bot]](https://github.com/apps/renovate) (#7606)
</details>

# 🍴🍴🍴🍴🍴🍴

### v3.17.0 - 2026-05-06
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.17.0

# 🍴🍴🍴🍴🍴🍴

## 🎉 Highlights

The shopping list experience has been improved, especially for mobile users, including:
- a new create menu for new items
- swipe controls to check off an item (for mobile users)

## ✨ New features

- feat: Improve add shopping list item form @miah120 (#7091)
- feat: Shopping list / Swipe to check off @miah120 (#7118)

## 🐛 Bug fixes

- fix: prevent delete-image dialog from reopening in a loop inside v-menu @zdenek-stursa (#7469)
- fix: use correct title and icon on Recipe Actions data page @zdenek-stursa (#7498)
- fix: Allow user-configurable OIDC timeout @t0xicCode (#7496)
- fix: pressing Enter in dialogs now confirms instead of silently closing @zdenek-stursa (#7503)
- fix: add missing search bar to Recipe Data management page @zdenek-stursa (#7504)
- fix: Don't hit authenticated endpoints when logged out @garlic-hub (#7563)
- fix: restore create-item button in recipe dropdowns (categories, tags, tools) @zdenek-stursa (#7564)
- fix: Adjust ingredient section spacing @michael-genson (#7580)

## 🧰 Maintenance

<details>
<summary>13 changes</summary>

- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7497)
- chore(l10n): New Crowdin updates @hay-kot (#7500)
- chore(l10n): New Crowdin updates @hay-kot (#7502)
- chore(l10n): New Crowdin updates @hay-kot (#7506)
- chore(l10n): New Crowdin updates @hay-kot (#7509)
- chore(l10n): New Crowdin updates @hay-kot (#7515)
- chore(l10n): New Crowdin updates @hay-kot (#7523)
- chore(l10n): New Crowdin updates @hay-kot (#7526)
- chore(l10n): New Crowdin updates @hay-kot (#7536)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7541)
- chore(l10n): New Crowdin updates @hay-kot (#7546)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7569)
- chore(l10n): New Crowdin updates @hay-kot (#7558)
</details>

## 📚 Documentation

- docs: Update recipe creation docs @michael-genson (#7494)
- docs: Enhance BASE_URL description in backend config @BadCo-NZ (#7449)
- docs: document necessity of forwarded-allow-ips with OIDC behind reverse-proxy https in oidc-v2.md @aristaeus (#7424)

## ⬆️ Dependency updates

<details>
<summary>26 changes</summary>

- chore(deps): update dependency mypy to v1.20.1 @[renovate[bot]](https://github.com/apps/renovate) (#7490)
- fix(deps): update dependency pydantic to v2.13.0 @[renovate[bot]](https://github.com/apps/renovate) (#7492)
- fix(deps): update dependency pydantic to v2.13.1 @[renovate[bot]](https://github.com/apps/renovate) (#7505)
- fix(deps): update dependency openai to v2.32.0 @[renovate[bot]](https://github.com/apps/renovate) (#7507)
- fix(deps): update dependency fastapi to v0.136.0 @[renovate[bot]](https://github.com/apps/renovate) (#7511)
- chore(deps): update dependency ruff to v0.15.11 @[renovate[bot]](https://github.com/apps/renovate) (#7514)
- fix(deps): update dependency lxml to v6.1.0 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7513)
- chore(deps): update node.js to 807109d @[renovate[bot]](https://github.com/apps/renovate) (#7516)
- fix(deps): update dependency pydantic to v2.13.2 @[renovate[bot]](https://github.com/apps/renovate) (#7517)
- chore(deps): update node.js to 91447bc @[renovate[bot]](https://github.com/apps/renovate) (#7519)
- chore(deps): update node.js to e989123 @[renovate[bot]](https://github.com/apps/renovate) (#7520)
- fix(deps): update dependency authlib to v1.7.0 @[renovate[bot]](https://github.com/apps/renovate) (#7525)
- fix(deps): update dependency pydantic to v2.13.3 @[renovate[bot]](https://github.com/apps/renovate) (#7533)
- fix(deps): update dependency psycopg2-binary to v2.9.12 @[renovate[bot]](https://github.com/apps/renovate) (#7539)
- fix(deps): update dependency uvicorn to v0.45.0 @[renovate[bot]](https://github.com/apps/renovate) (#7543)
- chore(deps): update dependency mypy to v1.20.2 @[renovate[bot]](https://github.com/apps/renovate) (#7544)
- chore(deps): update dependency pre-commit to v4.6.0 @[renovate[bot]](https://github.com/apps/renovate) (#7547)
- fix(deps): update dependency uvicorn to v0.46.0 @[renovate[bot]](https://github.com/apps/renovate) (#7553)
- fix(deps): update dependency fastapi to v0.136.1 @[renovate[bot]](https://github.com/apps/renovate) (#7556)
- chore(deps): update dependency ruff to v0.15.12 @[renovate[bot]](https://github.com/apps/renovate) (#7559)
- fix(deps): update dependency tzdata to v2026.2 @[renovate[bot]](https://github.com/apps/renovate) (#7560)
- fix(deps): update dependency apprise to v1.10.0 @[renovate[bot]](https://github.com/apps/renovate) (#7566)
- fix(deps): update dependency python-multipart to v0.0.27 @[renovate[bot]](https://github.com/apps/renovate) (#7567)
- fix(deps): update dependency openai to v2.33.0 @[renovate[bot]](https://github.com/apps/renovate) (#7570)
- fix(deps): update dependency pydantic-settings to v2.14.0 @[renovate[bot]](https://github.com/apps/renovate) (#7534)
- chore(deps): update dependency axios to v1.15.2 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7579)
</details>

## 🙏 New Contributors

* @BadCo-NZ made their first contribution in https://github.com/mealie-recipes/mealie/pull/7449
* @aristaeus made their first contribution in https://github.com/mealie-recipes/mealie/pull/7424
* @garlic-hub made their first contribution in https://github.com/mealie-recipes/mealie/pull/7563

# 🍴🍴🍴🍴🍴🍴

### v3.16.0 - 2026-04-17
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.16.0

# 🍴🍴🍴🍴🍴🍴

This release contains a few fixes, and migrates our PWA manifest to the backend. Among other things, this fixes a bug with the PWA where it doesn't respect your custom theme color if you have it set.

## ✨ New features

- feat: Migrate PWA manifest to backend @Choromanski (#7331)

## 🐛 Bug fixes

- fix: Blank query filter builder fields @michael-genson (#7480)
- fix: preserve ingredient section titles when parsing recipe ingredients @zdenek-stursa (#7483)
- fix: Misc frontend layout fixes @michael-genson (#7487)

## 🧰 Maintenance

- chore: Update yarn deps @michael-genson (#7486)

## 📚 Documentation

- docs: Added copy button to codeblocks @Choromanski (#7343)

## 🔨 Internal development

- dev: Enable lockfile maintenance and update deps @michael-genson (#7484)

## ⬆️ Dependency updates

- chore(deps): update node.js to 33cf7f0 @[renovate[bot]](https://github.com/apps/renovate) (#7478)
- fix(deps): update dependency authlib to v1.6.11 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7481)
- fix(deps): update dependency lxml to v6.0.4 @[renovate[bot]](https://github.com/apps/renovate) (#7485)

## 🙏 New Contributors

* @zdenek-stursa made their first contribution in https://github.com/mealie-recipes/mealie/pull/7483

# 🍴🍴🍴🍴🍴🍴

### v3.15.2 - 2026-04-16
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.15.2

# 🍴🍴🍴🍴🍴🍴

This PR patches path traversal vulnerabilities in migration image imports and media routes. We recommend updating your instance immediately to patch these vulnerabilities.

## 🐛 Bug fixes

- fix: path traversal vulnerabilities in migration image imports and media routes @hay-kot (#7474)

## ⬆️ Dependency updates

- fix(deps): update dependency python-multipart to v0.0.25 @[renovate[bot]](https://github.com/apps/renovate) (#7470)
- fix(deps): update dependency python-multipart to v0.0.26 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7473)

# 🍴🍴🍴🍴🍴🍴

### v3.15.1 - 2026-04-14
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.15.1

# 🍴🍴🍴🍴🍴🍴

Patch release to address checkboxes not working on admin pages, as well as a few more bug fixes that snuck their way in here.

## 🐛 Bug fixes

- fix: Admin settings checkboxes not updating @Choromanski (#7462)
- fix: eliminate white flash on page load for dark theme users @DeepReef11 (#7358)
- fix: seed labels before foods in setup wizard to prevent race condition @Xenov-X (#7429)

## ⬆️ Dependency updates

- fix(deps): update dependency openai to v2.31.0 @[renovate[bot]](https://github.com/apps/renovate) (#7460)
- chore(deps): update dependency ruff to v0.15.10 @[renovate[bot]](https://github.com/apps/renovate) (#7464)
- fix(deps): update dependency lxml to v6.0.3 @[renovate[bot]](https://github.com/apps/renovate) (#7465)

## 🙏 New Contributors

* @Xenov-X made their first contribution in https://github.com/mealie-recipes/mealie/pull/7429

# 🍴🍴🍴🍴🍴🍴

### v3.15.0 - 2026-04-13
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.15.0

# 🍴🍴🍴🍴🍴🍴

This release adds a new feature: Announcements. More on these below 👇 This release migrates also us from Nuxt 3 to Nuxt 4. Unlike our Nuxt 2 -> 3 upgrade, there should be minimal user-facing changes (mostly just small tweaks to automatic margins and text size).

## 🎉 Highlights

- Announcements:  these are a one-way communication from the maintainers to users to call attention to certain new features, particularly ones that may require new user actions (such as running a migration script or cleaning up migration data). These are not intended to replace release notes, and are more of a way for us to communicate with users who _don't_ regularly read release notes. Users can choose to disable these in-app, and admins can choose to disable these at the group or household level. More info in the announcement in the app!

- Hitting "back" on your browser to the main recipe page will remember your last position and take you back there. No more scrolling every time you want to get back to your place on the page!

## ✨ New features

- feat: improve BaseDialog on mobile and use it globally @p0lycarpio (#7076)
- feat: Back button sets view to where you left page @Choromanski (#7370)
- feat: Added scroll to top on all pages that have recipeCardSection @Choromanski (#7384)
- feat: Announcements @michael-genson (#7431)

## 🐛 Bug fixes

- fix: Updated commit hash for opencontainers revision @Choromanski (#7340)
- fix: Disable SSL verify when scraping sites for recipe data @michael-genson (#7356)
- fix: Display issues with data management pages on mobile @Choromanski (#7389)
- fix: Reverted references to categories on the recipe actions data management page @Choromanski (#7391)
- fix: Support for enter key when creating household @Choromanski (#7419)
- fix: BaseDialog padding @p0lycarpio (#7428)
- fix: Unchecking tool in recipe @Choromanski (#7439)
- fix: Update frontend refs @michael-genson (#7444)
- fix: prevent stale SPA shell after container rebuild @DeepReef11 (#7344)
- fix: Search layout fixes @michael-genson (#7459)

## 🧰 Maintenance

<details>
<summary>22 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7346)
- chore(l10n): New Crowdin updates @hay-kot (#7351)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7357)
- chore(l10n): New Crowdin updates @hay-kot (#7360)
- chore(l10n): New Crowdin updates @hay-kot (#7362)
- chore(l10n): New Crowdin updates @hay-kot (#7365)
- chore(l10n): New Crowdin updates @hay-kot (#7367)
- chore(l10n): New Crowdin updates @hay-kot (#7371)
- chore(l10n): New Crowdin updates @hay-kot (#7372)
- chore(l10n): New Crowdin updates @hay-kot (#7375)
- chore(l10n): New Crowdin updates @hay-kot (#7379)
- chore(l10n): New Crowdin updates @hay-kot (#7380)
- chore(l10n): New Crowdin updates @hay-kot (#7393)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7397)
- chore(l10n): New Crowdin updates @hay-kot (#7400)
- chore(l10n): New Crowdin updates @hay-kot (#7408)
- chore(l10n): New Crowdin updates @hay-kot (#7413)
- chore(l10n): New Crowdin updates @hay-kot (#7425)
- chore: Nuxt 4 upgrade @Kuchenpirat (#7426)
- chore: upgrade to vuetify v4 @Kuchenpirat (#7432)
- chore(auto): Update pre-commit hooks @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7364)
- chore(l10n): Crowdin locale sync @[mealie-actions[bot]](https://github.com/apps/mealie-actions) (#7447)
</details>

## 📚 Documentation

- docs: Updated homepage footer @Choromanski (#7440)

## 🔨 Internal development

- dev: Add linting rules to vscode settings @Choromanski (#7386)
- dev: Bumped gh actions to support node 24 @Choromanski (#7392)
- dev: Fix autolabel permission to only use pull_request_target @michael-genson (#7422)

## ⬆️ Dependency updates

<details>
<summary>31 changes</summary>

- chore(deps): update dependency node-forge to v1.4.0 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7338)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260323 @[renovate[bot]](https://github.com/apps/renovate) (#7345)
- fix(deps): update dependency fastapi to v0.135.2 @[renovate[bot]](https://github.com/apps/renovate) (#7349)
- chore(deps): update dependency types-requests to v2.32.4.20260324 @[renovate[bot]](https://github.com/apps/renovate) (#7359)
- fix(deps): update dependency openai to v2.30.0 @[renovate[bot]](https://github.com/apps/renovate) (#7369)
- chore(deps): update dependency ruff to v0.15.8 @[renovate[bot]](https://github.com/apps/renovate) (#7373)
- chore(deps): update dependency types-requests to v2.33.0.20260327 @[renovate[bot]](https://github.com/apps/renovate) (#7374)
- fix(deps): update dependency tzdata to v2026 @[renovate[bot]](https://github.com/apps/renovate) (#7388)
- fix(deps): update dependency orjson to v3.11.8 @[renovate[bot]](https://github.com/apps/renovate) (#7398)
- fix(deps): update dependency fastapi to v0.135.3 @[renovate[bot]](https://github.com/apps/renovate) (#7406)
- fix(deps): update dependency pillow to v12.2.0 @[renovate[bot]](https://github.com/apps/renovate) (#7407)
- chore(deps): update dependency vite to v7.3.2 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7410)
- chore(deps): update dependency types-requests to v2.33.0.20260402 @[renovate[bot]](https://github.com/apps/renovate) (#7412)
- chore(deps): update node.js to 2ef5213 @[renovate[bot]](https://github.com/apps/renovate) (#7414)
- chore(deps): update node.js to df0c595 @[renovate[bot]](https://github.com/apps/renovate) (#7415)
- chore(deps): update dependency ruff to v0.15.9 @[renovate[bot]](https://github.com/apps/renovate) (#7418)
- chore(deps): update node.js to 80fc934 @[renovate[bot]](https://github.com/apps/renovate) (#7421)
- chore(deps): update dependency mypy to v1.20.0 @[renovate[bot]](https://github.com/apps/renovate) (#7399)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260402 @[renovate[bot]](https://github.com/apps/renovate) (#7411)
- fix(deps): update dependency requests to v2.33.1 @[renovate[bot]](https://github.com/apps/renovate) (#7394)
- fix(deps): update dependency sqlalchemy to v2.0.49 @[renovate[bot]](https://github.com/apps/renovate) (#7427)
- fix(deps): update dependency uvicorn to v0.43.0 @[renovate[bot]](https://github.com/apps/renovate) (#7430)
- chore(deps): update dependency axios to v1.15.0 [security] @[renovate[bot]](https://github.com/apps/renovate) (#7436)
- fix(deps): update dependency python-multipart to v0.0.24 @[renovate[bot]](https://github.com/apps/renovate) (#7438)
- fix(deps): update dependency uvicorn to v0.44.0 @[renovate[bot]](https://github.com/apps/renovate) (#7443)
- chore(deps): update dependency rich to v15 @[renovate[bot]](https://github.com/apps/renovate) (#7448)
- fix(deps): update dependency rapidfuzz to v3.14.5 @[renovate[bot]](https://github.com/apps/renovate) (#7450)
- chore(deps): update dependency pytest to v9.0.3 @[renovate[bot]](https://github.com/apps/renovate) (#7452)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260408 @[renovate[bot]](https://github.com/apps/renovate) (#7453)
- chore(deps): update dependency types-requests to v2.33.0.20260408 @[renovate[bot]](https://github.com/apps/renovate) (#7455)
- chore(deps): update dependency types-pyyaml to v6.0.12.20260408 @[renovate[bot]](https://github.com/apps/renovate) (#7454)
</details>

## 🙏 New Contributors

* @DeepReef11 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7344

# 🍴🍴🍴🍴🍴🍴

### v3.14.0 - 2026-03-27
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.14.0

# 🥧🥧🥧🥧🥧🥧

This release contains a ton of bug fixes, and some exciting new features, particularly for importing non-English recipes.

## 🎉 Highlights

- The NLP parser now leverages your units database to more accurately parse ingredients with custom units. This is especially handy for non-English recipes, as the NLP data is trained exclusively off of English data. If you're used to using the brute force parser, give the NLP parser a go and see how it fares!

- You can now automatically show past days in the meal planner on first load:
<img width="349" height="609" alt="image" src="https://github.com/user-attachments/assets/8624c7c8-dbf3-4d27-9680-485feebd5f8b" />

## ✨ New features

- feat: Auto-merge Renovate dependency updates @hay-kot (#7280)
- feat: Clarification of site settings @Choromanski (#7321)
- feat: Add days in the past selector on meal planner @arnassavickas (#6857)
- feat: Pass user defined units as custom units to parse_ingredient function. @strangetom (#7334)

## 🐛 Bug fixes

- fix: Use latest python image as base @dswd (#7276)
- fix: Release Commit  @Choromanski (#7274)
- fix: Fix create token API page @michael-genson (#7325)
- fix: Removing a recipe ingredient doesn't remove its links to steps @RoSh-23 (#6896)
- fix: publish all mealplan create, update, and delete events @francisferrell (#7015)
- fix: restore recipe notes during JSON import @materialsportler (#7017)
- fix: unparsed ingredients poorly formatted when fed to NLP parser @gabrielclimb (#7086)
- fix: HTML/JSON import failing @michael-genson (#7330)
- fix: preserve stored recipe slugs during hydration @harshitlarl (#7294)
- fix: Relax URL validation @michael-genson (#7336)

## 🧰 Maintenance

<details>
<summary>16 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7277)
- chore: bump l10n auto-merge line limit from 400 to 6000 @hay-kot (#7279)
- chore(l10n): New Crowdin updates @hay-kot (#7282)
- chore(l10n): New Crowdin updates @hay-kot (#7289)
- chore(l10n): New Crowdin updates @hay-kot (#7292)
- chore(l10n): Crowdin locale sync @mealie-actions (#7293)
- chore(l10n): New Crowdin updates @hay-kot (#7297)
- chore(auto): Update pre-commit hooks @mealie-actions (#7298)
- chore: script setup components @Kuchenpirat (#7299)
- chore(l10n): New Crowdin updates @hay-kot (#7304)
- chore(l10n): New Crowdin updates @hay-kot (#7309)
- chore: migrate remaining pages to script setup @Kuchenpirat (#7310)
- chore(l10n): New Crowdin updates @hay-kot (#7315)
- chore(l10n): New Crowdin updates @hay-kot (#7323)
- chore(l10n): New Crowdin updates @hay-kot (#7332)
- chore: Resolve startup warnings @michael-genson (#7335)
</details>

## 📚 Documentation

- docs: Add missing `OPENAI_AUDIO_MODEL` env var to docs @michael-genson (#7333)

## 🔨 Internal development

- dev: Update PR template @michael-genson (#7326)

## ⬆️ Dependency updates

<details>
<summary>7 changes</summary>

- chore(deps): update dependency ruff to v0.15.7 @renovate (#7281)
- chore(deps): update dependency mkdocs-material to v9.7.6 @renovate (#7278)
- chore(deps): update node.js to bb20cf7 @renovate (#7317)
- fix(deps): update dependency ingredient-parser-nlp to v2.6.0 @renovate (#7318)
- fix(deps): update dependency requests to v2.33.0 [security] @renovate (#7319)
- fix(deps): update dependency pint to v0.25.3 @renovate (#7314)
- fix(deps): update dependency apprise to v1.9.9 @renovate (#7327)
</details>

## 🙏 New Contributors

* @dswd made their first contribution in https://github.com/mealie-recipes/mealie/pull/7276
* @arnassavickas made their first contribution in https://github.com/mealie-recipes/mealie/pull/6857
* @RoSh-23 made their first contribution in https://github.com/mealie-recipes/mealie/pull/6896
* @francisferrell made their first contribution in https://github.com/mealie-recipes/mealie/pull/7015
* @materialsportler made their first contribution in https://github.com/mealie-recipes/mealie/pull/7017
* @gabrielclimb made their first contribution in https://github.com/mealie-recipes/mealie/pull/7086
* @harshitlarl made their first contribution in https://github.com/mealie-recipes/mealie/pull/7294

# 🥧🥧🥧🥧🥧🥧

### v3.13.1 - 2026-03-18
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.13.1

# 🍴🍴🍴🍴🍴🍴

Quick patch release to test out a tweak to our release flow.

## 🐛 Bug fixes

- fix: #6802 prevent 500 internal server error when patching recipe tags @SimeonSouttar (#6803)
- fix: Updated workflows to checkout on commit of commit-version-bump @Choromanski (#7217)

## 🧰 Maintenance

- chore(l10n): New Crowdin updates @hay-kot (#7271)

## 🙏 New Contributors

* @SimeonSouttar made their first contribution in https://github.com/mealie-recipes/mealie/pull/6803

# 🍴🍴🍴🍴🍴🍴

### v3.13.0 - 2026-03-18
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.13.0

# 🍴🍴🍴🍴🍴🍴

Welcome to the latest release of Mealie! We've got a ton of new features ready for you with this release, as well as a good chunk of bug fixes.

## 🎉 Highlights

- You can now import recipes from YouTube, TikTok, Instagram, and other video sources using OpenAI. Simply drop the URL of your video into Mealie and it will download and transcribe the video, then create a recipe.

- Units can now be standardized to enable conversions (e.g. "1 pint" can be converted to "2 cups"). All known, standard units will be standardized for you, but you can customize your own units on the data management page. This enables automatic merging of shopping list ingredients with compatible units. This is the first of many unit-standardization features coming to Mealie, so stay tuned!

- We've upgraded our scraper to more-consistently fetch websites without the need to copy/paste the raw HTML. Some sites may still require this, but the vast majority work again. We'll continue to roll out improvements to make creating recipes from websites as easy as possible.

## ✨ New features

- feat: Unit standardization / conversion @michael-genson (#7121)
- feat: Add social media video import (YouTube, TikTok, Instagram) @AurelienPautet (#6764)
- feat: Recipe import progress @michael-genson (#7252)
- feat: Switch to httpx-curl-cffi for better scraping @michael-genson (#7254)
- feat: Adjust linked recipe unit and seperate when adding to shopping list @michael-genson (#7260)

## 🐛 Bug fixes

- fix: migrate RecipeRating component to script setup and defineModel @ProperTeaMogul (#7203)
- fix: Allow more precise standard quantities in unit data management @michael-genson (#7218)
- fix: Restore original recipe description string @michael-genson (#7221)
- fix: Don't continue parsing recipes with errored HTTP status codes @deanmalan (#7230)
- fix: Add ffmpeg to prod image @michael-genson (#7235)
- fix: Update user agents in user-agents.txt @RealMochaFox (#7250)
- fix: exclude index.html from workbox precache to prevent stale 401 app shell @api2062 (#7255)

## 🧰 Maintenance

<details>
<summary>18 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7205)
- chore(l10n): New Crowdin updates @hay-kot (#7208)
- chore(auto): Update pre-commit hooks @mealie-actions (#7209)
- chore(l10n): New Crowdin updates @hay-kot (#7220)
- chore(l10n): New Crowdin updates @hay-kot (#7223)
- chore(l10n): New Crowdin updates @hay-kot (#7225)
- chore(l10n): New Crowdin updates @hay-kot (#7228)
- chore(l10n): New Crowdin updates @hay-kot (#7231)
- chore: run Ruff with --fix in Pre-commit to auto-fix fixable errors @deanmalan (#7232)
- chore(l10n): New Crowdin updates @hay-kot (#7236)
- chore(l10n): New Crowdin updates @hay-kot (#7240)
- chore(l10n): New Crowdin updates @hay-kot (#7245)
- chore(l10n): Crowdin locale sync @mealie-actions (#7246)
- chore(l10n): New Crowdin updates @hay-kot (#7253)
- chore(l10n): New Crowdin updates @hay-kot (#7258)
- chore(auto): Update pre-commit hooks @mealie-actions (#7256)
- chore(l10n): New Crowdin updates @hay-kot (#7266)
- chore(l10n): New Crowdin updates @hay-kot (#7270)
</details>

## ⬆️ Dependency updates

<details>
<summary>16 changes</summary>

- fix(deps): update dependency apprise to v1.9.8 @renovate (#7207)
- chore(deps): update dependency setuptools to v82.0.1 @renovate (#7211)
- fix(deps): pin dependency pint to v0.25 @renovate (#7213)
- fix(deps): update dependency pint to v0.25.2 @renovate (#7214)
- chore(deps): update dependency mkdocs-material to v9.7.5 @renovate (#7224)
- fix(deps): update dependency pyjwt to v2.12.0 @renovate (#7234)
- chore(deps): update dependency ruff to v0.15.6 @renovate (#7237)
- fix(deps): update dependency yt-dlp to v2026.3.13 @renovate (#7239)
- fix(deps): update dependency openai to v2.28.0 @renovate (#7242)
- fix(deps): update dependency uvicorn to v0.42.0 @renovate (#7257)
- fix(deps): update dependency pyjwt to v2.12.1 @renovate (#7241)
- chore(deps): update dependency coverage to v7.13.5 @renovate (#7265)
- chore(deps): update node.js to 5a593d7 @renovate (#7262)
- chore(deps): update node.js to 5a593d7 @renovate (#7267)
- fix(deps): update dependency yt-dlp to v2026.3.17 @renovate (#7269)
- fix(deps): update dependency openai to v2.29.0 @renovate (#7268)
</details>

## 🙏 New Contributors
* @deanmalan made their first contribution in https://github.com/mealie-recipes/mealie/pull/7230
* @RealMochaFox made their first contribution in https://github.com/mealie-recipes/mealie/pull/7250
* @api2062 made their first contribution in https://github.com/mealie-recipes/mealie/pull/7255

# 🍴🍴🍴🍴🍴🍴

### v3.12.0 - 2026-03-07
Source: https://github.com/mealie-recipes/mealie/releases/tag/v3.12.0

# 🍴🍴🍴🍴🍴🍴

## 🎉 Highlights

This PR includes a major optimization for the healthcheck script (thanks @michelezoncheddu!). You should see substantially less resource usage, more in line with what you'd expect from a healthcheck.

## ✨ New features

- feat: Auto-adjust shopping list item autofocus @michael-genson (#7096)
- feat: Improve auto-form layout @michael-genson (#7150)
- feat: include extra ingredients + amounts in NLP parser output @michael-genson (#7191)
- feat: replace python script with curl @michelezoncheddu (#7192)

## 🐛 Bug fixes

- fix: Include unmade recipes when filtering by last made @michael-genson (#7130)
- fix: Ensure recipe ingredients have a valid reference_id @michael-genson (#7139)
- fix(deps): update dependency fastapi to v0.133.1 @michael-genson (#7146)
- fix: data management food edit / create @Kuchenpirat (#7148)
- fix: Updated get_ts_locales to resolve issues with Automatic Locale Sync workflow @Choromanski (#7181)
- fix: Logic to unset-rating when currentrating is selected @Choromanski (#7182)
- fix: Restore missing description for household's new recipe settings @michael-genson (#7204)
- fix: Added mealie.log rotations to excluded files for backup @Choromanski (#7138)

## 🧰 Maintenance

<details>
<summary>28 changes</summary>

- chore(l10n): New Crowdin updates @hay-kot (#7088)
- chore(l10n): New Crowdin updates @hay-kot (#7098)
- chore(l10n): New Crowdin updates @hay-kot (#7105)
- chore(l10n): New Crowdin updates @hay-kot (#7110)
- chore(l10n): New Crowdin updates @hay-kot (#7112)
- chore(l10n): New Crowdin updates @hay-kot (#7116)
- chore(l10n): New Crowdin updates @hay-kot (#7119)
- chore(auto): Update pre-commit hooks @mealie-actions (#7122)
- chore(l10n): New Crowdin updates @hay-kot (#7126)
- chore(l10n): New Crowdin updates @hay-kot (#7131)
- chore: refactor data management pages @Kuchenpirat (#7107)
- chore(l10n): New Crowdin updates @hay-kot (#7136)
- chore(l10n): New Crowdin updates @hay-kot (#7145)
- chore(l10n): New Crowdin updates @hay-kot (#7149)
- chore(l10n): New Crowdin updates @hay-kot (#7153)
- chore(l10n): New Crowdin updates @hay-kot (#7157)
- chore(l10n): New Crowdin updates @hay-kot (#7160)
- chore(l10n): New Crowdin updates @hay-kot (#7166)
- chore(auto): Update pre-commit hooks @mealie-actions (#7168)
- chore(l10n): New Crowdin updates @hay-kot (#7174)
- chore(l10n): New Crowdin updates @hay-kot (#7180)
- chore(l10n): Crowdin locale sync @mealie-actions (#7183)
- chore(l10n): New Crowdin updates @hay-kot (#7186)
- chore(l10n): New Crowdin updates @hay-kot (#7189)
- chore(l10n): New Crowdin updates @hay-kot (#7194)
- chore(l10n): New Crowdin updates @hay-kot (#7195)
- chore(l10n): New Crowdin updates @hay-kot (#7198)
- chore(l10n): New Crowdin updates @hay-kot (#7202)
</details>

## 📚 Documentation

- docs: Add missing release tags to OpenAI docs @michael-genson (#7102)
- docs: Remove redoc API generation @michael-genson (#7109)

## 🔨 Internal development

- dev: add AI/LLM Assistance section to PR template @Kuchenpirat (#7144)
- dev: Add backend translations to auto-approval @michael-genson (#7196)

## ⬆️ Dependency updates

<details>
<summary>27 changes</summary>

- chore(deps): update dependency mkdocs-material to v9.7.2 @renovate (#7093)
- fix(deps): update dependency pillow-heif to v1.2.1 @renovate (#7092)
- chore(deps): update dependency rich to v14.3.3 @renovate (#7100)
- fix(deps): update dependency pydantic-settings to v2.13.1 @renovate (#7101)
- chore(deps): update dependency ruff to v0.15.2 @renovate (#7104)
- chore(deps): update dependency pylint to v4.0.5 @renovate (#7106)
- fix(deps): update dependency fastapi to v0.129.1 @renovate (#7111)
- fix(deps): update dependency fastapi to v0.131.0 @renovate (#7113)
- fix(deps): update dependency openai to v2.22.0 @renovate (#7128)
- fix(deps): update dependency openai to v2.23.0 @renovate (#7132)
- chore(deps): update dependency mkdocs-material to v9.7.3 @renovate (#7134)
- chore(deps): update node.js to 3a09aa6 @renovate (#7140)
- fix(deps): update dependency sqlalchemy to v2.0.47 @renovate (#7135)
- fix(deps): update dependency openai to v2.24.0 @renovate (#7137)
- chore(deps): update dependency ruff to v0.15.3 @renovate (#7151)
- chore(deps): update dependency ruff to v0.15.4 @renovate (#7152)
- fix(deps): update dependency pillow-heif to v1.3.0 @renovate (#7155)
- fix(deps): update dependency fastapi to v0.134.0 @renovate (#7127)
- fix(deps): update dependency fastapi to v0.135.1 @renovate (#7165)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260302 @renovate (#7169)
- fix(deps): update dependency authlib to v1.6.9 @renovate (#7170)
- fix(deps): update dependency python-dotenv to v1.2.2 @renovate (#7164)
- fix(deps): update dependency sqlalchemy to v2.0.48 @renovate (#7173)
- chore(deps): update dependency mkdocs-material to v9.7.4 @renovate (#7178)
- chore(deps): update dependency types-python-dateutil to v2.9.0.20260305 @renovate (#7188)
- chore(deps): update dependency ruff to v0.15.5 @renovate (#7193)
- fix(deps): update dependency openai to v2.26.0 @renovate (#7190)
</details>

## 🙏 New Contributors

* @michelezoncheddu made their first contribution in https://github.com/mealie-recipes/mealie/pull/7192

# 🍴🍴🍴🍴🍴🍴