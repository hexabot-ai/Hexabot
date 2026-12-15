/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

import { BaseOrmRepository } from '@/utils/generics/base-orm.repository';

import { DummyOrmEntity } from '../entities/dummy.entity';

@Injectable()
export class DummyRepository extends BaseOrmRepository<DummyOrmEntity> {
  constructor(dataSource: DataSource) {
    super(dataSource.getRepository(DummyOrmEntity), []);
  }
}
