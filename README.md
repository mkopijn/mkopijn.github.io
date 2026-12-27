# Mugesh Prithiv — Phase 09 public release

Target repository: `mkopijn/mkopijn.github.io`.
Target website: https://mkopijn.github.io/ (not live until deployment succeeds).

## Privacy
- Public resume preview and download are enabled for production. The included two-page PDF was redacted to remove the phone and personal email, including their link annotations. The original private PDF is not included.
- Direct contact links are removed. EmailJS and the approved public professional profiles are retained. EmailJS identifiers in `.env.production` are browser-visible by design; do not add private keys or passwords.
- Personal photos and project assets are included as approved. The five workflow illustrations are not application screenshots.

## Deployment
1. On GitHub, create the PUBLIC repository `mkopijn.github.io` under `mkopijn`. Leave it empty (no README, license or gitignore). If already present, do not overwrite it.
2. Extract this ZIP into a new directory. In PowerShell from its root, run `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\publish.ps1`. Authenticate with GitHub if Git requests it. The script refuses a nonempty remote and does not force push.
3. Go to repository Settings > Pages > Build and deployment > Source and select GitHub Actions. In Actions, open `Deploy portfolio to GitHub Pages` and run the workflow on main. A push may trigger a first run before Pages is enabled; rerun after enabling it.
4. Inspect the build and deployment jobs. Do not bypass a failed gate. The workflow installs dependencies, runs tests, lint, npm audit (high/critical), build and publication checks before deploying the dist artifact.
5. Verify https://mkopijn.github.io/ in a private window. Check mobile view, resume preview/download, links and EmailJS delivery. Configure provider-side allowed origins and a fixed recipient in EmailJS. No live test email is sent by the workflow.

## Local checks
`npm ci`, `npm test`, `npm run lint`, `npm audit --audit-level=high`, `npm run build`, `node scripts/verify-public-build.mjs`, `npm run preview`.

Phase 08 local checks were confirmed by the owner. Phase 09 source-level unit tests were executed in the assistant environment. GitHub repository creation, push, build workflow execution and public-site verification were not completed here: the connected GitHub tools reported the target repository inaccessible or missing and do not provide repository creation or Pages settings actions.
