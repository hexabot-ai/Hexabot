/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { BaseOrmRepository } from '@/utils/generics/base-orm.repository';

import { ModelOrmEntity } from '../entities/model.entity';

@Injectable()
export class ModelRepository extends BaseOrmRepository<ModelOrmEntity> {
  constructor(
    @InjectRepository(ModelOrmEntity)
    repository: Repository<ModelOrmEntity>,
  ) {
    super(repository, ['permissions']);
  }
}
