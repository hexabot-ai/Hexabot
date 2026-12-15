/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

export const validateProjectName = (projectName: string) => {
  const regex = /^[a-z][a-z0-9\-]+$/;

  return regex.test(projectName);
};
