# Bay Monster

[baymonster.org](https://baymonster.org/) is a static Astro 7 and TypeScript site hosted on Cloudflare. The homepage uses the real EmailOctopus crewneck form, including in local previews. Search indexing is enabled on the live site and off by default on a fresh checkout.

## Run locally

Use Node 24.10 or later in the 24.x line and npm. With nvm, run `nvm install` in this directory first.

```sh
npm ci
npm run dev
```

Open the local URL in the terminal, normally [localhost:4321](http://localhost:4321). No credentials or environment file are required. Use Ctrl+C for a foreground server. For a background server use `npm run dev -- stop` or `npm run preview -- stop`.

## Verify

```sh
npm run check
npm test
SITE_URL= ALLOW_INDEXING=false npm run build
npm run preview
```

The output is in `dist/`. To repeat the browser checks, run `npm run test:browser` in another terminal with Chrome installed and the default prelaunch preview running. Set `PREVIEW_URL` for a different port and `SCREENSHOTS` for an optional output directory. The checks cover the theories, marked photographs, newspaper clipping, crewneck preview and navigation with and without JavaScript.

## Edit and publish

- [Manage the mailing list](docs/CONTENT_GUIDE.md#crewneck-mailing-list). For an offline preview with signups disabled, set `EMAILOCTOPUS_FORM_ID=` in `.env` before building.
- [Content guide](docs/CONTENT_GUIDE.md) covers [page copy](src/data/copy.ts), [the fictional clipping](src/data/clipping.ts), [evidence](src/content/evidence/) and [crewnecks](src/components/Crewnecks.astro).
- [Owner checklist](docs/LAUNCH_INPUTS.md) lists the decisions and materials still needed.
- [Deployment](docs/DEPLOYMENT.md) covers GitHub Actions, Cloudflare credentials, the www redirect and manual releases.
- [Illustrations](docs/ILLUSTRATIONS.md) records the image prompts and source files.

The lockfile includes an override for the CSS parser used by SVGO. Review it when upgrading Astro or SVGO.
