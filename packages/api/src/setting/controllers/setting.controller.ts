/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Setting } from '@hexabot-ai/types';
import { Body, Controller, Get, Patch, Query } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';

import { UuidParam } from '@/utils';
import { BaseOrmController } from '@/utils/generics/base-orm.controller';
import { TypeOrmSearchFilterPipe } from '@/utils/pipes/typeorm-search-filter.pipe';

import { SettingUpdateDto } from '../dto/setting.dto';
import { SettingOrmEntity } from '../entities/setting.entity';
import { SettingService } from '../services/setting.service';

@Controller('setting')
export class SettingController extends BaseOrmController<SettingOrmEntity> {
  constructor(protected readonly settingService: SettingService) {
    super(settingService);
  }

  /**
   * Retrieves runtime settings with Draft-07 JSON schemas.
   *
   * @returns Runtime settings metadata with JSON schemas.
   */
  @Get('schemas')
  findSchemas() {
    return this.settingService.getAllSchemaDefinitions();
  }

  /**
   * Finds settings that match the provided filters and sorting options.
   *
   * @param options - Combined filters, pagination, and sorting for the query.
   *
   * @returns A list of settings that match the criteria.
   */
  @Get()
  async findPage(
    @Query(
      new TypeOrmSearchFilterPipe<SettingOrmEntity>({
        allowedFields: ['group'],
        defaultSort: ['createdAt', 'desc'],
      }),
    )
    options: FindManyOptions<SettingOrmEntity>,
  ) {
    return await this.settingService.find(options);
  }

  /**
   * Updates a setting by its ID. If the setting does not exist, throws a `NotFoundException`.
   *
   * @param id - The ID of the setting to update.
   * @param settingUpdateDto - The new value of the setting.
   *
   * @returns The updated setting.
   */
  @Patch(':id')
  async updateOne(
    @UuidParam('id') id: string,
    @Body() settingUpdateDto: SettingUpdateDto,
  ): Promise<Setting> {
    return await this.settingService.updateOne(id, settingUpdateDto);
  }
}
