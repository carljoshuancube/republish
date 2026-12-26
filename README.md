# rePBLSH

rePBLSH is a revival label. It republishes and reworks classic music, books, films and radio so the original artists benefit.

This is the web app: a dark, full-screen media player with featured projects, a library, artist profiles, stories and a Backstage editor.

**Site:** https://carljoshuancube.github.io/republish/

## Featured project: Chamhembe

The 2004 urban grooves compilation, returning with new artwork and remixes in different languages for new markets.

## What is real and what is a sample

- **Chamhembe** is a real rePBLSH project.
- **Zimbabwe's shelf** lists real albums, films, podcasts and books as revival candidates. They are not rePBLSH releases. Their covers are rePBLSH concept designs, not the official artwork.
- **The Music, Books, Screen and Radio catalogue** is invented sample content, and its music is generated in the browser.
- **The royalty split** is an example.

## Run it

There is no build step. Serve the folder with any static server:

```
python3 -m http.server
```

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure and styles |
| `app.js` | Player, slideshows, menu, sharing and Backstage |
| `sound.js` | Browser-generated sample music |
| `data.js` | Sample catalogue |
| `zim.js` | Zimbabwe's shelf |
| `feature.js` | Featured projects |
| `tour.js` | Site tour |
| `manifest.json` | App name and icons for home screens |

On this site, Backstage saves changes only in the browser that made them. Its sign-in is a demo, not security.

## Rights

© rePBLSH. All rights reserved. Titles and names on Zimbabwe's shelf belong to their owners.
