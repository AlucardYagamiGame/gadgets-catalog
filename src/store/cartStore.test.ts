import { beforeEach, describe, expect, it } from 'vitest';

import { createProduct } from '@/mocks/products';

import { selectCartCount, selectCartTotal, useCartStore } from './cartStore';

const phone = createProduct({ itemId: 'phone', price: 500 });
const tablet = createProduct({ itemId: 'tablet', price: 300 });
const cart = () => useCartStore.getState();

describe('cartStore', () => {
  beforeEach(() => {
    cart().clear();
  });

  it('adds a product and removes it on the second toggle', () => {
    cart().toggle(phone);
    expect(cart().items).toEqual([
      { id: 'phone', quantity: 1, product: phone },
    ]);

    cart().toggle(phone);
    expect(cart().items).toEqual([]);
  });

  it('counts quantity and total price', () => {
    cart().toggle(phone);
    cart().toggle(tablet);
    cart().increment('phone');

    expect(selectCartCount(cart())).toBe(3);
    expect(selectCartTotal(cart())).toBe(1300);
  });

  it('never decrements below one', () => {
    cart().toggle(phone);
    cart().decrement('phone');

    expect(selectCartCount(cart())).toBe(1);
  });

  it('removes only the requested item', () => {
    cart().toggle(phone);
    cart().toggle(tablet);
    cart().remove('phone');

    expect(cart().items.map(({ id }) => id)).toEqual(['tablet']);
  });

  it('saves the cart to localStorage', () => {
    cart().toggle(phone);

    expect(localStorage.getItem('cart')).toContain('"id":"phone"');
  });
});
