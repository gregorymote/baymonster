import { httpsUrl, publication } from "../lib/settings";

const env = import.meta.env;
const contact = env.CONTACT_EMAIL?.trim();
// Public ID from the crewneck embed. An explicit empty override shows the preview.
const formId = (env.EMAILOCTOPUS_FORM_ID ?? "6773ad4a-f8f0-11f1-a0a7-cdda33a68ad1").trim();
if (formId && !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(formId)) {
  throw new Error("EMAILOCTOPUS_FORM_ID should be the public data-form ID from the inline form.");
}
export const site = {
  ...publication(env.SITE_URL, env.ALLOW_INDEXING === "true", env.DEV),
  drafts: env.DEV && env.SHOW_DRAFTS === "true",
  email: contact && /^[^@\s?#]+@[^@\s?#]+\.[^@\s?#]+$/.test(contact) ? contact : undefined,
  formId,
  social: httpsUrl(env.SOCIAL_URL)?.href,
};
