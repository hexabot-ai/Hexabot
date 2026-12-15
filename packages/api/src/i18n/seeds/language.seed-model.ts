/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { LanguageCreateDto } from '../dto/language.dto';

export const languageModels: LanguageCreateDto[] = [
  {
    title: 'English',
    code: 'en',
    isRTL: false,
    isDefault: true,
  },
  {
    title: 'Français',
    code: 'fr',
    isRTL: false,
  },
];
