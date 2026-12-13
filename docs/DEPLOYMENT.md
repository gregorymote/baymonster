# Cloudflare Workers Static Assets

**Indexing is off by default.** For a public launch, confirm ownership of the domain, set `SITE_URL` to its full HTTPS origin without a path, set `ALLOW_INDEXING=true` and rebuild. Check that the homepage source contains `index, follow` and the correct canonical. Without both settings pages retain `noindex`. The 404 always stays out of search.

## Check locally

Run `npm ci`, `npm run check`, `npm test`, `npm run build` and `npm run preview:cloudflare`. Use the printed local address. Verify the homepage, archive, About, shop, and an unknown path. The latter should return the site’s 404 page with HTTP status 404.

[wrangler.jsonc](../wrangler.jsonc) serves only `dist/` with `not_found_handling` set to `404-page`. Astro generates `dist/404.html`. No runtime Worker or adapter is needed. See [Cloudflare’s Astro guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) and [static HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/).

## Release only with owner approval

1. Confirm the Cloudflare account, Worker name and intended public hostname. Keep all preview environments on the defaults in [.env.example](../.env.example). A noindex preview is still publicly accessible if deployed.
2. Apply settings as **build-time** environment variables or in a local ignored `.env`. A configured production origin adds canonicals, sharing URLs and `/sitemap.xml` to the static build. Development never emits those. Keep `ENABLE_SALES=false` until the [sales checklist](CONTENT_GUIDE.md#enable-sales) is complete.
3. Run the local checks again with release settings. Review `dist/index.html` and `dist/sitemap.xml`. Check the domain and confirm only public routes appear.
4. For a manual release, authenticate using `npx wrangler login`, confirm the account with `npx wrangler whoami`, then run `npx wrangler deploy` from this directory. Alternatively configure Workers Builds with Node 24, build command `npm run build` and deploy command `npx wrangler deploy`. Choose a deployment branch deliberately.
5. Connect the approved custom domain in the Worker’s Domains & Routes settings. Verify HTTPS, unknown paths, robots metadata, social image and sitemap on the actual domain. Optionally submit the sitemap in Google Search Console after ownership verification.

Changes to environment values, content or assets require a fresh build and deployment. Restore a known good release by rebuilding and deploying the previous source with its matching configuration.
