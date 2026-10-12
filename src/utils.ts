/** Formats a number as South African Rand, e.g. 240.89 -> "R 240.89" */
export function formatPrice(value: number): string {
  return `R ${value.toFixed(2)}`;
}

/**
 * Parses a price typed by the chef. Accepts "85", "85.5", "85,50" and an
 * optional leading "R". Returns null when the text is not a valid amount
 * (more than two decimals, letters, negative numbers, etc.).
 */
export function parsePrice(raw: string): number | null {
  const cleaned = raw.trim().replace(/^R\s*/i, '').replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return parseFloat(cleaned);
}

export function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
