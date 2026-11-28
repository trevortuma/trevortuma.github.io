# Maintaining trevortuma.github.io

## Preview the site on your Mac

Open the Terminal panel in VS Code (View → Terminal) and run:

```bash
cd ~/Documents/GitHub/trevortuma.github.io
bundle install            # only needed the first time or after Gemfile changes
bundle exec jekyll serve --config _config.yml,_config_local.yml --livereload
```

Then open <http://localhost:4000>. Pages refresh automatically when you save a file.
Press `Ctrl+C` in the terminal to stop the server. Edits to `_config.yml` need a restart.

`_config_local.yml` turns off ImageMagick image resizing for local previews (it is
only installed on GitHub's build server), so you do not need to install it.

## Where things live

| What | File |
|---|---|
| Homepage text, position, photo, links | `_pages/about.md` |
| Research areas | `_pages/research.md` |
| Publications list | `_bibliography/papers.bib` (page: `_pages/publications.md`) |
| Paper PDFs and supplements | `assets/pdf/papers/` |
| Consulting | `_pages/consulting.md` |
| Teaching | `_pages/teaching.md` |
| Measures page text | `_pages/measures.md` |
| Measure items (page list) | `_data/measures.yml` (forms and CSVs in `assets/measures/` must be regenerated if items change) |
| Email, mailing address, map | front matter at the top of `_pages/contact.md` |
| Scholar / ORCID / LinkedIn / GitHub IDs | `_data/socials.yml` |
| Colors and typography | `_sass/_custom.scss` (accent color: `--site-accent`) |
| Publication entry format | `_layouts/bib.liquid` |
| Navigation order | `nav_order:` in each page's front matter |

## Add a publication

1. Open `_bibliography/papers.bib` and copy an existing entry.
2. Give it a new key (e.g., `tuma2027topic`) and fill in `title`, `author`
   (`Last, First and Last, First`), `journal`, `year`, `month`, `volume`, `number`,
   `pages`, and `doi`. Your name is bolded automatically.
3. PDF: save the file to `assets/pdf/papers/` and add `pdf = {papers/FileName.pdf}`.
   Supplemental materials: `supp = {papers/FileName_supplement.pdf}`. For several files,
   separate them with `;` (Excel files are labeled "Supplemental Data (Excel)").
   Either field can also be a full `https://` link. Only post PDFs whose license allows it.
4. Preprint: add `preprint = {true}` and use the server name as `journal`
   (e.g., `bioRxiv`). When it is published, update the entry and remove `preprint`.

Entries are grouped by year and sorted newest first automatically.

## Publish changes

Changes go live when they are pushed to the `main` branch; GitHub Actions builds the
site (Actions tab → "Deploy site") and publishes it to the `gh-pages` branch in a few
minutes.

```bash
git add -A
git commit -m "Describe the change"
git push
```

If the live site does not update, open the repository's **Actions** tab on GitHub and
check the most recent "Deploy site" run for errors. Always preview locally first; a
build error locally means the deploy will also fail.
