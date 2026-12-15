/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { BaseOrmRepository } from '@/utils/generics/base-orm.repository';

import { LanguageOrmEntity } from '../entities/language.entity';

@Injectable()
export class LanguageRepository extends BaseOrmRepository<LanguageOrmEntity> {
  constructor(
    @InjectRepository(LanguageOrmEntity)
    repository: Repository<LanguageOrmEntity>,
  ) {
    super(repository, []);
  }
}
