export function getCheckoutKey(storage: Storage, fingerprint: string, createKey: () => string): string {
  const saved = JSON.parse(storage.getItem('rals_checkout_attempt') || 'null');
  const key = saved?.fingerprint === fingerprint && typeof saved.key === 'string' ? saved.key : createKey();
  storage.setItem('rals_checkout_attempt', JSON.stringify({ key, fingerprint }));
  return key;
}
