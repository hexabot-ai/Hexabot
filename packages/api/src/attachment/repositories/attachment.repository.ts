/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AttachmentOrmEntity } from '@/attachment/entities/attachment.entity';
import { BaseOrmRepository } from '@/utils/generics/base-orm.repository';

@Injectable()
export class AttachmentRepository extends BaseOrmRepository<AttachmentOrmEntity> {
  constructor(
    @InjectRepository(AttachmentOrmEntity)
    repository: Repository<AttachmentOrmEntity>,
  ) {
    super(repository, ['createdBy']);
  }
}
