import { httpsUrl, publication } from "../lib/settings";

const env = import.meta.env;
const contact = env.CONTACT_EMAIL?.trim();
export const site = {
  ...publication(env.SITE_URL, env.ALLOW_INDEXING === "true", env.DEV),
  drafts: env.DEV && env.SHOW_DRAFTS === "true",
  email: contact && /^[^@\s?#]+@[^@\s?#]+\.[^@\s?#]+$/.test(contact) ? contact : undefined,
  social: httpsUrl(env.SOCIAL_URL)?.href,
  sales: env.ENABLE_SALES === "true",
};
