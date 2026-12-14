/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Module } from '@nestjs/common';

import { LoggerService } from '@/logger/logger.service';

import { DummyController } from './controllers/dummy.controller';
import { DummyRepository } from './repositories/dummy.repository';
import { DummyService } from './services/dummy.service';

@Module({
  controllers: [DummyController],
  providers: [DummyRepository, DummyService, LoggerService],
  exports: [DummyRepository, DummyService],
})
export class DummyModule {}
