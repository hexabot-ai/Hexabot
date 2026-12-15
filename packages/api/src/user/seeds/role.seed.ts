/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';

import { BaseOrmSeeder } from '@/utils/generics/base-orm.seeder';

import { RoleOrmEntity } from '../entities/role.entity';
import { RoleRepository } from '../repositories/role.repository';

@Injectable()
export class RoleSeeder extends BaseOrmSeeder<RoleOrmEntity> {
  constructor(private readonly roleRepository: RoleRepository) {
    super(roleRepository);
  }
}
