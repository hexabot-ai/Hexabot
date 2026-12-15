/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmService } from '@/utils/generics/base-orm.service';

import { LabelOrmEntity } from '../entities/label.entity';
import { LabelRepository } from '../repositories/label.repository';

@Injectable()
export class LabelService extends BaseOrmService<LabelOrmEntity> {
  constructor(readonly repository: LabelRepository) {
    super(repository);
  }
}
