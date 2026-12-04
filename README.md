# HisabDori Privacy Policy Website (`site/`)

Static privacy policy website for **HisabDori** (`com.learncodewithdurgesh.hisab`), ready to host on GitHub Pages for Google Play Console publishing.

## Files

- `index.html` — Bilingual (English & हिन्दी) privacy policy page (English rendered statically by default for Play Console crawlers).
- `styles.css` — Responsive "Ink & Lime" theme matching the HisabDori app, with Light & Dark modes.
- `script.js` — Language switcher (`EN` / `हिन्दी`, also supports `?lang=hi`), theme toggle, and email copy helper.
- `icon.svg` — HisabDori app monogram icon.
- `.nojekyll` — Prevents Jekyll processing on GitHub Pages.

## How to Host on GitHub Pages

### Option 1: Host directly from this repository (Recommended)
A GitHub Actions workflow is included at `.github/workflows/deploy-site.yml` to publish only the `site/` folder.

1. Push this repository to GitHub (on `master` or `main`).
2. Open your repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Run the **Deploy Privacy Policy Site to GitHub Pages** workflow (from the **Actions** tab, or by pushing a commit).
5. Your live HTTPS URL will be:
   `https://<your-github-username>.github.io/<repo-name>/`

### Option 2: Host in a separate public repository
1. Create a new public GitHub repository (for example, `hisabdori-privacy`).
2. Upload the contents of this `site/` folder (`index.html`, `styles.css`, `script.js`, `icon.svg`, `.nojekyll`) to the root of that repository.
3. Go to **Settings** → **Pages**, select **Deploy from a branch** → `main` / `/ (root)`, and click **Save**.
4. Copy the generated `https://...` URL and paste it into **Google Play Console → App content → Privacy policy**.
