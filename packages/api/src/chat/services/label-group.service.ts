/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmService } from '@/utils/generics/base-orm.service';

import { LabelGroupOrmEntity } from '../entities/label-group.entity';
import { LabelGroupRepository } from '../repositories/label-group.repository';

@Injectable()
export class LabelGroupService extends BaseOrmService<LabelGroupOrmEntity> {
  constructor(readonly repository: LabelGroupRepository) {
    super(repository);
  }
}
