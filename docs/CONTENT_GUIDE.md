# Editing Bay Monster

Start `npm run dev`, open the local link and save changes in a text editor. Most edits refresh automatically. Restart the server after changing environment settings.

## Words and artwork

| To change | Edit |
| --- | --- |
| Headlines, paragraphs, questions, theories, captions, link labels, page descriptions | [src/data/copy.ts](../src/data/copy.ts) |
| Fictional newspaper masthead, issue, headline and article | [src/data/clipping.ts](../src/data/clipping.ts). The headline links to the standalone story below the photographs on the homepage. Keep the link in sync with the article filename. |
| Crewneck preview and mailing list | [copy.ts](../src/data/copy.ts) contains the words. [Crewnecks.astro](../src/components/Crewnecks.astro) controls the crop and layout. |
| Individual records | One JSON file per entry in [src/content/evidence](../src/content/evidence/) |
| Email and social link | Copy `.env.example` to `.env` and fill in `CONTACT_EMAIL` and/or `SOCIAL_URL` (HTTPS). Empty values omit the links. |
| Web badge | [public/badge.svg](../public/badge.svg). Run `node scripts/share-image.mjs` to refresh the sharing graphic and check the lettering. |
| Illustrations | [src/assets/brand](../src/assets/brand/). Each theory’s `illustration` in `copy.ts` selects `fish`, `boat` or `portal`. |

In the copy file, change the words between double quotes. Keep the commas and brackets. Each paragraph is a separate string. Each question and answer is a pair. The fictional newspaper story is independent of the photo records.

## Crewneck mailing list

The homepage loads the real EmailOctopus form, including on localhost. Submissions go directly to EmailOctopus. Edit the field label, submit button and success message in the [inline form editor](https://help.emailoctopus.com/article/33-forms). The heading, introduction and privacy text are in [copy.ts](../src/data/copy.ts).

The public form ID is in [site.ts](../src/data/site.ts). To switch forms, set `EMAILOCTOPUS_FORM_ID` to the new embed’s `data-form` value. To disable the embed and show the inactive preview, set `EMAILOCTOPUS_FORM_ID=` in `.env` or the build environment. Removing that override restores the real form. Restart development or rebuild after changes. No API key is needed.

Before launch, verify the sender, [double opt-in](https://help.emailoctopus.com/article/36-how-to-edit-double-opt-in), confirmation and unsubscribe with an address you control. Use the list only for the crewneck announcement. When sales open, replace the signup in [Crewnecks.astro](../src/components/Crewnecks.astro) with the direct Shopify link.

## Current photographs

The owner took all three photographs. Camera originals stay in the local context folder. The 1800 × 2400 WebP copies under `src/assets/evidence/` preserve the full image and omit camera metadata. Capture dates come from the originals. Each public caption reads “Photo by unbiased Ocean City homeowner”. No street or GPS information is published in the record text.

| Theory | Original | Editable record |
| --- | --- | --- |
| An undiscovered animal | IMG_2071.HEIC | [The marsh area thing](../src/content/evidence/the-blind-spot.json) |
| Ordinary bay activity | IMG_2084.HEIC | [The wake](../src/content/evidence/the-shortcut.json) |
| An interdimensional visitor | IMG_2975.HEIC | [The waterline](../src/content/evidence/the-waterline.json) |

## Link theories and mark details

The cryptid joke lives in the optional `note` in [The waterline](../src/content/evidence/the-waterline.json). Edit its heading and paragraphs there. You can add the same kind of note to any record between its theory and ordinary explanation.

In [copy.ts](../src/data/copy.ts), each item in `home.possibilities` has a title, summary and `slug`. Match the slug to a published record to make the whole theory clickable. The record uses the same theory heading, followed by the observation, interpretation and ordinary explanation from its JSON file. You can change a photo title without changing its permanent URL.

To move a circle, edit the record’s `detail.x` and `detail.y`. Both are percentages of the full frame measured from the left and top edges. For example, `x` of 25 and `y` of 50 marks a point a quarter of the way across and halfway down. The 8× enlargement follows that point automatically. Position its center with `lensX` and `lensY` (21–79). Leave room around it and check that it clears the small circle on mobile. Update `observation` to describe where to look. Remove the entire `detail` object to show a plain photo. The original files are unchanged.

## Add a photograph

1. For an HEIC, first export a correctly oriented WebP or JPEG in sRGB without location metadata. Put an approved web copy of the original in `src/assets/evidence/`. Keep all relevant context in frame. Remove any sensitive metadata before adding the file. Only use real bay photographs with permission.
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

4. Add `locationLabel`, `capturedAt` and `sourceUrl` only when known. The capture date is separate from the publication date. The permission note stays out of rendered pages but is in source control. Keep sensitive correspondence elsewhere. For licensed images, include `license`, `licenseUrl`, `sourceUrl` and any `changes`. Use the published entries as examples.
5. Update `interpretation` and `ordinaryExplanation` to fit the picture. Lower `sortOrder` numbers come first. All published entries appear in the homepage Evidence section.
6. Set `publicationStatus` to `"published"` locally to inspect the real photo at `/evidence/your-slug/`. Check its caption, credit, and homepage card. Run `npm run check` and `npm run build` before releasing. Revert to `"draft"` if it is not ready.

To preview the sample writing, set `SHOW_DRAFTS=true` in `.env` and restart development. Drafts show a neutral placeholder and a “Draft example” label, even with an image path. Static builds always omit their records. A published record with missing required metadata is skipped with a warning in development and stops the production build. Keep unknown draft fields absent and the draft image null until its path is valid.
