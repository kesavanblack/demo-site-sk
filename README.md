# SkyVaults static website

The site is built for https://kesavanblack.github.io/demo-site-sk/ on GitHub Pages. The production artifact is the contents of dist. No application server, database, environment variables or secrets are needed. Node 24 and npm are build tools only.

## Local development

1. Run npm install from this folder.
2. Run npm run dev and open the URL with /demo-site-sk/ at the end.
3. Run npm run build, npm test and npm run preview. Start-SkyVaults.cmd also builds and previews on Windows.
4. With Chrome installed, npm run test:browser checks the compiled site at desktop and mobile widths on an isolated static server.

Vite bundles the React UI. scripts/build.mjs renders each known URL to an index.html file at build time. Refreshing a detail page needs no rewrite rule. Static output includes metadata, sitemap.xml, robots.txt and 404.html. All fonts resolve from the system and every graphic is local. Do not open index.html via file:// or publish the uncompiled source directory.

## Publish

In https://github.com/kesavanblack/demo-site-sk/settings/pages set Build and deployment > Source to GitHub Actions. In this checkout run Publish-SkyVaults.cmd. It stages the site changes, commits them on main and pushes to the configured GitHub repository. Check the changes before running it. It never force pushes. Sign in to GitHub if prompted. If Git reports diverging history, reconcile it before retrying.

The workflow in .github/workflows/pages.yml builds on main, verifies all internal links and the compiled UI, and deploys only dist. Monitor https://github.com/kesavanblack/demo-site-sk/actions for errors. The final checks request the published assets and run Chrome at 1440px and 390px against the live site. Run npm run test:browser -- --live to repeat those checks. For a different repository update vite.config.js, scripts/build.mjs, the verification URLs and the publishing script together.

## Forms

Send Enquiry opens WhatsApp with all eight fields. Callback requests and expressions of interest use the visitor's email app. Applicants can supply a resume URL or manually attach a PDF in their email app. They must press Send there. No visitor data is stored by the site. The website cannot confirm delivery or provide shared lead management. Do not put private contact records, application files or API keys into this repository.
