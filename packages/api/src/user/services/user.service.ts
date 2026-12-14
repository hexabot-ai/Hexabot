/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmService } from '@/utils/generics/base-orm.service';

import { UserOrmEntity } from '../entities/user.entity';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UserService extends BaseOrmService<UserOrmEntity> {
  constructor(readonly repository: UserRepository) {
    super(repository);
  }

  /**
   * Returns active user IDs from a given set of user IDs.
   */
  async findActiveUserIds(userIds: string[]): Promise<string[]> {
    return await this.repository.findActiveUserIds(userIds);
  }
}
