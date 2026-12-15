/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const INITIAL_CLI_VERSION = '3.0.0';

export const getCliVersion = (
  readFile: typeof fs.readFileSync = fs.readFileSync,
) => {
  try {
    const filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(filename);
    const packageJsonPath = path.join(__dirname, '../../package.json');
    const packageJson = JSON.parse(readFile(packageJsonPath, 'utf-8'));

    return packageJson.version;
  } catch (error) {
    console.error('Error reading package.json:', error);

    return INITIAL_CLI_VERSION;
  }
};
