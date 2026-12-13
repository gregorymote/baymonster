# Editing Bay Monster

Start `npm run dev`, open the local link and save changes in a text editor. Most edits refresh automatically. Restart the server after changing environment settings.

## Words and artwork

| To change | Edit |
| --- | --- |
| Headlines, paragraphs, questions, theories, captions, link labels, page descriptions | [src/data/copy.ts](../src/data/copy.ts) |
| Crewneck name, description, images, colors and sale details | [src/data/products.ts](../src/data/products.ts) |
| Individual records | One JSON file per entry in [src/content/evidence](../src/content/evidence/) |
| Email and social link | Copy `.env.example` to `.env` and fill in `CONTACT_EMAIL` and/or `SOCIAL_URL` (HTTPS). Empty values omit the links. |
| Web badge | [public/badge.svg](../public/badge.svg). Run `node scripts/share-image.mjs` to refresh the sharing graphic and check the lettering. |
| Illustrations | [src/assets/brand](../src/assets/brand/). Keep the three theories in fish, portal, boat order to match the artwork. |

In the copy file, change the words between double quotes. Keep the commas and brackets. Each paragraph is a separate string. Each question and answer is a pair. The hero switches from `preview` to `selling` when checkout becomes available.

## Add a photograph

1. Put an approved web copy of the original in `src/assets/evidence/`. Keep all relevant context in frame. Remove any sensitive metadata before adding the file. Only use real bay photographs with permission.
2. Edit a matching draft or copy its JSON file. Use a unique permanent `id` and lowercase hyphenated `slug`. Match the filename to the slug. The disturbance needs a wake with its likely source visible, the formation needs protruding marsh grass, and the absence needs calm water.
3. Replace `"image": null,` with a block like the following. Replace every example value before publishing. Dates use YYYY-MM-DD.

```json
"image": "../../assets/evidence/your-file.jpg",
"imageAlt": "Describe what the photograph shows.",
"imageDescription": "Write a short factual caption.",
"credit": "Approved public credit",
"permissionNote": "Record whose image this is and why we may publish it.",
"publishedAt": "YYYY-MM-DD",
```

4. Add `locationLabel`, `capturedAt` and `sourceUrl` only when known. The capture date is separate from the publication date. The permission note stays out of rendered pages but is in source control. Keep sensitive correspondence elsewhere. Link to the source and include any required attribution in the credit.
5. Update `interpretation` and `ordinaryExplanation` to fit the picture. Lower `sortOrder` numbers come first. Up to three entries marked `featured` appear on the homepage.
6. Set `publicationStatus` to `"published"` locally to inspect the real photo at `/evidence/your-slug/`. Check its caption, credit, and archive card. Run `npm run check` and `npm run build` before releasing. Revert to `"draft"` if it is not ready.

To preview the sample writing, set `SHOW_DRAFTS=true` in `.env` and restart development. Drafts show a neutral placeholder and a “Draft example” label, even with an image path. Static builds always omit their records. A published record with missing required metadata is skipped with a warning in development and stops the production build. Keep unknown draft fields absent and the draft image null until its path is valid.

## Enable sales

1. In [products.ts](../src/data/products.ts), replace the sample imports with confirmed garment photos under `src/assets/products/`. Edit the literal alt text and captions. The first photo also appears on the homepage. Set `imageKind` to `"product"`.
2. Update the description, actual embroidery method, `colorOptions` and `sizeOptions`. Add `price` as a positive number in major currency units, `currency` as a three-letter uppercase code and `fulfillment` as plain text covering lead time, shipping, returns and exchanges. Review the shop description in `copy.ts`.
3. Set `checkoutUrl` to the full HTTPS hosted product or payment URL. The provider must handle all available size and color selections, inventory and payment confirmation. The optional variants data is reserved for future use. There are no on-site selectors.
4. Test the hosted flow in the provider’s test environment. Verify variants, total, fulfillment, customer support and cancellation before accepting payments. Use the approved live link for release.
5. Set `CONTACT_EMAIL` and `ENABLE_SALES=true` in the build environment and change `status` to `"available"`. Rebuild. Check the displayed price, disclosure, contact and link destination. Leave private keys with the provider.
6. For a sellout, set `status` to `"sold-out"` and rebuild. To pause sales, disable the hosted offer too, set `ENABLE_SALES=false` and rebuild. Revisit the preview copy before returning to `"preview"`.
