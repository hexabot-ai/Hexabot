/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { BaseOrmRepository } from '@/utils/generics/base-orm.repository';

import { ContentTypeOrmEntity } from '../entities/content-type.entity';

@Injectable()
export class ContentTypeRepository extends BaseOrmRepository<ContentTypeOrmEntity> {
  constructor(
    @InjectRepository(ContentTypeOrmEntity)
    repository: Repository<ContentTypeOrmEntity>,
  ) {
    super(repository, []);
  }
}
