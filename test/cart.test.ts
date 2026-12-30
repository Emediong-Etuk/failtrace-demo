import { describe, expect, it } from 'vitest';
import { subtotal, total } from '../src/cart.js';
import { shipping } from '../src/shipping.js';

const cart = [{ name: 'Mug', cents: 1500, quantity: 2 }, { name: 'Tea', cents: 2500, quantity: 1 }];

describe('cart', () => {
  it('adds up lines', () => expect(subtotal(cart)).toBe(5500));
  it('takes the discount off the total', () => expect(total(cart, 10)).toBe(4950));
  it('never goes below zero', () => expect(total(cart, 150)).toBe(0));
  it('charges shipping when a discount drops the order under $50', () => expect(shipping(cart, 10)).toBe(599));
});
