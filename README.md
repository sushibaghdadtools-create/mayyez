# MAYYEZ | ميّز — Website

Static website for MAYYEZ, ready for GitHub Pages or any static host. No build step.

## Pages

| File | Page |
|---|---|
| `index.html` | Homepage: hero, live demo, «ميّز لشغلك» quiz, consultation and FAQ. Responsive. |
| `mobile.html` | The phone-tuned version of the homepage. |
| `details.html` | «كل التفاصيل», the secondary page. |
| `demo/index.html` | Standalone live demo page. |

`support.js` is the page runtime (includes React 18, MIT). Keep it next to the HTML files.
`assets/` holds the Kufam fonts and the hero photo.

## Publish on GitHub Pages

1. Create a repository and upload the contents of this folder (not the folder itself) to the root.
2. Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)`.
3. The site appears at `https://<username>.github.io/<repo>/`. For a custom domain, add it under Settings → Pages.

Open the pages through a web server, not by double-clicking the files: browsers block some features on `file://`.

## Editing links

- **Homepage live demo:** in `index.html` and `mobile.html`, search for `dmCfg()`. It holds the Points and Stamps sign-up and merchant links, the merchant PIN and the capability switches.
- **Standalone demo:** edit `demo/config.js`.
- **WhatsApp number:** search for `"whatsapp":{"editor":"text","default":"9647866500095"}` in each HTML file.

## Brand files

`brand/` holds the MAYYEZ logo and wordmark PNGs, including square versions for round profile pictures.
