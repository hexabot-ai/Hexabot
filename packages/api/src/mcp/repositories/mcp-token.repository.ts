/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { BaseOrmRepository } from '@/utils/generics/base-orm.repository';

import { McpTokenOrmEntity } from '../entities/mcp-token.entity';

@Injectable()
export class McpTokenRepository extends BaseOrmRepository<McpTokenOrmEntity> {
  constructor(
    @InjectRepository(McpTokenOrmEntity)
    repository: Repository<McpTokenOrmEntity>,
  ) {
    super(repository, ['owner']);
  }

  async findOneByHash(tokenHash: string): Promise<McpTokenOrmEntity | null> {
    return await this.repository.findOne({
      where: { tokenHash },
      relations: ['owner', 'owner.roles'],
    });
  }

  async touchLastUsedAt(id: string, lastUsedAt = new Date()): Promise<void> {
    await this.repository.update(id, { lastUsedAt });
  }
}
