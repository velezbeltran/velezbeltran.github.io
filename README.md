# Nicolas Beltran-Velez

Personal website for [velezbeltran.github.io](https://velezbeltran.github.io). Built with Hugo 0.150.1 and plain HTML, CSS and JavaScript. No theme, package manager or database.

## Preview

Run `hugo server -D` and open [localhost:1313](http://localhost:1313/). The preview includes drafts. Run `hugo --minify --panicOnWarning --cleanDestinationDir` to build the production site in `public/`.

## Make a change

- Edit the bio in `content/_index.md` and social links in `hugo.toml`.
- The homepage shows the five newest papers by date, skipping any marked `hideFromHome: true`. Those papers still appear in Research.
- Set `date` in each research file as `YYYY-MM-DD`. Use the conference start date, journal publication date or first arXiv posting for a preprint. If only a month is known, use its first day for sorting. For a paper accepted at a future conference, set `date` to the conference start and `publishDate` to the first public posting. Set `lastmod` to the day you updated the page. This keeps the paper visible now.
- The blog is hidden. Set `ignoreFiles = []` in `hugo.toml` to restore the Blog tab, posts and RSS feed. The three newest posts will appear above Recent publications. Restart the preview server after changing this setting.
- Create an article with `hugo new content posts/my-article.md`. Add a short description and set `draft: false` when ready. The blog list, home page and RSS feed update automatically. The two original notes use custom URLs to preserve old links.
- Write math as `$x^2$` or as a display between lines containing `$$`. Hugo renders LaTeX to MathML at build time with KaTeX.
- Put a standalone demo in `static/demos/name/index.html` and embed it with `{{< demo "name" "Accessible title" "360" >}}`. The last argument is the frame height in pixels. See the clocks example.
- Copy a file in `content/research/` for a new paper. Research lists all papers by date, grouped by year. Add `topics` as a list for filtering. The search includes full author names, titles, venues and topics. A figure named `example` uses `static/images/example.svg`. Omit the figure or code field if unavailable.

## Weekly probability puzzle

The homepage shows one puzzle at a time. The first rotation in `data/puzzles.yaml` is a saved random permutation, starting December 26, 2026. A new question appears every Monday at 00:00 UTC. After the last one, `assets/puzzles.js` shuffles the whole set again using the rotation number. Returning visitors, new devices and open tabs share the same schedule. No database or weekly deploy is needed.

Run `hugo --environment tracker --destination .preview/tracker` and open `.preview/tracker/puzzle-tracker.html` in a browser. This standalone file updates its counts and dates using the same clock as the site. Used includes the current week. It tracks scheduled appearances, not views. The normal Pages build omits this file. The questions themselves are public.

Keep the order stable. Edit wording in place and use Markdown or inline math in the question field. To extend the first rotation, append new entries in shuffled order before it ends and regenerate the tracker. Changing the total after the first rotation changes the boundaries of later rotations.

## Artwork

Replace `assets/images/portrait.jpg` with a square photo at least 672 pixels wide to update the homepage and link previews. Hugo generates two smaller sizes for the homepage and uses the full image for link previews.

- The original illustration is still available. Run `node artwork/portrait.mjs --png` to export it in `artwork/` without changing the photo.
- Run `node artwork/columbia-minimal.mjs --png` for the simplified 1500 × 500 Low Plaza banner. The more detailed version is available with `node artwork/columbia.mjs --png`. Add `--quiet` to that version to omit the students.

- Run `node artwork/columbia-diffusion.mjs --png` to make two 1500 × 500 banners. One shows Low Plaza emerging from noise across a single scene. The other shows four stages of denoising a point cloud. Both reuse the palette and geometry in `artwork/columbia-minimal.mjs`.

Use Node 18 or newer. Without flags, the scripts write SVGs beside the source. ImageMagick 7 is required for PNG exports and for sampling the campus in the diffusion script.

## Publish

Before merging this redesign into main, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The old site stored its generated output in `docs/`. The workflow now builds from the source files on every push to main and deploys the contents of `public/`. Pull requests build without deploying. Keep unpublished or sensitive material outside this public repository, including drafts.
