import { describe, expect, it } from 'vitest';

import {
  applyCatalogView,
  keepViewParams,
  parseCatalogView,
} from './catalogView';

describe('catalog view params', () => {
  it('falls back to defaults for unknown values', () => {
    const params = new URLSearchParams('sort=oops&perPage=7&page=-2');

    expect(parseCatalogView(params)).toEqual({
      sortBy: 'age',
      perPageRows: '4',
      page: 1,
    });
  });

  it('removes default values from the URL', () => {
    const params = new URLSearchParams('sort=price&page=3&brand=apple');

    expect(
      applyCatalogView(params, { sortBy: 'age', page: 1 }).toString(),
    ).toBe('brand=apple');
  });

  it('keeps sorting but drops the page when filters change', () => {
    const source = new URLSearchParams('sort=price&page=3');

    expect(keepViewParams(new URLSearchParams(), source).toString()).toBe(
      'sort=price',
    );
  });
});
