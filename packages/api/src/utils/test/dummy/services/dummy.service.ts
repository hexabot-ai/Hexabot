/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmService } from '@/utils/generics/base-orm.service';

import { DummyOrmEntity } from '../entities/dummy.entity';
import { DummyRepository } from '../repositories/dummy.repository';

@Injectable()
export class DummyService extends BaseOrmService<DummyOrmEntity> {
  constructor(readonly repository: DummyRepository) {
    super(repository);
  }
}
