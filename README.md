# BEELIM

BEELIM is a free, browser-based learning platform in Uzbek. Browse Mathematics, English, and Philosophy lessons, practice with quizzes, and track your progress without creating an account.

## Run locally

This is a static site: no build step, backend, package installation, or API key is needed. Open `index.html` in a browser, or serve the project folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publish with GitHub Pages

1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.
4. After the Pages workflow finishes, open the URL shown in the Pages settings.

The site uses hash-based routes (`#/lesson/math-fractions`) so direct navigation works on GitHub Pages without server-side routing.

## Project structure

- `index.html` — app shell, navigation, and script/style loading.
- `css/style.css` — responsive visual system and page styles.
- `js/data.js` — subject, lesson, section, and quiz content. Add content here to grow the catalog.
- `js/app.js` — routing, page rendering, search UI, and interactive lesson elements.
- `js/quiz.js` — reusable quiz engine.
- `js/progress.js` — localStorage-based completion, attempts, and recently studied lessons.
- `js/search.js` — subject and lesson search.
- `Falsafa_100_atama_interaktiv_test.html` — existing standalone philosophy quiz, preserved and linked in the footer.

## Add content

Add a subject object to `subjects` in `js/data.js`, then add lessons to `lessons` with a matching `subjectId`. Each lesson includes objectives, structured sections, and a `quiz` array. Quiz items use four `options`, a zero-based `answer` index, and an explanation.

Progress is stored locally in the visitor's browser under `beelim-progress-v1`; it is not synced between devices and can be cleared with browser storage.
