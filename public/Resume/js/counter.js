export function formatCounter(target, suffix, progress) {
  const p = Math.min(1, Math.max(0, progress));
  return `${Math.round(target * p)}${suffix}`;
}
