# Fable AI website

Static landing page for Fable AI. Plain HTML, CSS and JavaScript. No build step.

Files:

- `index.html` — the page
- `style.css` — the styles
- `script.js` — menu, year, download link and source link
- `fable-hero.webp` — hero artwork
- `.nojekyll` — tells GitHub Pages to serve the files as they are

## 1. Set the two links

Open `script.js` and edit the first lines.

```js
const REPO = "huggdggayywdggaw/Fable-AI";
const DOWNLOAD_URL = "https://www.mediafire.com/file/ht6yp4yf3eb7bx4/Fable+AI+v1.zip/file";
const DOWNLOAD_PAGE = "";
const DOWNLOAD_FILE = "Fable AI v1.zip";
const DOWNLOAD_VERSION = "v1";
```

- `REPO` builds the "View the source" link.
- `DOWNLOAD_URL` is the full URL of the zip. The button opens it in a new tab.
  A direct file URL starts the download; a web page URL opens that page.
- If `DOWNLOAD_URL` is empty, the button shows a yellow note instead of a
  broken link. Do not publish the page with an empty value.
- `DOWNLOAD_PAGE` is optional. Leave it empty to hide the "All versions" button.

Use an `https` URL. Test it in a private window before you publish.

## 2. Publish on GitHub Pages

The workflow in `.github/workflows/pages.yml` uploads `docs/` on every push to
`main`.

1. Push the repository with the `docs` folder and the workflow.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push a change to `docs/`, or run the workflow by hand from the **Actions** tab.
5. The URL is `https://<user>.github.io/<repo>/`.

If you prefer no workflow: set **Source** to **Deploy from a branch**, then
branch `main` and folder `/docs`.

## 3. Host the download outside GitHub

GitHub Pages only serves the page. GitHub Releases works, but this site is set
up for an external host.

1. Build the `Release|x64` or `CUDA|x64` target in Visual Studio.
2. Make a folder with the `.exe`, the needed DLLs, `config.ini`, and an empty
   `models` folder. Do not include model files unless their licence allows it.
3. Zip the folder, for example `FableAI-0.9.0-win64.zip`.
4. Upload the zip to your host and copy the direct file URL.
5. Put that URL in `DOWNLOAD_URL` in `docs/script.js`.
6. Write the SHA-256 checksum in your release notes. Users can check it with
   `Get-FileHash .\FableAI-0.9.0-win64.zip -Algorithm SHA256`.

Host choices for a large zip with a direct link:

- **Cloudflare R2** — object storage with a public file URL, no egress fee.
- **Backblaze B2** — object storage, free tier, public bucket URL.
- **Bunny Storage** — object storage plus a CDN.
- **Your own web host** — a folder on your existing server. The cheapest option
  if you already pay for hosting.

Avoid Google Drive and free "file drop" sites for a program download: they show
a viewer page, not a direct file, and they rate-limit large files.

The program is unsigned, so Windows SmartScreen will warn until you sign it
with a code-signing certificate. Say this on the download card, so users are
not surprised.
