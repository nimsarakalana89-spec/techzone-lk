# TechZone LK — free static website

This is a static HTML/CSS/JavaScript starter site. It can be hosted free with GitHub Pages.

## Preview on your computer
1. Download and unzip `techzone-lk.zip`.
2. Open the `techzone-lk` folder.
3. Double-click `index.html` to open it in your browser.

## Publish free with GitHub Pages
1. Sign in to GitHub or create a free account at https://github.com/.
2. Create a new **public** repository named `techzone-lk`.
3. Upload `index.html`, `style.css`, `app.js`, `devices.js`, and this README to the repository root.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then press **Save**.
7. Wait for GitHub Pages to publish. The site URL will appear in the Pages section.

## Add a device
Edit `devices.js` and add an object to `TECHZONE_DEVICES`. Keep each `id` unique.
Fields: `id`, `name`, `brand`, `type`, `icon`, `chip`, `ram`, `storage`, `display`, `notes`.
Allowed types used by the filters: `Phone`, `Laptop`, `Tablet`, `CPU`, `GPU`.

## Important data note
The included catalog is a starter sample, not a complete live product database. Exact specifications can vary by model number, generation, region and configuration. Verify information against manufacturer documentation before publishing. GitHub Pages hosts static files; it does not provide a private database or server-side admin login. A real admin system or protected database would need a backend service.

## Free hosting
GitHub Pages: https://pages.github.com/
