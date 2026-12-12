# Focus Audit booking link: switched to Christopher (12 Dec 2026)

Nick asked for every Focus Audit booking link on the site to go to Christopher's Calendly while he is offline.

| | Link |
|---|---|
| Nick's link (the original) | `https://calendly.com/drnickstraw/focus-audit` |
| Christopher's link (in use now) | `https://calendly.com/adhdcoach-christopher/free-focus-audit` |

## Every place that was changed (7 links in 4 files)

| File | Links | What it controls |
|---|---|---|
| `src/new/site.ts` (`CALENDLY`) | 1 | New homepage and new /work-with-me/: nav button, every yellow booking button, English and Chinese. Also the /new/ working copies. |
| `src/components/Calendly.tsx` (`CALENDLY_PAGE`) | 1 | Old pages: /old/, /old/work-with-me/ (buttons and the embedded calendar), /free/, and any other old-style page that books a call. |
| `public/focus-audit/index.html` | 4 | The short link drnickstraw.com/focus-audit/. Every blog post's "Book" button goes through it (with its tracking tags). |
| `scripts/build-blog.mjs` (llms.txt text) | 1 | The "Book a free Focus Audit" line in /llms.txt. |

Nothing else was changed. Blog post files themselves were not edited: they all link to /focus-audit/.

## Tracking tags (added 12 Dec 2026): these STAY when switching back

Every booking link now ends with tags, so each booking shows where it came from:
`?utm_source=website&utm_medium=[PAGE]&utm_content=[BUTTON]`

| Where | File | Tags |
|---|---|---|
| New homepage (English) | `src/new/home/App.tsx` + `src/new/ui.tsx` (nav) | medium `homepage`; content `nav`, `hero`, `how-it-works`, `final` |
| New homepage (Chinese) | same | medium `chinese`; same four buttons |
| New /work-with-me/ | `src/new/programme/App.tsx` + `src/new/ui.tsx` | medium `work-with-me`; content `nav`, `hero`, `fuel-focus-finish`, `final` |
| /old/work-with-me/ calendar | `src/programme/App.tsx` + `src/components/Calendly.tsx` | medium `old-work-with-me`; content `calendar` |
| /quiz/ calendar | `src/quiz/App.tsx` + `src/components/Calendly.tsx` | medium `quiz`; content `calendar` |
| /free/ button | `src/free/App.tsx` | medium `free`; content `final` |
| /focus-audit/ short link | `public/focus-audit/index.html` | adds source `website`, medium `blog` unless the incoming link already has them; keeps every tag it receives |
| Blog posts (all, plus the build script) | `blog/posts/*.md`, `blog/cut-posts/*.md`, `scripts/build-blog.mjs` | link to /focus-audit/ with source `website`, medium `blog`, campaign `focus_audit`, content = the post's name |
| /llms.txt | `scripts/build-blog.mjs` | medium `llms-txt`; content `key-pages` |

The tag format lives in `bookLink` in `src/new/site.ts`. The switch-back command below only swaps the Calendly address in front of the `?`, so the tags are kept. After switching back, check one button: the address must still end with the `utm_` tags.

## To switch back to Nick's link

Run this from the repo root, then build, check and push (`git push origin blog:main`):

```
for f in src/new/site.ts src/components/Calendly.tsx public/focus-audit/index.html scripts/build-blog.mjs; do
  sed -i '' 's|https://calendly.com/adhdcoach-christopher/free-focus-audit|https://calendly.com/drnickstraw/focus-audit|g' "$f"
done
```

After switching back: `grep -rn "adhdcoach-christopher" src scripts public` should find nothing. Then delete this file.

Note: Christopher's Calendly must accept the same embed options as Nick's for the calendar on the old pages (it did on 12 Dec 2026).
