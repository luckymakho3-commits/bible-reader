# Ethiopian Bible Reader

A mobile-first, installable Bible reader. It works offline once loaded.

## Use it
- Open the site on a phone.
- iPhone (Safari): Share → Add to Home Screen.
- Android (Chrome): menu → Install app.

## Features
- Books grouped into Old Testament, New Testament and Additional books
- Chapter and verse navigation, with Previous/Next across book boundaries
- Go to a reference, such as `John 3:16` or `Ps 23`
- Search the full text
- Text size and light, sepia or dark themes
- Remembers your last place

## Files
- `index.html`: the app
- `bible_data.js`: the Bible text, which the app loads
- `sw.js` and `manifest.webmanifest`: offline support and install settings
- `icons/`: app icons

## Notes
- Offline support needs the site to be served over HTTPS, as GitHub Pages does.
- The text was extracted from a PDF. About 70 verse-number spots are ambiguous, and the cover, copyright and table of contents are not included.
