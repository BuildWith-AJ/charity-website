# Organisation Name Website

Two-page charity website built with HTML, CSS and vanilla JavaScript. No build step.

## Run it locally

1. Open the folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
   (Opening `index.html` directly in a browser also works.)

## Files

```
index.html          Home page (all sections)
impact.html         Our Impact page
css/tokens.css      Colours, fonts, spacing (edit here to restyle)
css/base.css        Reset, typography, layout helpers
css/components.css  Buttons, header, cards, accordion, form, footer
css/sections.css    Layouts for individual sections
js/config.js        Donate link setting
js/main.js          Menu, scroll reveal, form, donate links
assets/images/      Photos (replace these)
DESIGN_SYSTEM.md    Visual rules
TESTING_CHECKLIST.md
```

## Setup tasks

### 1. Set the donate link
Open `js/config.js` and replace the placeholder `donateUrl` with the administrator's DM link. Every Donate Now button on both pages uses it.

### 2. Connect the contact form (Formspree)
Create a form at formspree.io, then paste its URL into `data-endpoint` on the `<form id="contact-form">` tag in `index.html`. Until then, submitting shows a "not connected" message.

### 3. Replace the photos
Replace each file in `assets/images/`, keeping the same file name (use `.jpg`). Each placeholder shows its size.

| File | Used for | Size |
|---|---|---|
| `hero.jpg` | Home hero | 1600 x 900 |
| `about.jpg` | About section | 900 x 1125 |
| `campaign-1.jpg` to `campaign-3.jpg` | Campaign cards | 900 x 675 |
| `impact-hero.jpg` | Impact page hero | 1600 x 700 |
| `impact-1.jpg` to `impact-4.jpg` | Recipient photos | 1000 x 750 |

Compress photos before adding them (Squoosh or TinyPNG) so each stays under about 250 KB.

### 4. Replace the demo content
Search the project for these and replace:

- `Organisation Name` (header, footer, titles, descriptions)
- `info@example.org`
- Social links in the footer (currently the platforms' home pages)
- Stats, campaigns, recipients, testimonials and FAQ answers. All are demo content, marked with comments in the HTML.
- Delete the two `demo-note` lines once content is verified.

## Deploy

Upload the whole folder to Netlify (drag and drop), Cloudflare Pages or GitHub Pages. No settings are needed.
