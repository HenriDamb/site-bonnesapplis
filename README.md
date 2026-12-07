# bonnesapplis.fr

Static site of Inflexion-AI's free apps: full rules, tips, FAQ and store links, in French (`/`) and English (`/en/`).

Build and check (Node only):

```sh
node ~/projects/app-all-share/tools/site/build.mjs ~/projects/site-bonnesapplis
node ~/projects/app-all-share/tools/site/check.mjs ~/projects/site-bonnesapplis
```

The pages in `docs/` are generated from `site.json`, `content/` and `assets/` here and from each app's rules, store listing and icon; edit those, never `docs/`. Add an app with one line in `site.json` (optionally its `content/<id>/fr.md` and `en.md`). Each app has a page at `/<id>/` and its privacy policy and terms at `/<id>/privacy/` and `/<id>/terms/`, from `legal/<id>/`.
