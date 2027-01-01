# Deep-Math Lab — KENTECH

The English site is the default. The main-site editions are available in nine languages: English, Korean (/ko/), Simplified Chinese (/zh/), Japanese (/ja/), Spanish (/es/), French (/fr/), Hindi (/hi/), Arabic (/ar/, right-to-left), and German (/de/). Every main page offers a language menu with direct peer-page links, shared assets and original publication citation metadata. Korean dictionaries reside in `localization/ko-*.json`; new locale dictionaries in `localization/site-*.json`; Atlas-specific UI and topic vocabulary in `localization/atlas-*.json`. `localize.py` and `multilingual.py` produce the static editions, localized metadata and runtime labels during the normal build. The independent Mathematics course portal, linked lectures and downloadable official resources retain their source languages (English/Korean), and their media files are not duplicated.

The Global Knowledge Atlas includes every curated discipline, mathematics method, course and research topic in all nine languages, including the 63 MSC2020 top-level areas. Institution and company names may retain official spellings; country names are localized. The public ROR directory provides optional, temporary results grouped as education, company or other research organizations without inferring partnership or academic offerings.

Static GitHub Pages site for Deep-learning Engineering and Explanatory Principles in Mathematics, led by Hyunju Kim. Public homepage origin: https://deepmathlab.github.io/.

## Build and preview

```sh
python3 build.py
python3 -m http.server 4174 --bind 127.0.0.1
```

Open http://127.0.0.1:4174/. There is no package install or runtime backend. GitHub Pages serves the generated static HTML with .nojekyll. Existing home, research, people, publications, news, join, contact and 404 URLs are retained; education, talks, outreach and resources are new. The repository publishes at the account root. Earlier /Homepage HTML links redirect to their corresponding root pages. Any edits to site copy/data should be followed by `python3 build.py`; generated HTML should not be hand edited.

## Content and publication policy

- `site.json` stores the established lab identity, public member directory, research themes and faculty profile. Publication metadata is curated from official publisher records, not unreviewed manuscript archives.
- `content/*.json` contains independent curated records. Each object may contain one or more lists: `publications`, `teaching`, `student_projects`, `talks`, `outreach`, `news`, `active_research`. The build deduplicates entries by title/date and journal articles by DOI.
- Card fields: `title` (required), `description`, `eyebrow` (date/type), `image`, `alt`, `caption`, `url`, and optional `links: [{label,url}]`. Paths are repository-relative or official HTTPS links, not local computer paths. Empty links are omitted. Missing images are omitted rather than showing broken frames.
- Publication fields: `title`, `authors`, `journal`, `year`, `detail`, `doi`, `topic`, `category`. No accepted-only or preprint-only entries in the published bibliography. Individual BibTeX and full bibliography download are generated.
- Research in progress is deliberately broad, with original schematics explicitly labeled conceptual (not scientific measurements or numerical results). No unpublished details, methods, performance numbers, private project reports or identifiable administrative records are added.
- Public conference presentations are connected to the published research record. Title-page thumbnails are used when reusable; no indiscriminate publication of whole decks or student posters.
- Public education materials are copied under `education/`, subject to content review; avoid credentials, local records, student identifiers and unpublished research.
- The PI photograph is the supplied image exported to JPEG (short side preserved). Existing original assets remain in git history.
- Accessibility: semantic HTML, responsive grid, visible keyboard focus, reduced-motion handling, skip link and mobile navigation. Publication search and citation copying enhance the server-rendered content; the bibliography remains readable without JS.

## Design references

Research on the following official academic websites informed the hierarchy and presentation, not copied branding, code or imagery:
- [MIT CCSE](https://cse.mit.edu/research/): clear connections between numerical methods, scientific ML, application domains and cross-disciplinary research.
- [MIT CDFG](https://cdfg.mit.edu/): research pillars and regular updates with strong routes to peer-reviewed publications.
- [Oxford Numerical Analysis](https://www.maths.ox.ac.uk/groups/numerical-analysis/members): people directory with clearly distinguished roles.
- [MIT Imaging and Computing Group](https://math.mit.edu/icg/): visual research highlights tied to actual papers.
- [Stanford Causal AI Lab](https://scail.stanford.edu/): focused mission and news, with accessible publication and research navigation.

The visual system uses original typography/layout and existing licensed local fonts. See ASSET_LICENSES.md and the asset provenance documentation. No logos or photographs from these references are reused.
