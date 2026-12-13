export function httpsUrl(input?: string) {
  if (!input || !/^https:\/\/[^/\s]/i.test(input) || /[\s\\]/.test(input)) return;
  try {
    const url = new URL(input);
    if (url.hostname && !url.username && !url.password) return url;
  } catch {
    return;
  }
}

export function publication(input: string | undefined, allowIndex: boolean, dev: boolean) {
  const url = httpsUrl(input);
  const origin = !dev && url && url.href === url.origin + "/" ? url.origin : undefined;
  return { origin, indexed: Boolean(origin && allowIndex) };
}

export interface Sale {
  status: "preview" | "available" | "sold-out";
  price?: number;
  currency?: string;
  checkoutUrl?: string;
}

export function checkout(item: Sale, enabled: boolean) {
  if (!enabled || item.status !== "available" || !Number.isFinite(item.price) ||
      !item.price || item.price < 0 || !/^[A-Z]{3}$/.test(item.currency ?? "")) return;
  return httpsUrl(item.checkoutUrl)?.href;
}
