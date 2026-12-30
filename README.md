# SPH Research Literature Context Template

Bilingual, static single-page research education toolkit.

## Preview
From this directory, open index.html in a browser, or run:

    python -m http.server 8000 --bind 127.0.0.1

Then visit http://127.0.0.1:8000/ in your browser. Press Ctrl+C to stop the server.

## Deployment
Publish only index.html, assets/ and data/ to an authorized static web host. The original images/ directory contains source screenshots and should NOT be publicly deployed. Confirm permission to use the cropped hospital photograph and any required attribution before public publication. This is an independent educational template, not an official hospital policy.

## Features
- Expandable six-step SOP and keyboard-operable IMRaD + Conclusion tabs.
- PICO/PECO question builder, searchable/filterable reference library, and manuscript readiness checklist.
- Local-only interactive state; nothing is submitted or persisted by the site. Copy functionality uses the browser clipboard if available.
- All examples and charts are illustrative, not patient data. No analytics, external libraries, accounts, external AI services or credentials.

## Maintenance
Edit data/guidelines.js to update the reference library; review original sources and update the checked date in index.html. Check institutional and journal-specific requirements before use. Use appropriately authorized and de-identified information only.

## Files
- index.html — semantic structure and educational content
- assets/css/style.css — academic visual theme, responsiveness and print styles
- assets/js/main.js — client-side interactions
- assets/images/sph-hero.jpg — exact crop of supplied SPH photo
- data/guidelines.js — reference library with original source links

## Test
Run node tests/smoke.cjs for the DOM-contract smoke test. This is not a visual browser test.
