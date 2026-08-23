import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';

if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'scrollTo', { value: () => undefined, writable: true });
}

afterEach(() => {
  if (typeof window !== 'undefined') {
    window.localStorage.clear();
    window.location.hash = '';
  }
});
