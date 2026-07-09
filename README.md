# WingShift Website

This is a deploy-ready Next.js website for WingShift.

## Correct GitHub structure

When uploaded to GitHub, the repo root should show:

- app/
- public/
- package.json
- next.config.js
- README.md
- .npmrc
- .nvmrc

Do not upload only the ZIP. Extract it first and upload the contents of this folder.

## Deploy to Vercel

1. Upload these files to GitHub.
2. Go to Vercel.
3. Add New Project.
4. Import the GitHub repository.
5. Click Deploy.

## Update app store links

Open `app/page.js` and replace:

```js
const APP_STORE_URL = '#';
const GOOGLE_PLAY_URL = '#';
```

with your real App Store and Google Play links when available.
