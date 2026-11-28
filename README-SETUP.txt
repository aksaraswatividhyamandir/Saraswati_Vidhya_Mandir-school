# A. Kumar Saraswati Vidhya Mandir website starter

This is the first premium, mobile-friendly front-end version of the school website.

## Included
- `index.html`: public homepage
- `about.html`: school introduction
- `admission.html`: admission enquiry form preview
- `portal.html`: school portal landing page
- `admin.html`: admin dashboard visual preview
- `style.css`, `script.js`: shared styling and interactions

## Important safety note
The admission form currently only displays a local preview. It does NOT send, save, or securely store submissions. The admin dashboard is demo-only. Do not use these pages to collect real student data or passwords until a secure backend, staff authentication, role permissions, and backups have been configured.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a new **public** repository, for example `aksvm-school`.
2. Upload all files in this folder to the repository root (not inside an extra nested folder).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for the published URL shown in the Pages section. It will look like `https://YOUR-USERNAME.github.io/aksvm-school/`.

## Next build phase
We should connect a protected backend (for example Google Apps Script + Google Sheets with restricted staff access) before enabling real admission submissions, fee records, attendance, marks, notices, or student logins. Never expose private spreadsheet keys or admin credentials in public JavaScript.
