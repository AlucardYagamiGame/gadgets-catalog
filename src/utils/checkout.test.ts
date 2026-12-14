import { describe, expect, it } from 'vitest';

import { validateCheckout } from './checkout';

import type { CheckoutFormValues } from '@/types';

const valid: CheckoutFormValues = {
  name: 'Test User',
  phone: '+38 (050) 123-45-67',
  email: 'user@example.com',
  city: 'Kyiv',
  cityRef: 'city-ref',
  address: '',
  branch: '1',
  postomat: '',
  delivery: 'branch',
};

describe('validateCheckout', () => {
  it('accepts a valid order with a formatted phone', () => {
    expect(validateCheckout(valid)).toEqual({});
  });

  it('reports invalid name, phone and email', () => {
    expect(
      validateCheckout({ ...valid, name: 'A', phone: '123', email: 'a@b' }),
    ).toEqual({ name: 'name', phone: 'phone', email: 'email' });
  });

  it('requires a city picked from the list', () => {
    expect(validateCheckout({ ...valid, cityRef: '' })).toEqual({
      city: 'city',
    });
  });

  it.each([
    ['branch', { branch: 'delivery' }],
    ['postomat', { postomat: 'delivery' }],
    ['courier', { address: 'required' }],
  ] as const)('requires details for %s delivery', (delivery, expected) => {
    expect(validateCheckout({ ...valid, delivery, branch: '' })).toEqual(
      expected,
    );
  });
});
