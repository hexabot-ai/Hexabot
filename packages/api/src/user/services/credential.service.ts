/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmService } from '@/utils/generics/base-orm.service';

import { CredentialOrmEntity } from '../entities/credential.entity';
import { CredentialRepository } from '../repositories/credential.repository';

@Injectable()
export class CredentialService extends BaseOrmService<CredentialOrmEntity> {
  constructor(readonly repository: CredentialRepository) {
    super(repository);
  }

  async findOneValue(id?: string) {
    return await this.repository.findOneValue(id);
  }
}
