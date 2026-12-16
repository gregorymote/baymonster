# Publishing Bay Monster

[baymonster.org](https://baymonster.org/) runs on Cloudflare Workers Static Assets. [wrangler.jsonc](../wrangler.jsonc) binds the root domain to `bay-monster` and serves only `dist/`. A [separate Worker](../wrangler.www.jsonc) permanently redirects `www.baymonster.org` to the same path and query on the HTTPS root domain. Both Workers disable `workers.dev` and version preview URLs.

## GitHub Actions

The [workflow](../.github/workflows/site.yml) checks pull requests into `main`, runs tests, builds the production site and validates both Wrangler configurations. Pushes to `main` also publish both Workers after these checks pass. To publish the latest commit again, open [Actions](https://github.com/gregorymote/baymonster/actions/workflows/site.yml) and choose **Run workflow** on `main`.

Publishing requires two [Actions secrets](https://github.com/gregorymote/baymonster/settings/secrets/actions). If either is missing, the workflow reports a warning and skips publishing. Check the **Publish to Cloudflare** step to confirm a release.

- `CLOUDFLARE_ACCOUNT_ID` identifies the account owning the domain.
- `CLOUDFLARE_API_TOKEN` is a dedicated deployment token. Follow [Cloudflare’s GitHub Actions instructions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) using **Edit Cloudflare Workers**, limited to the owning account and the `baymonster.org` zone. Keep its value in GitHub Secrets.

## Manual release

Wrangler uploads the local build, including changes you have yet to commit. Review the working tree before building. Use Node 24.10 or newer in the 24.x line. Run `npm ci` on a fresh checkout or after dependency changes.

From the repository root, confirm the Cloudflare account owns the domain. Use `npx wrangler login` if signed out.

```sh
npx wrangler whoami
npm run check
npm test
SITE_URL=https://baymonster.org ALLOW_INDEXING=true npm run build
npx wrangler deploy --dry-run
```

These settings apply at build time. You can also keep them in an ignored local `.env`. A fresh checkout defaults to search indexing off. Before publishing, check `dist/sitemap.xml` for the intended public URLs. To inspect the build locally, run `npm run preview:cloudflare`, open the printed address and stop the preview with Ctrl+C.

When ready to publish, run the following from the same directory.

```sh
npx wrangler deploy
npx wrangler deploy --config wrangler.www.jsonc
```

Check [the homepage](https://baymonster.org/), the signup form, the evidence links and [the sitemap](https://baymonster.org/sitemap.xml) over HTTPS. Public pages should have the correct canonical URL and `index, follow`. An unknown path should serve the custom 404 page with status 404 and `noindex`.

Rebuild before each deployment, including when changing environment settings. To restore an earlier release, rebuild and deploy its source with its matching settings.

See Cloudflare’s guides to [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) and [static HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/).
