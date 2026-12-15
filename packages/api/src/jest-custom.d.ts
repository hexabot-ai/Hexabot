/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

declare namespace jest {
  interface Matchers<R, T> {
    toEqualPayload(expected: Omit<T, keysToIgnore>, keysToIgnore?: string[]): R;
  }
}
