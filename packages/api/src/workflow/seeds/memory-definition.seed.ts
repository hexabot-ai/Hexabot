/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmSeeder } from '@/utils/generics/base-orm.seeder';

import { MemoryDefinitionOrmEntity } from '../entities/memory-definition.entity';
import { MemoryDefinitionRepository } from '../repositories/memory-definition.repository';

@Injectable()
export class MemoryDefinitionSeeder extends BaseOrmSeeder<MemoryDefinitionOrmEntity> {
  constructor(memoryDefinitionRepository: MemoryDefinitionRepository) {
    super(memoryDefinitionRepository);
  }
}
