# CLAUDE.md

The static site bonnesapplis.fr: rules, tips and store links of Inflexion-AI's free apps, French at `/`, English under `/en/`. Owner: Henri.

- **`docs/` is generated, never edited by hand:** `node ~/projects/app-all-share/tools/site/build.mjs ~/projects/site-bonnesapplis`, then `node ~/projects/app-all-share/tools/site/check.mjs ~/projects/site-bonnesapplis` (must report 0 problems) before every commit. The generator and its format are in `~/projects/app-all-share/tools/site/README.md`.
- **What lives here:** `site.json` (one line per app), `content/<id>/<lang>.md` (intros, tips, FAQ, home, sections, legal notice), `legal/<id>/privacy-<lang>.md` and `terms-<lang>.md` (each app's privacy policy and terms, served at `/<id>/privacy/` and `/<id>/terms/`; a change gets a new « updated » date), `assets/` (`style.css`, `app-ads.txt`, a copy of inflexion-ai.com's), `tools/extract-legal.mjs` (the one-off migration of the legal texts from inflexion-ai.com, read-only on that site). The rules themselves come from each app's repo, so a rules change reaches the site at the next build.
- **Content rules:** every rule claim agrees with the app's rules file and store-listing notes (`store/listing/notes.md`); never Yahtzee or another trademark or competitor name; no AI claim; no promise stronger than the app keeps (ads: never during a game, never « sans pub »).
- **Respectful site:** no JavaScript needed, no external request, no tracker, no cookie. Only the public contact email appears (from `app-all-share/docs/store/developer-contact.md`), never a phone number or address.
- **No remote, no push, no DNS** until Henri says go. Then GitHub Pages serves `/docs` from `main`, custom domain bonnesapplis.fr.
- **Everything in English** (code, docs, commits); site text in French and English. Commits small, conventional prefixes, by explicit paths.
