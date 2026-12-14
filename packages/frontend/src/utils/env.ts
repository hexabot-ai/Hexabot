/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

export const parseEnvNumber = (
  value: string | undefined,
  fallback: number,
): number => {
  const parsed = Number(value);

  return isNaN(parsed) ? fallback : parsed;
};
// Utility to parse environment variable as boolean
export const parseEnvBoolean = (
  value: string | undefined,
  fallback: boolean,
): boolean => {
  if (typeof value !== "string") {
    return fallback;
  }

  return value.toLowerCase() === "true";
};
