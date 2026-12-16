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
