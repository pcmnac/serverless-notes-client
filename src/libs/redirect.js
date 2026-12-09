/**
 * The `?redirect=` value after a login. Only a path inside this app is accepted (`/notes/1?x=2`);
 * anything else (an absolute URL, `//host`, `javascript:`) falls back to "/", so the login page cannot be used as an open redirect.
 */
export function safeRedirect(value) {
  if (
    typeof value !== 'string' ||
    !value.startsWith('/') ||
    value.startsWith('//') ||
    value.includes('\\')
  ) {
    return '/';
  }
  return value;
}
