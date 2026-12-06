# CorePlan portfolio
A one-page independent personal portfolio for Jemimah Kapusana. Inspired by the original icetana project styling. No build tools needed.

## Update an existing GitHub Pages repository
Upload all extracted files into the existing `coreplan-portfolio` repository root, replacing existing files with matching names. Commit to main. The new failure-demo.webp file is required. No Pages settings changes are needed if the site is already published.

## Publish on GitHub Pages
1. On GitHub, create a new repository called `coreplan-portfolio`, set it to Public. Do not change the old icetana repository.
2. Extract the ZIP and upload the files inside it to the root of the new repository (not the ZIP itself or an enclosing folder). Commit the changes to `main`.
3. Go to Settings > Pages. Under Build and deployment, select Deploy from a branch, then `main` and `/ (root)`, and Save.
4. Open the link GitHub displays. Test the menu, résumé PDF, mobile layout and optional interactive demo before sending it to anyone.

## Before publishing
- The public PDF intentionally includes email and city only (no mobile number or suburb). Confirm the public email is acceptable.
- Verify the employer name/dates and qualification status from your records. The supplied résumé lists Etan healthcare as current. Diploma is planned for 2027, not yet listed as in progress. The course overview is selected topics, not a transcript.
- The ML exploration uses a third-party model/demo; the screenshot is credited to the third-party demo and the dataset is synthetic milling-machine data. No personal experimental results have been claimed. Try the demo yourself before outreach. It may not load if the external host is unavailable or blocks embedding. The site also provides an external fallback link. 
- Source links are included in the page. Personal claims and wording should be reviewed by Jemimah before sending.

## Files
- `index.html`: content and SVG illustrations
- `styles.css`: responsive design and animation
- `script.js`: menu, reading progress, lazy-load demo
- `jemimah-kapusana-resume.pdf`: public-safe résumé
- `failure-demo.webp`: supplied screenshot of third-party model output
- `.nojekyll`: serve static files as-is (optional for this site)

Google Fonts are used if accessible, with local system font fallbacks. No dependencies are required to open the site locally.
