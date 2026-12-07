# The Wedding Grand Theatre

An interactive cinematic Pakistani wedding invitation built as a miniature toy theatre.
Demo couple (fictional): Ayaan Malik & Zoya Ahmed · Lahore · March 2027.

## Run locally
Static site, no build step. Serve the folder with any static server, for example:

    npx http-server -p 8080 .

then open http://localhost:8080. (Opening index.html directly also works in most browsers.)

## Structure
- `index.html` page shell
- `css/theatre.css` house, proscenium, curtains, opening sequence
- `css/acts.css` scene motion and the seven invitation cards
- `css/programme.css` families, love story, archive, reply ticket, curtain call
- `js/config.js` **edit this**: RSVP form service, host WhatsApp number, countdown target, public URL
- `js/data.js` names, events, Urdu text, story, gallery list
- `js/art.js`, `js/scenes.js` hand-drawn SVG artwork for every set
- `js/cards.js` invitation cards, Google Calendar and .ics
- `js/programme.js` overlays, RSVP, sharing, QR
- `js/app.js` stage manager (intro, revolving stage, countdown, music, routing, language)
- `js/vendor/qrcode.js` QR generator (MIT, Kazuhiko Arase)
- `audio/nasheed.mp3` the supplied track, byte-identical to the upload
- `assets/gallery/*.svg` illustrated placeholders — replace with real photos (keep 4:3)

## RSVP
Static hosting cannot store replies. Out of the box the reply ticket works in preview mode:
the reply is kept on the guest's device and offered as a WhatsApp message to the family.
To collect replies centrally, set `rsvpEndpoint` (and `rsvpAccessKey` for Web3Forms) in `js/config.js`.

## Links
Each part has its own link: `#prologue`, `#act-dholki` … `#act-qawwali`, `#families`, `#story`,
`#archive`, `#rsvp`, `#finale`.

## Before publishing
- Confirm the music licence (the file name suggests a stock-library track) or replace the file.
- Replace map placeholders with real venue addresses in `js/data.js` (venue names are used as Google Maps searches).
