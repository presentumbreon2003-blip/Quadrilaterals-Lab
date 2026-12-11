QUADRILATERALS LAB
Interactive study platform for CBSE Class 9, Ganita Manjari Part II, Chapter 12 "Quadrilaterals".

WHAT IS IN THIS FOLDER
  dist/index.html   The finished app. One self-contained page (Claude Artifact format).
  logo/             quadrilaterals-lab-logo.svg (scalable) and .png (512 px, shown at 2x), plus mark.svg (source).
  src/              Source files: content (lessons, theorems, questions), geometry engine, labs, views, styles.
  build.py          Joins the files in src/ into dist/index.html.   Run:  python3 build.py
  test/             Test scripts (geometry, questions, learning logic, browser smoke tests).

HOW TO USE
  Published version: it was published as a Claude Artifact (private to your account until you share it).
  Offline copy: open dist/index.html in a browser. The labs, lessons, practice, tests and notes all work.
  The AI tutor and cloud saving only work inside Claude (they need its permissions). Elsewhere, progress is
  kept in the browser only, so use Save, export, import (More page) to back it up.

HOW TO REBUILD
  1. Edit files in src/.
  2. python3 build.py
  3. Optional checks:  node test/geom.test.js ; node test/q.test.js ; node test/logic.test.js
     Browser tests (need Playwright):  node test/smoke.js ; node test/interact.js

NOTES
  Exercise solutions are my own working, not the textbook answer key.
  The mock test follows the usual 40-mark CBSE pattern but is not a real board paper.
