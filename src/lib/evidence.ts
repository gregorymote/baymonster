import { getCollection, type CollectionEntry } from "astro:content";
import { site } from "../data/site";

export type RecordData = CollectionEntry<"evidence">["data"];

const required = ["image", "imageAlt", "imageDescription", "publishedAt", "credit", "permissionNote"] as const;

function visible(record: RecordData) {
  if (record.publicationStatus === "draft") return site.drafts;
  const missing = required.filter(key => !record[key]);
  if (!missing.length) return true;

  const message = `Evidence "${record.slug}" needs ${missing.join(", ")} before publication. Add the missing fields or set publicationStatus to "draft".`;
  // Let other local pages keep working while the author finishes this entry.
  if (!import.meta.env.DEV) throw new Error(message);
  console.warn(message);
  return false;
}

export async function records() {
  const collection = await getCollection("evidence");
  return collection.map(entry => entry.data).filter(visible)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id));
}
