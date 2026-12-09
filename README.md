# Val Tham — The Paideia Journal

A standalone, magazine-style portfolio for the SNF Paideia Fellows Program. It uses HTML5, CSS and vanilla JavaScript, with local photographs, local document previews and locally hosted, openly licensed fonts.

**This website does not depend on ChatGPT, a ChatGPT subscription, a conversation, a login, an API, a database or a server application.** Keep a copy of this folder and your GitHub repository. You can edit and host it independently. No installation, package manager, compilation, site generator or custom build workflow is needed.

## Start here

1. Extract the ZIP.
2. Open `index.html` in your browser to review the site.
3. Upload the **contents** of this folder to the root of a GitHub repository. `index.html` must sit at the repository root, rather than inside an extra enclosing folder.
4. Enable GitHub Pages using the instructions below.

No custom domain has been configured. There is intentionally no `CNAME` file, hardcoded domain, redirect or canonical URL.

## File guide

| File or folder | What to edit |
| --- | --- |
| `index.html` | Homepage, introduction, featured photograph and archive cards |
| `journey.html` | Journey overview, original journey PNG link and reflection |
| Other root-level `.html` files | One artifact and its original reflection per page |
| `assets/css/site.css` | Shared typography, colours, spacing and responsive layouts |
| `assets/js/site.js` | Category filters, scroll-reveal animations and reduced-motion support; no navigation depends on it |
| `assets/images/` | Optimized photographs, flattened slide images and thumbnails |
| `assets/fonts/` | Cormorant Light and Light Italic TTF fonts, plus Dancing Script and Manrope WOFF2 fonts with their SIL licenses |
| `documents/` | The five original PDFs approved for full reading |
| `.nojekyll` | Keeps this plain static site out of Jekyll processing |

All internal links use relative paths, so the same files work at `https://USERNAME.github.io/REPOSITORY/`, at a user site, or at a future custom domain. Filenames are lowercase and case-sensitive.

The font inspiration images are references, not bundled commercial font files. Cormorant Light supplies the slender editorial headings, its genuine Light Italic supplies the flowing emphasis, Dancing Script supplies the Polaroid captions, and Manrope supplies body and navigation text. These are local font files distributed with their licenses. Heading emphasis uses the actual italic font file, rather than browser-generated slant. All bundled font families are free under the SIL Open Font License; no font purchase, paid licence or font subscription is required. There are no Google Fonts requests or other external font dependencies.

## Publish using GitHub Pages

1. Sign in to GitHub and create a public repository, for example `paideia-portfolio`. A project repository can use this name; it does not have to be `USERNAME.github.io`.
2. Choose **Add file → Upload files** and upload this folder's contents, including its subfolders. Commit to `main`. GitHub Desktop is an alternative if uploading directories in your browser is awkward.
3. Check that `index.html`, `README.md` and the `assets` folder appear at the repository's top level. If your upload tool omitted `.nojekyll`, use **Add file → Create new file**, name it `.nojekyll`, and save it with a blank line.
4. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
5. Wait for GitHub to finish publication and use the URL shown on the Pages settings screen, usually `https://USERNAME.github.io/paideia-portfolio/`.

GitHub Free supports Pages from public repositories. A public repository also exposes its source files, including files that are not linked from the homepage. GitHub's hosting may run its own deployment job; this site requires no custom Actions workflow or build step.

Official guide: <https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site>

## Connect a Namecheap domain later

**Do this only after purchasing the domain and explicitly deciding to connect it.** These are instructions, not settings already applied to the site. Use your actual domain and GitHub username in place of the examples.

1. Confirm the default GitHub Pages URL works first. GitHub recommends verifying domain ownership under your account's Pages settings before adding a custom domain; follow its generated TXT-record instructions if you verify it.
2. In the repository's **Settings → Pages → Custom domain**, enter your chosen domain and save. With branch-based publication, GitHub creates a root `CNAME` file containing that hostname. Preserve that file in future updates once you intentionally enable the domain.
3. In Namecheap, go to **Domain List → Manage → Advanced DNS → Host Records**. These steps apply when Namecheap manages your DNS; if you use other nameservers, edit records at that DNS provider instead.
4. For an apex domain such as `example.me`, add these records. Use Automatic TTL if available.

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `USERNAME.github.io` |

