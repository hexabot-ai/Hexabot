/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { HelperName } from '@/helper/types';

export type TExtension = 'helper';

export type TExtractGroup = HelperName;

export type TCriteria = {
  extensionType: TExtension;
  groups: TExtractGroup[];
};
