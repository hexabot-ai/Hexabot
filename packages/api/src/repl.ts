/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import 'dotenv/config';

import { repl } from '@nestjs/core';

import { HexabotApplicationModule } from './app.module';

async function bootstrap() {
  await repl(HexabotApplicationModule);
}
bootstrap();
