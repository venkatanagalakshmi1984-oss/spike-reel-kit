# Channel pictures and words: Bommala Palle

- `art/1-logo-cinema-800.png` goes with the cinema-style banner. `art/1-logo-face-800.png` or `art/1-logo-name-800.png` channel picture, `art/2-banner-2560x1440.png` banner (the middle 1546 x 423 is what a phone shows), `art/3-watermark-300.png` video watermark, `art/thumb-*.jpg` upright video thumbnails (1080 x 1920), `art/channel-text.txt` name, description, keywords, playlists, defaults.
- To make them again: `node tools/channel_art.mjs jobs/55-channel-art/list.json`. To change the name on the banner, edit `shots/banner.js`.
