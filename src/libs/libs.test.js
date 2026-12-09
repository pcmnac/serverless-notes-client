import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { toApiError } from './api.js';
import { onError } from './errorLib.js';
import { useFormFields } from './hooksLib.js';
import { safeRedirect } from './redirect.js';

afterEach(() => vi.restoreAllMocks());

describe('safeRedirect', () => {
  it('keeps paths inside the app', () => {
    expect(safeRedirect('/notes/1?x=2')).toBe('/notes/1?x=2');
  });

  it.each([
    null,
    '',
    'https://evil.example',
    '//evil.example',
    '/\\evil.example',
    'javascript:alert(1)',
  ])('falls back to / for %s', (value) => {
    expect(safeRedirect(value)).toBe('/');
  });
});

describe('toApiError', () => {
  it("uses the API's { error } message", () => {
    const error = toApiError({
      response: { statusCode: 404, body: '{"error":"Item not found."}' },
    });
    expect(error.message).toBe('Item not found.');
  });

  it('keeps an ordinary Error and wraps anything else', () => {
    const original = new Error('network down');
    expect(toApiError(original)).toBe(original);
    expect(toApiError('boom').message).toBe('boom');
  });
});

describe('onError', () => {
  it('shows the message of an Error', () => {
    const alertSpy = vi.spyOn(globalThis, 'alert').mockImplementation(() => {});
    expect(onError(new Error('Nope'))).toBe('Nope');
    expect(alertSpy).toHaveBeenCalledWith('Nope');
  });

  it('shows the message of a plain object', () => {
    vi.spyOn(globalThis, 'alert').mockImplementation(() => {});
    expect(onError({ message: 'Cognito said no' })).toBe('Cognito said no');
  });
});

describe('useFormFields', () => {
  it('stores each input under its id', () => {
    const { result } = renderHook(() =>
      useFormFields({ email: '', password: '' }),
    );
    act(() => result.current[1]({ target: { id: 'email', value: 'a@b.c' } }));
    act(() => result.current[1]({ target: { id: 'password', value: 'pw' } }));
    expect(result.current[0]).toEqual({ email: 'a@b.c', password: 'pw' });
  });
});
