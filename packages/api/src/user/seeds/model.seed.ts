/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmSeeder } from '@/utils/generics/base-orm.seeder';

import { ModelOrmEntity } from '../entities/model.entity';
import { ModelRepository } from '../repositories/model.repository';

@Injectable()
export class ModelSeeder extends BaseOrmSeeder<ModelOrmEntity> {
  constructor(private readonly modelRepository: ModelRepository) {
    super(modelRepository);
  }
}
