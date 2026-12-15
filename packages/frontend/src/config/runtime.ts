/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

export const runtimeConfig = {
  lang: {
    default: import.meta.env.VITE_DEFAULT_LANGUAGE?.toString() || "en",
  },
};
