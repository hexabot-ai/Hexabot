/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  NotFoundException,
  Post,
  Query,
} from '@nestjs/common';
import { FindManyOptions } from 'typeorm';

import { UuidParam } from '@/utils';
import { BaseOrmController } from '@/utils/generics/base-orm.controller';
import { PopulatePipe } from '@/utils/pipes/populate.pipe';
import { TypeOrmSearchFilterPipe } from '@/utils/pipes/typeorm-search-filter.pipe';

import { PermissionCreateDto } from '../dto/permission.dto';
import { PermissionOrmEntity } from '../entities/permission.entity';
import { ModelService } from '../services/model.service';
import { PermissionService } from '../services/permission.service';
import { RoleService } from '../services/role.service';

@Controller('permission')
export class PermissionController extends BaseOrmController<PermissionOrmEntity> {
  constructor(
    protected readonly permissionService: PermissionService,
    private readonly roleService: RoleService,
    private readonly modelService: ModelService,
  ) {
    super(permissionService);
  }

  /**
   * Retrieves permissions based on optional filters and populates relationships if requested.
   *
   * @param populate - List of related entities to populate ('model', 'role').
   * @param options - TypeORM query options to apply when fetching permissions.
   *
   * @returns A list of permissions, potentially populated with related entities.
   */
  @Get()
  async findPermissions(
    @Query(PopulatePipe)
    populate: string[],
    @Query(
      new TypeOrmSearchFilterPipe<PermissionOrmEntity>({
        allowedFields: ['model.id', 'role.id', 'relation'],
      }),
    )
    options: FindManyOptions<PermissionOrmEntity> = {},
  ) {
    return await this.find(options, populate);
  }

  /**
   * Creates a new permission entity.
   *
   * Validates the input data and ensures the role and model exist before creation.
   *
   * @param permission - The data transfer object (DTO) containing the details for the new permission.
   *
   * @returns The created permission.
   */
  @Post()
  async create(@Body() permission: PermissionCreateDto) {
    const role = await this.roleService.findOne(permission.role);
    if (!role) {
      throw new NotFoundException('Unable to find role');
    }
    const model = await this.modelService.findOne(permission.model);

    if (!model) {
      throw new NotFoundException('Unable to find model');
    }

    return await this.permissionService.create(permission);
  }

  /**
   * Deletes a permission entity by its ID.
   *
   * Attempts to delete the permission and logs a warning if the permission is not found.
   *
   * @param id - The ID of the permission to delete.
   *
   * @returns The result of the deletion operation.
   */
  @Delete(':id')
  @HttpCode(204)
  async deletePermission(@UuidParam('id') id: string) {
    return await this.deleteOne(id);
  }
}
