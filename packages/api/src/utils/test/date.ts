/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

export const getDelayedDate = (delay: number) => {
  const date = new Date();

  return new Date(date.setSeconds(date.getSeconds() + delay));
};
