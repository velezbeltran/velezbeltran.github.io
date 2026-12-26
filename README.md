# Nicolas Beltran-Velez

Personal website for [velezbeltran.github.io](https://velezbeltran.github.io). Built with Hugo 0.150.1 and plain HTML, CSS and JavaScript. No theme, package manager or database.

## Preview

Run `hugo server -D` and open [localhost:1313](http://localhost:1313/). The preview includes drafts. Run `hugo --minify --panicOnWarning` to build the production site in `public/`.

## Make a change

- Edit the bio in `content/_index.md`, social links in `hugo.toml`, and academic background in `content/cv.md`. The CV includes publications automatically. Use **Print / Save PDF** on the CV page for a PDF copy.
- Create an article with `hugo new content posts/my-article.md`. Add a short description and set `draft: false` when ready. The blog list, home page and RSS feed update automatically. The two original notes use custom URLs to preserve old links.
- Write math as `$x^2$` or as a display between lines containing `$$`. Hugo renders LaTeX to MathML at build time with KaTeX.
- Put a standalone demo in `static/demos/name/index.html` and embed it with `{{< demo "name" "Accessible title" "360" >}}`. The last argument is the frame height in pixels. See the clocks example.
- Copy a file in `content/research/` for a new paper. Every paper appears on the homepage, Research page and CV. Use `selected: true` for a homepage highlight and `weight` for ordering. Add `topics` as a list for filtering. The search includes full author names, titles, venues and descriptions. A figure named `example` uses `static/images/example.svg`. Omit the figure or code field if unavailable.

## Publish

Before merging this redesign into main, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The old site stored its generated output in `docs/`. The workflow now builds from the source files on every push to main and deploys the contents of `public/`. Pull requests build without deploying. Keep unpublished or sensitive material outside this public repository, including drafts.
