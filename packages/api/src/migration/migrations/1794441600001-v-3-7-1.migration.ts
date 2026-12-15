/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Removes the persisted `license_key` setting from existing deployments.
 *
 * The `license_key` global setting was removed when the Lemon Squeezy
 * licensing integration was dropped. Any row left in the `settings` table
 * would still be listed by the MCP settings tool and rejected by
 * `POST/PATCH global_settings.license_key` ("not registered"), so it is
 * deleted here.
 *
 * The query builder renders placeholders natively for each driver.
 *
 * Note: migrations do not run on MongoDB deployments, so this cleanup does
 * not apply there.
 */
export default class Migration1794441600001_V3_7_1
  implements MigrationInterface
{
  name = 'Migration1794441600001_V3_7_1';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager
      .createQueryBuilder()
      .delete()
      .from('settings')
      .where('"group" = :group AND "label" = :label', {
        group: 'global_settings',
        label: 'license_key',
      })
      .execute();
  }

  public async down(): Promise<void> {
    // No-op: the license_key setting is not restored.
  }
}
