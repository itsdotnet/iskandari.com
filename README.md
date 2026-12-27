# iskandari.com

My own page: who I am, what I work on with the Tamal Soft team, how to reach me. English, Uzbek and Russian.

The street on the first screen is drawn by code on a canvas: no picture files, no libraries. The sky follows the real time in Tashkent, the trees follow the month, and every house stands for one of our projects.

```
npm install
npm run build     # content.mjs + src/ → docs/
npm run serve     # http://localhost:4700
```

- `content.mjs`: every word on the site, in three languages
- `src/js/street.js`, `city.js`, `desk.js`: the pixel pictures
- `build.mjs`: writes the pages, the sitemap and the data for search engines
- `pictures.mjs`: link previews and the CV as PDF

Fonts: [Inter](https://github.com/rsms/inter), [Inter Tight](https://github.com/rsms/inter-tight) and [Geist Mono](https://github.com/vercel/geist-font), SIL Open Font License.
