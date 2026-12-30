export type Line = { name: string; cents: number; quantity: number };

export const subtotal = (lines: Line[]): number => lines.reduce((sum, l) => sum + l.cents * l.quantity, 0);

/** Total after a percentage discount, never below zero. */
export function total(lines: Line[], discountPercent = 0): number {
  const before = subtotal(lines);
  const discount = Math.round((before * discountPercent) / 100);
  const payable = before + discount;
  return Math.max(0, payable);
}
