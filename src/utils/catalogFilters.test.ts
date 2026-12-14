import { describe, expect, it } from 'vitest';

import { createProduct } from '@/mocks/products';

import {
  buildCatalogFacets,
  countActiveFilters,
  filterProducts,
  parseSelection,
  serializeSelection,
} from './catalogFilters';

const iphone = createProduct();
const galaxy = createProduct({
  itemId: 'samsung',
  name: 'Samsung Galaxy',
  price: 1204,
  capacity: '1TB',
});
const products = [iphone, galaxy];

describe('filterProducts', () => {
  it('filters by brand and price together', () => {
    expect(
      filterProducts(products, {
        price: { min: 700, max: 900 },
        facets: { brand: ['apple'] },
      }),
    ).toEqual([iphone]);
  });

  it('matches capacity regardless of the unit', () => {
    expect(
      filterProducts(products, {
        price: null,
        facets: { capacity: ['1048576mb'] },
      }),
    ).toEqual([galaxy]);
  });
});

describe('buildCatalogFacets', () => {
  const { price, facets } = buildCatalogFacets(products, 'phones', {
    price: null,
    facets: { brand: ['apple'] },
  });

  it('rounds price bounds to the price step', () => {
    expect(price).toEqual({ min: 790, max: 1210 });
  });

  it('keeps other options of the selected facet available', () => {
    const brand = facets.find(({ config }) => config.id === 'brand');

    expect(brand?.options.map(({ count }) => count)).toEqual([1, 1]);
  });

  it('hides facets with a single option', () => {
    expect(facets.map(({ config }) => config.id)).not.toContain('color');
  });
});

describe('selection params', () => {
  it('survives a round trip through the URL', () => {
    const selection = parseSelection(
      new URLSearchParams('price=100-500&brand=apple,samsung'),
    );

    expect(countActiveFilters(selection)).toBe(3);
    expect(serializeSelection(selection, null).toString()).toBe(
      'price=100-500&brand=apple%2Csamsung',
    );
  });

  it('ignores an inverted price range', () => {
    expect(
      parseSelection(new URLSearchParams('price=500-100')).price,
    ).toBeNull();
  });
});
