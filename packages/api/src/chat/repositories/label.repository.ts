/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { BaseOrmRepository } from '@/utils/generics/base-orm.repository';

import { LabelOrmEntity } from '../entities/label.entity';

@Injectable()
export class LabelRepository extends BaseOrmRepository<LabelOrmEntity> {
  constructor(
    @InjectRepository(LabelOrmEntity)
    repository: Repository<LabelOrmEntity>,
  ) {
    super(repository, ['users', 'group']);
  }
}
