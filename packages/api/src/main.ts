/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import 'dotenv/config';

import { HexabotApplicationModule } from './app.module';
import { bootstrapHexabotApp } from './bootstrap';

bootstrapHexabotApp(HexabotApplicationModule);
