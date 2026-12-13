# Bay Monster

An independent fictional investigation of the back bays of Ocean City, NJ. Built with Astro 7, TypeScript and static HTML. The default build shows sample garments, keeps checkout off and asks search engines to skip indexing.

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
npm run build
npm run preview
```

The output is in `dist/`. To repeat the browser checks, run `npm run test:browser` in another terminal with Chrome installed and the default prelaunch preview running. Set `PREVIEW_URL` for a different port and `SCREENSHOTS` for an optional output directory. The browser checks assume an empty public archive, no public links and indexing off.

## Edit and launch

- [Content guide](docs/CONTENT_GUIDE.md) covers [page copy](src/data/copy.ts), [evidence](src/content/evidence/) and [merchandise](src/data/products.ts).
- [Owner checklist](docs/LAUNCH_INPUTS.md) lists the decisions and materials still needed.
- [Deployment](docs/DEPLOYMENT.md) covers Cloudflare and **turning indexing on**.
- [Illustrations](docs/ILLUSTRATIONS.md) records the image prompts and source files.

The lockfile includes an override for the CSS parser used by SVGO. Review it when upgrading Astro or SVGO.
