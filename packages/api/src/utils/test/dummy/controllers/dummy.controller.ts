/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmController } from '@/utils/generics/base-orm.controller';

import { DummyOrmEntity } from '../entities/dummy.entity';
import { DummyService } from '../services/dummy.service';

@Injectable()
export class DummyController extends BaseOrmController<DummyOrmEntity> {
  constructor(protected readonly service: DummyService) {
    super(service);
  }
}
