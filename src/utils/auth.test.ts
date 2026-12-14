import { describe, expect, it } from 'vitest';

import { validateAuth } from './auth';

describe('validateAuth', () => {
  it('requires email and password', () => {
    expect(validateAuth({ email: '  ', password: '' }, 'signup')).toEqual({
      email: 'required',
      password: 'required',
    });
  });

  it('rejects an email without a domain', () => {
    const errors = validateAuth(
      { email: 'user@mail', password: '123456' },
      'signup',
    );

    expect(errors).toEqual({ email: 'email' });
  });

  it('checks password length only on sign up', () => {
    const values = { email: 'user@example.com', password: '12345' };

    expect(validateAuth(values, 'signup')).toEqual({
      password: 'passwordShort',
    });
    expect(validateAuth(values, 'signin')).toEqual({});
  });
});
