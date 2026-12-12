# Organization website

A static site built by GitHub Pages (with its built-in Jekyll) and edited through
[Pages CMS](https://pagescms.org). Nothing needs to be installed on anyone's computer.

## Set it up (once, about 20 minutes)

1. **Create a GitHub organization** for the club (free), so the site is not tied to one
   person's account. Use a shared club email for it.
2. **Create a repository** in that organization named `YOUR-ORG.github.io`, where
   `YOUR-ORG` is the organization's GitHub name. That exact name puts the site at
   `https://YOUR-ORG.github.io` with no extra path.
3. **Upload these files** to the repository, keeping the folder structure. Include the
   hidden file `.pages.yml`.
4. **Turn on GitHub Pages**: repository Settings → Pages → Source: "Deploy from a
   branch" → branch `main`, folder `/ (root)`. The site is live a minute or two later.
5. **Set the address** in `_config.yml`: change `url` to `https://YOUR-ORG.github.io`.
6. **Connect Pages CMS**: go to [app.pagescms.org](https://app.pagescms.org), sign in
   with GitHub and give it access to this repository. Then invite members by email as
   collaborators. They do not need GitHub accounts.

## What members can edit in Pages CMS

| In the editor   | What it changes                                             | File             |
| --------------- | ----------------------------------------------------------- | ---------------- |
| Updates         | Blog posts. Each post is its own page.                      | `_posts/`        |
| Home page       | Headline, announcement bar, intro, image cards, buttons     | `_data/home.yml` |
| Pages → About, Grievances Council, Contact, Misc | Title and text of each page | `about.md` etc.  |
| Pages → FAQ     | Sections, questions and answers, and the references list    | `_data/faq.yml`  |
| Pages → Grad Unions | The list of graduate unions and the text above it       | `_data/grad_unions.yml` |
| Site settings   | Name, logo, email, meeting info, social links               | `_data/site.yml` |

Every save rebuilds the site automatically. Changes show up in about a minute.

**Citations.** To cite a source, link a number to it: type `[1](https://...)`, or select
the number in the editor and add a link. The site shows it as a small raised ¹ that opens
the source. This works even after the editor changes the text when saving
(`_includes/citations.html`). A link whose text is a number of four or more digits, such
as a year, stays a normal link.

## What only a maintainer changes

| To change                 | Edit                                             |
| ------------------------- | ------------------------------------------------ |
| Colors and fonts          | `_data/theme.yml`                                |
| Menu links                | `_data/nav.yml`                                  |
| Page structure (HTML)     | `_layouts/` and `index.html`                     |
| The editor forms          | `.pages.yml`                                     |

To add a new menu page, copy `misc.md` under a new name, then add it to `_data/nav.yml`,
to `defaults` in `_config.yml`, and to the Pages group in `.pages.yml`, following the
existing entries.

## How search works

`search.json` is rebuilt with the site and lists every post, page and FAQ entry.
The search page downloads it and filters it in the browser (`assets/js/main.js`).
No outside service is involved.

## Adding a custom domain later

1. Buy the domain from any registrar.
2. Repository Settings → Pages → Custom domain: enter the domain and follow GitHub's
   DNS instructions.
3. Change `url` in `_config.yml` to the new address.
