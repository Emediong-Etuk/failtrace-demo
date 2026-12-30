import { total, type Line } from './cart.js';

/** Orders of $50 or more after discount ship free. */
export const shipping = (lines: Line[], discountPercent = 0): number => (total(lines, discountPercent) >= 5000 ? 0 : 599);