The CNAME target is your GitHub user hostname, **without** `https://` or a repository path. Remove parking or forwarding records that conflict at `@` or `www`. Preserve unrelated email and verification records. Do not create wildcard records for this setup. Optional IPv6 records are listed in GitHub's current guide; they are not necessary for the IPv4 setup above.

Add the domain in GitHub before changing DNS. Allow time for DNS propagation, then check the domain status in GitHub Pages.

Official references:

- <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>
- <https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-do-i-link-my-domain-to-github-pages/>

## Enable HTTPS

GitHub Pages supports HTTPS on its default URLs and correctly configured custom domains. In **Settings → Pages**, enable **Enforce HTTPS** when available. For a new domain, wait until DNS verification and certificate provisioning finish; this option may not become available immediately. You do not need to buy a separate Namecheap SSL certificate for GitHub Pages hosting.

Check that your site opens with `https://` and that internal pages, images, fonts and PDFs load. This site uses relative asset paths, avoiding HTTP mixed-content requests.

Reference: <https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https>

## Preview locally

**Without installing anything:** double-click `index.html`. Normal page links, photographs, the filters and documents use local relative paths. Some browsers restrict local web fonts under `file://`; a local HTTP server reproduces hosted font behaviour more faithfully.

**Optional if Python 3 is already installed:** open a terminal in this folder and run:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000/`. Stop the server with Ctrl+C. This is a development preview only; Python is not part of deployment or the published site. An existing editor's static preview feature is another option.

## Maintain the website

### Change writing

Open the relevant HTML file in a plain-text editor. The main text is inside `<main id="main">`; artifact descriptions are inside `<section class="article-copy">`. Change text between tags, preserve the tags, and save. Use `&amp;` for a literal ampersand when editing HTML. Descriptions have been preserved; the homepage uses excerpts. The journey reflection's closing passage was updated to reflect completed Pro Seminar III and Café Paideia engagement.

### Replace a photograph

Put the replacement in `assets/images/` and update its HTML `src` and meaningful `alt` text. Reusing the filename avoids changing links. Use lowercase, hyphenated filenames. JPEG is suitable for photographs; around 1600–2000 pixels on the longest edge is generally sufficient here. Keep original full-resolution images in your private files, outside the public repository. Match image proportions when replacing a homepage photograph, or adjust `object-position` in the stylesheet.

### Add an artifact

1. Copy an existing artifact HTML file and rename it, for example `new-experience.html`.
2. Update its `<title>`, heading, category, subtitle, image, description, document link and related-story links.
3. In `index.html`, copy an `<article class="story" data-category="…">` block inside `<div class="grid">` and update the card. Use one of the existing category names so the filters work immediately.
4. If it belongs in the journey overview, add its station in `journey.html` too.
5. Add only the assets intended for public release. Test the new link before committing.

### Change visual styling

Edit the reusable variables at the top of `assets/css/site.css`. Responsive breakpoints for tablets and phones are at the bottom. Use the existing classes to keep pages consistent. The same header and footer are repeated in each HTML file intentionally, so navigation changes should be applied to all pages; there is no template compiler to run.

### Publish updates

Upload the changed files to GitHub and commit to `main`, or commit and push using a Git editor. Pages republishes from that branch. Refresh the live site after deployment completes. Keep a local backup and use Git history to recover previous versions.

## Public-file boundary

Included for full reading: dialogue topics, braided essay, Philadelphia photo essay, Book Haven presentation and original personal narrative.

The student-letter artifact contains **only** a flattened first-slide image and the approved group photograph. The full student-letter presentation and raw student letters are absent. The funding report is represented **only** by a deliberately unreadable, 70-pixel first-page raster; it has no link. The original funding report is absent. Disabling clicks alone would not protect a full document, which is why it is not shipped.

No credentials, private source summaries, development scripts, conversation exports, hosting-service configuration, temporary download links or subscription-dependent assets are in this folder. Images retain their pixels but are recompressed for web use. Every file here should be treated as publicly readable.

## Validation and known limits

See `VALIDATION.md` for the checks performed and the limitations of this development session. External visits are optional: the Book Haven link points to that separate project, and this README links to deployment documentation. Neither is a runtime dependency of the portfolio.

The website has not been deployed to a GitHub account in this session. No custom domain has been attached or configured. After publication, check the site on a desktop browser and a phone before submitting the archive link.
